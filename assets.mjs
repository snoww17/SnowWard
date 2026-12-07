import {readFileSync} from "node:fs";
const types = {
  "index.html": "text/html; charset=utf-8", "design.html": "text/html; charset=utf-8",
  "style.css": "text/css; charset=utf-8", "appearance.js": "text/javascript; charset=utf-8",
  "site.js": "text/javascript; charset=utf-8", "fingerprint.webp": "image/webp"
};
export const assets = Object.fromEntries(Object.entries(types).map(([name,type]) => [
  "/" + name, {type,body:readFileSync(new URL("./public/"+name,import.meta.url)).toString("base64")}
]));
