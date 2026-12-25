import { detectFileType, FileType } from "../utils/file-signature.js";
interface ICase {
    name: string;
    buffer: Buffer;
    expected: FileType;
}
const PNG_HEADER = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a];
const JPEG_HEADER = [0xff, 0xd8, 0xff, 0xe0];
const PDF_HEADER = '%PDF-1.7 test content';
const TEXT_HEADER = '<html><script>alert(1)</script></html>';
const cases: ICase[] = [
    {
        name: 'PNG HEADER',
        buffer: Buffer.from(PNG_HEADER),
        expected: 'PNG'
    },
    {
        name: 'JPEG HEADER',
        buffer: Buffer.from(JPEG_HEADER),
        expected: 'JPEG'
    },
    {
        name: 'PDF HEADER',
        buffer: Buffer.from(PDF_HEADER),
        expected: 'PDF'
    },
    {
        name: 'TEXT HEADER',
        buffer: Buffer.from(TEXT_HEADER),
        expected: 'UNKNOWN'
    },
    {
        name: 'EMPTY HEADER',
        buffer: Buffer.alloc(0),
        expected: 'UNKNOWN'
    },
    {
        name: 'SHORT HEADER',
        buffer: Buffer.from([0x89, 0x50]),
        expected: 'UNKNOWN'
    },
];
export function signatureCheck(): void {
    console.log('___DEMO 3___');
    for (let testCase of cases) {
        const actual = detectFileType(testCase.buffer);
        const isPass = testCase.expected === actual;
        console.log(`Check signature ${testCase.name} (expected ${testCase.expected}): ${actual} ${isPass ? '✅ PASS' : '❌ FAIL'}`);
    }
}