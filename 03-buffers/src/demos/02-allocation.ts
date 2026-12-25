export function allocation(): void {
    console.log('___DEMO 2___');
    console.log('Part 1');
    const standardBuf = Buffer.alloc(16);
    const dangerBuf = Buffer.allocUnsafe(16);
    console.log(`Standard buffer: ${standardBuf.toString('hex')}`);
    console.log(`Danger buffer: ${dangerBuf.toString('hex')}`);
    console.log('Part 2');
    const textBuf1 = Buffer.from('Hello');
    const textBuf2 = Buffer.from('Buffer!');
    const mergeBuffer = Buffer.concat([textBuf1, textBuf2]);
    console.log(`Merge buffers: ${mergeBuffer.toString('utf-8')}`);
}