import { PropertyTaxResult } from '../logic/propertyTaxCalculations';
interface Props { result: PropertyTaxResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Annual Property Tax</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Estimated annual property tax cost</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.baseTaxLow)}</div><div className="stat-label">Base Tax Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalCost)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.baseTaxHigh)}</div><div className="stat-label">Base Tax High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not tax, legal, or financial advice.</p>
    </div>);
}
