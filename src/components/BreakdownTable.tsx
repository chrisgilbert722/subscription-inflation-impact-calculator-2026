import { BreakdownRow, formatCurrency, formatCurrencyDecimal } from '../logic/subscriptionInflationCalculations';
interface BreakdownTableProps { rows: BreakdownRow[]; }
export default function BreakdownTable({ rows }: BreakdownTableProps) {
    return (
        <div className="card">
            <h3 style={{ margin: '0 0 1rem' }}>Year-by-Year Breakdown</h3>
            <table><thead><tr><th>Year</th><th>Monthly (Low)</th><th>Monthly (High)</th><th>Inflation Impact (Low)</th><th>Inflation Impact (High)</th></tr></thead>
                <tbody>{rows.map(row => (<tr key={row.label}><td>{row.label}</td><td>{formatCurrencyDecimal(row.endMonthlyLow)}</td><td>{formatCurrencyDecimal(row.endMonthlyHigh)}</td><td>{formatCurrency(row.inflationImpactLow)}</td><td>{formatCurrency(row.inflationImpactHigh)}</td></tr>))}</tbody>
            </table>
        </div>
    );
}
