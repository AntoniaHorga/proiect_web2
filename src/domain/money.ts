// Money helpers (D-009). Amounts are integer bani; an exact intermediate value is a
// fraction num/den of bani in BigInt, so nothing passes through floating point.

const BANI_PER_LEU = 100n;

// a / b rounded down, for any signs (BigInt division alone truncates towards zero).
function floorDiv(a: bigint, b: bigint): bigint {
  const q = a / b;
  return a % b !== 0n && a < 0n !== b < 0n ? q - 1n : q;
}

// num / den rounded to the nearest integer, an exact half going up.
export function divRoundHalfUp(num: bigint, den: bigint): bigint {
  if (den <= 0n) {
    throw new RangeError("The denominator must be positive.");
  }
  return floorDiv(2n * num + den, 2n * den);
}

// num / den bani rounded to a whole leu, ,50 up (D-018); the result is in bani.
export function roundToLeiHalfUp(num: bigint, den: bigint): bigint {
  return divRoundHalfUp(num, den * BANI_PER_LEU) * BANI_PER_LEU;
}

function withTwoDecimals(hundredths: bigint, groupThousands: boolean): string {
  const sign = hundredths < 0n ? "-" : "";
  const abs = hundredths < 0n ? -hundredths : hundredths;
  let whole = (abs / 100n).toString();
  if (groupThousands) {
    whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }
  const decimals = (abs % 100n).toString().padStart(2, "0");
  return `${sign}${whole},${decimals}`;
}

// 123456 bani → "1.234,56 lei".
export function formatLei(bani: bigint): string {
  return `${withTwoDecimals(bani, true)} lei`;
}

// num / den bani, rounded to the ban for display.
export function formatLeiExact(num: bigint, den: bigint): string {
  return formatLei(divRoundHalfUp(num, den));
}

// Basis points → "18,00%".
export function formatPercent(basisPoints: bigint): string {
  return `${withTwoDecimals(basisPoints, false)}%`;
}
