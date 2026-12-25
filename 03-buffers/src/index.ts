import { encoding } from "./demos/01-encodings.js";
import { allocation } from "./demos/02-allocation.js";
import { signatureCheck } from "./demos/03-signature-check.js";

function main(): void {
    try {
        encoding();
        allocation();
        signatureCheck();
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error(errorMessage);
        process.exit(1);
    }
}
main();