import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const mark = await readFile(join(process.cwd(), "public/img/logo-mark.png"));
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: "#fffdf6" }}>
      <img alt="ECORA" src={`data:image/png;base64,${mark.toString("base64")}`} width={264} height={157} />
    </div>,
    { width: 288, height: 288 },
  );
}
