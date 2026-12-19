import { setTimeout as sleep } from "node:timers/promises"

export async function priority(): Promise<void> {
    console.log('__________Experiment 1___________');
    setTimeout(() => console.log('Timer phase!'), 0);
    setImmediate(() => console.log('Check phase!'));
    Promise.resolve().then(() => console.log('Microtask!'));
    process.nextTick(() => console.log('VIP queue!'));
    console.log('Sync!');
    await sleep(50);
}