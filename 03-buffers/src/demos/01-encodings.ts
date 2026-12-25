export function encoding(): void {
    console.log('___DEMO 1___');
    const text = 'Node.js 🚀 — fire!';
    console.log('Part 1');
    console.log(text);
    console.log(`Length: ${text.length}`);
    console.log(`Size: ${Buffer.byteLength(text, 'utf-8')} B`);
    const buf1 = Buffer.from(text, 'utf-8');
    const textToHex = buf1.toString('hex');
    const textToBase64 = buf1.toString('base64');
    const sizeInc = ((textToBase64.length - buf1.length) / buf1.length) * 100;
    console.log(`By hex: ${textToHex}`);
    console.log(`By Base64: ${textToBase64}  : line size increased by: ${sizeInc.toFixed(2)} %`);
    console.log('Part 2');
    const greatText = 'Привет';
    console.log(greatText);
    const buf2 = Buffer.from(greatText);
    const cutBuf = buf2.subarray(0, 3);
    console.log(`Cut text: ${cutBuf.toString('utf-8')}`);
}