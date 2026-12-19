import { setImmediate as nextLoopTurn } from "node:timers/promises";
import { setTimeout as sleep } from "node:timers/promises";

function testNextTickInTimer(): Promise<void> {
    return new Promise<void>((resolve) => {
        let completed = 0;
        const markDone = () => {
            completed++;
            if (completed === 2) resolve();
        }
        setTimeout(() => {
            Promise.resolve().then(() => { console.log('MicroTask!'); markDone(); });
            process.nextTick(() => { console.log('VIP queue!'); markDone(); });
        }, 0);
    });
}

async function testMicrotaskVsImmediate(): Promise<void> {
    let heartbeat = setInterval(() => console.log('💓 Server heartbeat'), 25);
    try {
        //test A 
        for (let i = 1; i <= 10; i++) {
            const blockStart = performance.now();
            while (performance.now() - blockStart < 25) { }
            console.log(`⚠️ Microtask step #${i}`);
            await Promise.resolve();
        }
        await sleep(100);
        //test B
        for (let i = 1; i <= 10; i++) {
            const blockStart = performance.now();
            while (performance.now() - blockStart < 25) { }
            console.log(`✅ Immediate step #${i}`);
            await nextLoopTurn();
        }
    } finally {
        clearInterval(heartbeat);
    }
}
export async function promiseTrap(): Promise<void> {
    console.log('__________Experiment 4___________');
    await testNextTickInTimer();
    await testMicrotaskVsImmediate();
}