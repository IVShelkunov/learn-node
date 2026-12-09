export function bytesToGigabytes(n: number): string {
    return `${(n / 1024 ** 3).toFixed(2)} GB`;
}
export function bytesToMegabytes(n: number): string {
    return `${(n / 1024 ** 2).toFixed(2)} MB`;
}
export function formatMs(n: number): string {
    return `${n.toFixed(2)} ms`;
}