export type FileType = 'PNG' | 'JPEG' | 'PDF' | 'UNKNOWN';
export function detectFileType(buffer: Buffer): FileType {
    if (buffer.length < 3) return 'UNKNOWN';
    const header = buffer.subarray(0, 4).toString('hex');
    if (header === '89504e47') return 'PNG';
    if (header.startsWith('ffd8ff')) return 'JPEG';
    if (header === '25504446') return 'PDF';
    return 'UNKNOWN';
}