// GitHub Pages'te sunucu yönlendirmesi yoktur: kök adres, ziyaretçinin diline göre tarayıcıda yönlendirilir.
import { writeFileSync } from "node:fs";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const html = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<title>ECORA</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>
var langs = ["tr", "en", "ru", "de", "ar"];
var saved = (document.cookie.match(/(?:^|; )lang=([a-z]{2})/) || [])[1];
var pick = langs.indexOf(saved) > -1 ? saved : null;
if (!pick) {
  var prefs = navigator.languages || [navigator.language || "tr"];
  for (var i = 0; i < prefs.length && !pick; i++) {
    var l = prefs[i].slice(0, 2).toLowerCase();
    if (langs.indexOf(l) > -1) pick = l;
  }
}
location.replace("${base}/" + (pick || "tr") + "/");
</script>
<noscript><meta http-equiv="refresh" content="0; url=${base}/tr/"></noscript>
</head>
<body><a href="${base}/tr/">ECORA</a></body>
</html>
`;
writeFileSync("out/index.html", html);
writeFileSync("out/.nojekyll", "");
