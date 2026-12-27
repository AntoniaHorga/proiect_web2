// The sale price of one product (D-018, D-019, D-020): a pure function, no database,
// network or clock. Amounts are integer bani (D-009), percentages integer basis points
// (1800 = 18%); intermediate values stay exact fractions in BigInt and are rounded once.
// NOD prices are taken to be in lei (Q-017). Node may run this file directly (worker),
// so imports are relative with the .ts extension.
import {
  divRoundHalfUp,
  formatLei,
  formatLeiExact,
  formatPercent,
  roundToLeiHalfUp,
} from "./money.ts";

export type PriceInput = {
  nodPriceBani: number; // without VAT
  bestSalePriceBani: number | null; // from the eMAG export, without VAT
  sellers: number; // from the eMAG export
  commissionBp: number | null; // from the eMAG export; null when missing
  manualPriceBani: number | null; // Altex or compari.ro, with VAT, typed in by the operator
};

export type PriceStep = {
  id:
    | "nod-vat"
    | "commission"
    | "market"
    | "guide"
    | "price"
    | "adaos"
    | "decision";
  text: string;
};

export type PriceResult = {
  recommended: boolean;
  priceBani: number;
  adaosBp: number; // rounded to 0.01% for display; the 16% check is exact
  adaosBani: number; // the adaos in lei, in bani: the tie-break of the top (D-022)
  commissionBp: number;
  commissionSource: "export" | "default";
  market: { priceBani: number; source: "emag" | "manual" } | null;
  guideBestSalePriceBani: number | null; // 0 sellers: shown only, never used (D-019)
  notRecommendedReason: "adaos-below-16" | null;
  steps: PriceStep[];
};

const BP = 10000n; // 100% in basis points
const VAT = 121n; // × 121 / 100 (VAT 21%)
const MARKET_SHARE = 98n; // market price − 2%, × 98 / 100
const MIN_ADAOS_BP = 1600n;
const NO_MARKET_ADAOS_BP = 2000n;
const DEFAULT_COMMISSION_BP = 1800;

function requireInteger(name: string, value: number, min: number): void {
  if (!Number.isSafeInteger(value) || value < min) {
    throw new RangeError(`${name} must be an integer ≥ ${min}, got ${value}.`);
  }
}

function validate(input: PriceInput): void {
  requireInteger("nodPriceBani", input.nodPriceBani, 1);
  requireInteger("sellers", input.sellers, 0);
  if (input.bestSalePriceBani !== null) {
    requireInteger("bestSalePriceBani", input.bestSalePriceBani, 0);
  }
  if (input.commissionBp !== null) {
    requireInteger("commissionBp", input.commissionBp, 0);
  }
  if (input.manualPriceBani !== null) {
    requireInteger("manualPriceBani", input.manualPriceBani, 1);
  }
}

export function computePrice(input: PriceInput): PriceResult {
  validate(input);
  const steps: PriceStep[] = [];
  const nod = BigInt(input.nodPriceBani);

  steps.push({
    id: "nod-vat",
    text: `Preț NOD ${formatLei(nod)} fără TVA + TVA 21% = ${formatLeiExact(nod * VAT, 100n)}.`,
  });

  const commissionSource = input.commissionBp === null ? "default" : "export";
  const commissionBp = input.commissionBp ?? DEFAULT_COMMISSION_BP;
  const c = BigInt(commissionBp);
  steps.push({
    id: "commission",
    text:
      commissionSource === "export"
        ? `Comision eMAG ${formatPercent(c)}, din exportul eMAG.`
        : `Comision eMAG ${formatPercent(c)}, implicit: lipsește din exportul eMAG.`,
  });

  // The market price as an exact fraction of bani (D-019). The export's price counts only
  // with at least one seller; on a tie the source is the export.
  let market: { num: bigint; den: bigint; source: "emag" | "manual" } | null =
    null;
  const best =
    input.bestSalePriceBani === null ? null : BigInt(input.bestSalePriceBani);
  if (best !== null && input.sellers >= 1) {
    market = { num: best * VAT, den: 100n, source: "emag" };
  }
  if (input.manualPriceBani !== null) {
    const manual = BigInt(input.manualPriceBani);
    if (market === null || manual * market.den < market.num) {
      market = { num: manual, den: 1n, source: "manual" };
    }
  }

  if (market === null) {
    steps.push({
      id: "market",
      text: "Prețul pieței: nu există, iar fără preț de piață se aplică adaosul de 20%.",
    });
  } else if (market.source === "emag" && best !== null) {
    steps.push({
      id: "market",
      text: `Prețul pieței: ${formatLeiExact(market.num, market.den)}, cel mai mic preț din exportul eMAG (${formatLei(best)} fără TVA + TVA 21%).`,
    });
  } else {
    steps.push({
      id: "market",
      text: `Prețul pieței: ${formatLei(market.num)}, introdus de operator (Altex sau compari.ro).`,
    });
  }

  const guide = best !== null && input.sellers === 0 ? best : null;
  if (guide !== null) {
    steps.push({
      id: "guide",
      text: `Cel mai mic preț din exportul eMAG, ${formatLei(guide)} fără TVA (${formatLeiExact(guide * VAT, 100n)} cu TVA), e doar orientativ: produsul are 0 vânzători.`,
    });
  }

  // Cost with VAT and commission, without adaos: nod × 121/100 × (BP + c)/BP.
  const costNum = nod * VAT * (BP + c);
  const costDen = 100n * BP;

  let price: bigint;
  let adaosBp: bigint;
  let recommended: boolean;
  if (market === null) {
    const num = costNum * (BP + NO_MARKET_ADAOS_BP);
    const den = costDen * BP;
    price = roundToLeiHalfUp(num, den);
    adaosBp = NO_MARKET_ADAOS_BP;
    recommended = true;
    steps.push({
      id: "price",
      text: `Preț: ${formatLeiExact(nod * VAT, 100n)} + adaos ${formatPercent(NO_MARKET_ADAOS_BP)} + comision ${formatPercent(c)} = ${formatLeiExact(num, den)}, rotunjit la leu: ${formatLei(price)}.`,
    });
  } else {
    const num = market.num * MARKET_SHARE;
    const den = market.den * 100n;
    price = roundToLeiHalfUp(num, den);
    // adaos = price / cost − 1, compared with 16% exactly, without rounding.
    adaosBp = divRoundHalfUp(price * costDen * BP, costNum) - BP;
    recommended = price * costDen * BP >= costNum * (BP + MIN_ADAOS_BP);
    steps.push({
      id: "price",
      text: `Preț: prețul pieței ${formatLeiExact(market.num, market.den)} − 2% = ${formatLeiExact(num, den)}, rotunjit la leu: ${formatLei(price)}.`,
    });
  }

  // The adaos in lei: price / (1 + commission) − NOD price with VAT.
  const adaosBani = divRoundHalfUp(
    price * BP * 100n - nod * VAT * (BP + c),
    (BP + c) * 100n,
  );
  steps.push({
    id: "adaos",
    text:
      market === null
        ? `Adaos: ${formatPercent(adaosBp)} peste prețul NOD cu TVA; după rotunjire, ${formatLei(adaosBani)}.`
        : `Adaos: ${formatPercent(adaosBp)} peste prețul NOD cu TVA, adică ${formatLei(adaosBani)}.`,
  });

  steps.push({
    id: "decision",
    text: recommended
      ? market === null
        ? "Se recomandă, cu adaosul de 20% (fără preț de piață)."
        : `Se recomandă: adaosul ${formatPercent(adaosBp)} e cel puțin 16%.`
      : `Nu se recomandă: adaosul ${formatPercent(adaosBp)} e sub minimul de 16%.`,
  });

  return {
    recommended,
    priceBani: Number(price),
    adaosBp: Number(adaosBp),
    adaosBani: Number(adaosBani),
    commissionBp,
    commissionSource,
    market:
      market === null
        ? null
        : {
            priceBani: Number(divRoundHalfUp(market.num, market.den)),
            source: market.source,
          },
    guideBestSalePriceBani: guide === null ? null : Number(guide),
    notRecommendedReason: recommended ? null : "adaos-below-16",
    steps,
  };
}
