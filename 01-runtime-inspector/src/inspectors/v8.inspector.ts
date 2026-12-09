import { bytesToMegabytes, formatMs } from "../utils/format.js";

export function inspectV8(): void {
    console.log("________Inspect V8_________ ");
    const before = process.memoryUsage();
    console.log(`Heap: ${bytesToMegabytes(before.heapUsed)}`);
    console.log(`RSS:  ${bytesToMegabytes(before.rss)}`);
    console.log("Start test");
    const start = performance.now();
    const hardData = Array.from({ length: 1_000_000 }, (_, i) => ({ id: i, value: Math.random() }));
    const total = hardData.reduce((acc, item) => item.value + acc, 0);
    const duration = performance.now() - start;
    const after = process.memoryUsage();
    const deltaHeap = after.heapUsed - before.heapUsed;
    const deltaRss = after.rss - before.rss;
    console.log(`Duration: ${formatMs(duration)}`);
    console.log("Calculate result: ", total);
    console.log(`Heap: ${bytesToMegabytes(after.heapUsed)}  - increased by ${bytesToMegabytes(deltaHeap)}`);
    console.log(`RSS:  ${bytesToMegabytes(after.rss)}  - increased by ${bytesToMegabytes(deltaRss)}`);
}