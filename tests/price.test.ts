import { describe, expect, it } from "vitest";

import { computePrice, type PriceInput } from "../src/domain/price.ts";

// Unit tests for the price function (D-018, D-019, D-020, D-009). Amounts in bani,
// commission in basis points (1800 = 18%). The numbers come from the client's answers
// in INTERVIEW.md §2, unless a test says otherwise.
function input(overrides: Partial<PriceInput>): PriceInput {
  return {
    nodPriceBani: 10000,
    bestSalePriceBani: null,
    sellers: 0,
    commissionBp: 1800,
    manualPriceBani: null,
    ...overrides,
  };
}

describe("computePrice", () => {
  it("1. client's example without a market price: 100 lei at NOD, 18% → 171 lei, adaos 20%", () => {
    const result = computePrice(input({}));

    expect(result.recommended).toBe(true);
    expect(result.priceBani).toBe(17100);
    expect(result.adaosBp).toBe(2000);
    expect(result.adaosBani).toBe(2392);
    expect(result.market).toBeNull();
    expect(result.notRecommendedReason).toBeNull();
  });

  it("2. client's example with the market at 130 lei → 127 lei, adaos below 16%, not recommended", () => {
    const result = computePrice(input({ manualPriceBani: 13000 }));

    expect(result.priceBani).toBe(12700);
    expect(result.adaosBp).toBeLessThan(0);
    expect(result.recommended).toBe(false);
    expect(result.notRecommendedReason).toBe("adaos-below-16");
  });

  it("3. a large adaos has no cap (the cable): 30 lei at NOD, market 150 lei → 147 lei, recommended", () => {
    const result = computePrice(
      input({ nodPriceBani: 3000, manualPriceBani: 15000 }),
    );

    expect(result.priceBani).toBe(14700);
    expect(result.adaosBp).toBeGreaterThan(2000);
    expect(result.recommended).toBe(true);
  });

  it("4a. an adaos of exactly 16% is recommended", () => {
    // Values chosen so that the price is a whole leu: 2,000 × 1.21 × 1.16 × 1.25 = 3,509 lei.
    const result = computePrice(
      input({
        nodPriceBani: 200000,
        commissionBp: 2500,
        manualPriceBani: 358100,
      }),
    );

    expect(result.priceBani).toBe(350900);
    expect(result.adaosBp).toBe(1600);
    expect(result.recommended).toBe(true);
  });

  it("4b. rounding that brings the adaos just under 16% makes the product not recommended", () => {
    const result = computePrice(
      input({
        nodPriceBani: 200000,
        commissionBp: 2500,
        manualPriceBani: 358000,
      }),
    );

    expect(result.priceBani).toBe(350800);
    expect(result.adaosBp).toBe(1597);
    expect(result.recommended).toBe(false);
    expect(result.notRecommendedReason).toBe("adaos-below-16");
  });

  it("5. best_sale_price is without VAT: 15 lei in the export is a market price of 18.15 lei", () => {
    const result = computePrice(
      input({ nodPriceBani: 1000, bestSalePriceBani: 1500, sellers: 1 }),
    );

    expect(result.market).toEqual({ priceBani: 1815, source: "emag" });
    expect(result.priceBani).toBe(1800);
  });

  it("6. a typed-in price lower than the export's is the market price", () => {
    const result = computePrice(
      input({
        nodPriceBani: 5000,
        bestSalePriceBani: 10000,
        sellers: 1,
        manualPriceBani: 11500,
      }),
    );

    expect(result.market).toEqual({ priceBani: 11500, source: "manual" });
  });

  it("7. with 0 sellers best_sale_price is only a guide; without a typed-in price the adaos is 20%", () => {
    const result = computePrice(
      input({ nodPriceBani: 1000, bestSalePriceBani: 1500, sellers: 0 }),
    );

    expect(result.market).toBeNull();
    expect(result.guideBestSalePriceBani).toBe(1500);
    expect(result.adaosBp).toBe(2000);
    expect(result.priceBani).toBe(1700);
    expect(result.steps.map((step) => step.id)).toContain("guide");
  });

  it("7b. with 0 sellers and a typed-in price, only the typed-in price counts", () => {
    const result = computePrice(
      input({
        nodPriceBani: 1000,
        bestSalePriceBani: 1500,
        sellers: 0,
        manualPriceBani: 2000,
      }),
    );

    expect(result.market).toEqual({ priceBani: 2000, source: "manual" });
    expect(result.guideBestSalePriceBani).toBe(1500);
  });

  it("8. a missing commission is 18%, and the explanation says so", () => {
    const result = computePrice(input({ commissionBp: null }));

    expect(result.commissionBp).toBe(1800);
    expect(result.commissionSource).toBe("default");
    expect(result.priceBani).toBe(17100);
    const commission = result.steps.find((step) => step.id === "commission");
    expect(commission?.text).toContain("18,00%");
    expect(commission?.text).toContain("implicit");
  });

  it("9. rounding to a whole leu takes ,50 up and ,49 down", () => {
    expect(
      computePrice(input({ nodPriceBani: 1000, manualPriceBani: 2500 }))
        .priceBani,
    ).toBe(2500);
    expect(
      computePrice(input({ nodPriceBani: 1000, manualPriceBani: 2499 }))
        .priceBani,
    ).toBe(2400);
  });

  it("10. the same input always gives the same result and is not changed", () => {
    const frozen = Object.freeze(
      input({ bestSalePriceBani: 12000, sellers: 1, manualPriceBani: 15000 }),
    );

    const first = computePrice(frozen);
    const second = computePrice(frozen);

    expect(second).toEqual(first);
    expect(frozen).toEqual(
      input({ bestSalePriceBani: 12000, sellers: 1, manualPriceBani: 15000 }),
    );
  });

  it("11. the explanation has every step with its numbers", () => {
    const result = computePrice(input({}));
    const text = (id: string) =>
      result.steps.find((step) => step.id === id)?.text ?? "";

    expect(result.steps.map((step) => step.id)).toEqual([
      "nod-vat",
      "commission",
      "market",
      "price",
      "adaos",
      "decision",
    ]);
    expect(text("nod-vat")).toContain("100,00 lei");
    expect(text("nod-vat")).toContain("121,00 lei");
    expect(text("commission")).toContain("18,00%");
    expect(text("market")).toContain("fără preț de piață");
    expect(text("price")).toContain("20,00%");
    expect(text("price")).toContain("171,34 lei");
    expect(text("price")).toContain("171,00 lei");
    expect(text("adaos")).toContain("23,92 lei");
  });

  it("11b. a product that is not recommended has the reason in the explanation", () => {
    const result = computePrice(
      input({
        nodPriceBani: 200000,
        commissionBp: 2500,
        manualPriceBani: 358000,
      }),
    );
    const decision = result.steps.find((step) => step.id === "decision");

    expect(decision?.text).toContain("15,97%");
    expect(decision?.text).toContain("16%");
  });

  it("12. invalid input is refused", () => {
    expect(() => computePrice(input({ nodPriceBani: 0 }))).toThrow(RangeError);
    expect(() => computePrice(input({ nodPriceBani: 10.5 }))).toThrow(
      RangeError,
    );
    expect(() => computePrice(input({ commissionBp: -1 }))).toThrow(
      RangeError,
    );
    expect(() => computePrice(input({ manualPriceBani: -100 }))).toThrow(
      RangeError,
    );
    expect(() => computePrice(input({ sellers: -1 }))).toThrow(RangeError);
  });
});
