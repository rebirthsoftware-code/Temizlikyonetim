"use client";

import { useEffect, useRef } from "react";

const FRAG = `
precision mediump float;
uniform vec2 r; uniform float t; uniform vec2 m;
uniform vec3 c0; uniform vec3 c1; uniform vec3 c2; uniform vec3 c3;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.02+vec2(3.1,1.7);a*=.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=uv*vec2(r.x/r.y,1.)*1.5;
  vec2 q=vec2(fbm(p+t*.045),fbm(p+vec2(5.2,1.3)-t*.035));
  vec2 w=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*.05),fbm(p+3.*q+vec2(8.3,2.8)-t*.02));
  float f=fbm(p+2.6*w+(m-.5)*.7);
  vec3 c=mix(c0,c1,smoothstep(.28,.72,f));
  c=mix(c,c2,smoothstep(.55,.95,f)*length(q)*.7);
  c=mix(c,c3,smoothstep(.5,.9,w.x)*.22);
  c=mix(c0,c,smoothstep(0.,.3,uv.y));
  gl_FragColor=vec4(c,1.);
}`;
const VERT = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";

const palettes = {
  light: [
    [0.98, 0.969, 0.933],
    [0.89, 0.92, 0.79],
    [0.74, 0.8, 0.57],
    [0.83, 0.74, 0.52],
  ],
  dark: [
    [0.169, 0.204, 0.094],
    [0.23, 0.28, 0.13],
    [0.37, 0.43, 0.21],
    [0.71, 0.58, 0.35],
  ],
};

/** Açılışın arkasında ağır ağır akan, imlece tepki veren sıvı doku (WebGL). */
export default function Liquid({ tone = "light" }: { tone?: "light" | "dark" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false });
    if (!canvas || !gl) return;
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(prog, n);
    palettes[tone].forEach((c, i) => gl.uniform3f(u(`c${i}`), c[0], c[1], c[2]));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let raf = 0;
    let visible = true;

    const resize = () => {
      const scale = 0.5;
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u("r"), canvas.width, canvas.height);
      frame(performance.now(), true);
    };
    const frame = (now: number, once = false) => {
      if (visible || once) {
        mouse.x += (mouse.tx - mouse.x) * 0.04;
        mouse.y += (mouse.ty - mouse.y) * 0.04;
        gl.uniform1f(u("t"), now / 1000);
        gl.uniform2f(u("m"), mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
      if (!once && !reduce) raf = requestAnimationFrame((n) => frame(n));
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
    };

    /* Eski tarayıcılarda bu gözlemciler yoktur; o zaman pencere boyutu dinlenir. */
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
    if (ro) ro.observe(canvas);
    else window.addEventListener("resize", resize);
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (io) io.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    if (!reduce) raf = requestAnimationFrame((n) => frame(n));
    return () => {
      cancelAnimationFrame(raf);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", resize);
      if (io) io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [tone]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
