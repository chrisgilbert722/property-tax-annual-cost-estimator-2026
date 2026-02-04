import { PropertyTaxResult, PropertyTaxInput } from '../logic/propertyTaxCalculations';
interface Props { result: PropertyTaxResult; inputs: PropertyTaxInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const regionLabels = { northeast: 'Northeast', southeast: 'Southeast', midwest: 'Midwest', southwest: 'Southwest', west: 'West' } as const;
    const tierLabels = { low: 'Low', moderate: 'Moderate', high: 'High', very_high: 'Very High' } as const;
    const exemptionLabels = { none: 'None', homestead: 'Homestead', senior: 'Senior', both: 'Homestead + Senior' } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Home Value</td><td style={{ textAlign: 'right' }}>{fmt(inputs.homeValue)}</td></tr>
        <tr><td>Region</td><td style={{ textAlign: 'right' }}>{regionLabels[inputs.region]}</td></tr>
        <tr><td>Tax Rate Tier</td><td style={{ textAlign: 'right' }}>{tierLabels[inputs.taxRateTier]}</td></tr>
        <tr><td>Exemptions</td><td style={{ textAlign: 'right' }}>{exemptionLabels[inputs.exemption]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Base Tax</td><td style={{ textAlign: 'right' }}>{fmt(result.baseTaxLow)} &ndash; {fmt(result.baseTaxHigh)}</td></tr>
        <tr><td>Regional Variance</td><td style={{ textAlign: 'right' }}>{fmt(result.regionalVarianceLow)} &ndash; {fmt(result.regionalVarianceHigh)}</td></tr>
        <tr><td>Exemption Savings</td><td style={{ textAlign: 'right' }}>{fmt(result.exemptionSavingsLow)} &ndash; {fmt(result.exemptionSavingsHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Annual Property Tax</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
