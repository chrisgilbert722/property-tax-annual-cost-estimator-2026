import { PropertyTaxInput } from '../logic/propertyTaxCalculations';
interface Props { inputs: PropertyTaxInput; setInputs: (v: PropertyTaxInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: field === 'homeValue' ? Number(value) : value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Home Value ($)</label><input type="number" min="50000" max="2000000" step="10000" value={inputs.homeValue} onChange={e => u('homeValue', e.target.value)} /></div>
            <div className="input-group"><label>State / Region</label><select value={inputs.region} onChange={e => u('region', e.target.value)}><option value="northeast">Northeast</option><option value="southeast">Southeast</option><option value="midwest">Midwest</option><option value="southwest">Southwest</option><option value="west">West</option></select></div>
            <div className="input-group"><label>Local Tax Rate Tier</label><select value={inputs.taxRateTier} onChange={e => u('taxRateTier', e.target.value)}><option value="low">Low</option><option value="moderate">Moderate</option><option value="high">High</option><option value="very_high">Very High</option></select></div>
            <div className="input-group"><label>Exemptions</label><select value={inputs.exemption} onChange={e => u('exemption', e.target.value)}><option value="none">None</option><option value="homestead">Homestead</option><option value="senior">Senior</option><option value="both">Homestead + Senior</option></select></div>
        </div></div>);
}
