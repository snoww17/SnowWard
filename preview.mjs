import http from "node:http";
import {readFileSync} from "node:fs";
import {DatabaseSync} from "node:sqlite";
import {fileURLToPath} from "node:url";
import {makeHandler} from "./handler.mjs";
import {assets} from "./assets.mjs";
const database = new DatabaseSync(process.env.INQUIRY_DB || fileURLToPath(new URL("./inquiries.sqlite",import.meta.url)));
if (!database.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='inquiries'").get()) {
  database.exec(readFileSync(new URL("./drizzle/0000_inquiries.sql",import.meta.url),"utf8"));
}
const DB = {prepare(sql) { const stmt=database.prepare(sql); return {bind(...values) {
  return {run:()=>({meta:{changes:stmt.run(...values).changes}}),first:()=>stmt.get(...values)};
}}; }};
const handle = makeHandler(assets);
const port = Number(process.env.PORT || 4197);
http.createServer(async (req,res) => {
  try {
    const init = {method:req.method, headers:req.headers};
    if (!["GET","HEAD"].includes(req.method)) { init.body=req; init.duplex="half"; }
    const response = await handle(new Request(new URL(req.url,"http://127.0.0.1:"+port),init),{DB});
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch { res.writeHead(500); res.end(); }
}).listen(port,"127.0.0.1",()=>console.log("http://127.0.0.1:"+port+"/"));
