import { priority } from "./experiments/01-priority.js";
import { ioOrder } from "./experiments/02-io-order.js";
import { chunking } from "./experiments/03-chunking.js";
import { promiseTrap } from "./experiments/04-promise-trap.js";

async function main(): Promise<void> {
    try {
        await priority();
        await ioOrder();
        await chunking();
        await promiseTrap();
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(errorMessage);
        process.exit(1);
    }
}
main();