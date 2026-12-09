import os from "node:os"
import { bytesToGigabytes } from "../utils/format.js";
export function inspectSystem(): void {
    console.log("________Inspect system_________ ")
    console.log("Node version:", process.versions.node);
    console.log("V8 version:", process.versions.v8);
    console.log("Libuv:", process.versions.uv);
    console.log("OpenSSL:", process.versions.openssl);
    console.log("LLHTTP:", process.versions.llhttp);
    console.log("Platform:", os.platform());
    console.log("Architecture:", os.arch());
    console.log("Model CPU:", os.cpus()[0]?.model ?? 'Uknow');
    console.log("Total CPU cores:", os.cpus().length);
    console.log(`Memory total: ${bytesToGigabytes(os.totalmem())}`);
    console.log(`Memory free: ${bytesToGigabytes(os.freemem())}`);
}