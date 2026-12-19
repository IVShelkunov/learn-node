import fs from "node:fs"

export function ioOrder(): Promise<void> {
    console.log('__________Experiment 2___________');
    return new Promise((resolve, reject) => {
        fs.readFile('package.json', (err) => {
            if (err) {
                reject(err);
                return;
            }
            let completed = 0;
            const markDone = () => {
                completed++;
                if (completed === 2) resolve();
            }
            setTimeout(() => { console.log('Timeout!'); markDone() }, 0);
            setImmediate(() => { console.log('Immediate!'); markDone() });
        });
    })
}