import { inspectSystem } from "./inspectors/system.inspector.js";
import { inspectThreadPool } from "./inspectors/threadpool.inspector.js";
import { inspectV8 } from "./inspectors/v8.inspector.js";


async function main(): Promise<void> {
    try {
        inspectSystem();
        inspectV8();
        await inspectThreadPool();
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(errorMessage);
        process.exit(1);

    }
}
main();