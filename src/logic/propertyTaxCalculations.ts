export interface PropertyTaxInput {
    homeValue: number;
    region: 'northeast' | 'southeast' | 'midwest' | 'southwest' | 'west';
    taxRateTier: 'low' | 'moderate' | 'high' | 'very_high';
    exemption: 'none' | 'homestead' | 'senior' | 'both';
}

export interface PropertyTaxResult {
    totalCostLow: number;
    totalCostHigh: number;
    baseTaxLow: number;
    baseTaxHigh: number;
    regionalVarianceLow: number;
    regionalVarianceHigh: number;
    exemptionSavingsLow: number;
    exemptionSavingsHigh: number;
    avgTotalCost: number;
}

export function calculatePropertyTax(input: PropertyTaxInput): PropertyTaxResult {
    const taxRates = {
        low: { low: 0.005, high: 0.008 },
        moderate: { low: 0.008, high: 0.012 },
        high: { low: 0.012, high: 0.018 },
        very_high: { low: 0.018, high: 0.025 },
    } as const;

    const regionMultipliers = {
        northeast: { low: 1.10, high: 1.30 },
        southeast: { low: 0.80, high: 0.95 },
        midwest: { low: 0.90, high: 1.10 },
        southwest: { low: 0.85, high: 1.00 },
        west: { low: 0.95, high: 1.20 },
    } as const;

    const exemptionAmounts = {
        none: { low: 0, high: 0 },
        homestead: { low: 25000, high: 50000 },
        senior: { low: 10000, high: 25000 },
        both: { low: 35000, high: 75000 },
    } as const;

    const rate = taxRates[input.taxRateTier];
    const regionMult = regionMultipliers[input.region];
    const exemption = exemptionAmounts[input.exemption];

    // Base tax before regional adjustment
    const baseTaxLow = Math.round(input.homeValue * rate.low);
    const baseTaxHigh = Math.round(input.homeValue * rate.high);

    // Regional variance impact (difference from base)
    const regionalVarianceLow = Math.round(baseTaxLow * (regionMult.low - 1));
    const regionalVarianceHigh = Math.round(baseTaxHigh * (regionMult.high - 1));

    // Exemption savings (reduce assessed value, then calculate tax savings)
    const exemptionSavingsLow = Math.round(exemption.low * rate.low * regionMult.low);
    const exemptionSavingsHigh = Math.round(exemption.high * rate.high * regionMult.high);

    // Total = base * regional multiplier - exemption savings
    const totalCostLow = Math.max(0, Math.round(input.homeValue * rate.low * regionMult.low) - exemptionSavingsLow);
    const totalCostHigh = Math.max(0, Math.round(input.homeValue * rate.high * regionMult.high) - exemptionSavingsHigh);
    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return {
        totalCostLow,
        totalCostHigh,
        baseTaxLow,
        baseTaxHigh,
        regionalVarianceLow,
        regionalVarianceHigh,
        exemptionSavingsLow,
        exemptionSavingsHigh,
        avgTotalCost,
    };
}
