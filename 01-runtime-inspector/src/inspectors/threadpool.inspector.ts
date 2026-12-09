import { promisify } from "node:util"
import crypto from "node:crypto"
import { formatMs } from "../utils/format.js";
const pbkdf2Async = promisify(crypto.pbkdf2);
const TASK_COUNT = 6;
const PASSWORD = 'secret-password';
const SALT = 'some-salt';
const HASH_ITERATIONS = 300_000;
const KEY_LENGTH = 64;
const DIGEST = 'sha512';
export async function inspectThreadPool(): Promise<void> {
    console.log("________Inspect ThreadPool_________ ");
    const start = performance.now();
    async function runHashTask(taskNumber: number): Promise<void> {
        await pbkdf2Async(PASSWORD, SALT, HASH_ITERATIONS, KEY_LENGTH, DIGEST);
        const elapsed = performance.now() - start;
        console.log(`Task #${taskNumber} finished in ${formatMs(elapsed)}`);
    }
    const tasks: Promise<void>[] = [];
    for (let i = 1; i <= TASK_COUNT; i++) {
        tasks.push(runHashTask(i));
    }
    await Promise.all(tasks);
}