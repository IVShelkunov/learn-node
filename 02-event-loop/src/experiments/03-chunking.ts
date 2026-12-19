import { setTimeout as sleep } from "node:timers/promises"

const HEARTBEAT_MS = 25;
const CHUNK_COUNT = 10;
const BLOCK_DURATION_MS = 300;
const SLEEP_DURATION_MS = 100;
function runChunkedWork(): Promise<void> {
    return new Promise<void>((resolve) => {
        function processChunk(chunkIndex: number) {
            const blockStart = performance.now();
            while (performance.now() - blockStart < 25) { }
            console.log(`📦 Chunk #${chunkIndex} done`);
            if (chunkIndex < CHUNK_COUNT) {
                setImmediate(() => processChunk(chunkIndex + 1));
            } else {
                resolve();
            }
        }
        processChunk(1);
    });

}
export async function chunking(): Promise<void> {
    console.log('__________Experiment 3___________');
    //part A
    const heartbeat = setInterval(() => {
        console.log('💓 Server heartbeat');
    }, HEARTBEAT_MS);
    try {
        await sleep(SLEEP_DURATION_MS);
        console.log('🔴 Start blocking work...');
        const blockStart = performance.now();
        while (performance.now() - blockStart < BLOCK_DURATION_MS) {
        }
        console.log('🔴 End blocking work');
        await sleep(SLEEP_DURATION_MS);
        //part B
        await runChunkedWork();
    } finally {
        clearInterval(heartbeat);
    }


}