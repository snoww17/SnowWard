import {mkdirSync,readFileSync,writeFileSync} from "node:fs";
import {assets} from "./assets.mjs";
const handler = readFileSync(new URL("./handler.mjs",import.meta.url),"utf8");
const dir = new URL("./dist/server/",import.meta.url);
mkdirSync(dir,{recursive:true});
writeFileSync(new URL("index.js",dir),handler+"\nconst assets = "+JSON.stringify(assets)+";\nexport default {fetch:makeHandler(assets)};\n");
