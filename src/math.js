// Synthetic arithmetic fixture: empty input needs an initial accumulator.
export function sum(values) { return values.reduce((total, value) => total + value, 0); }
