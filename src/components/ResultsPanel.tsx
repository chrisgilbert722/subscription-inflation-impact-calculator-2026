import { SubscriptionInflationResult, formatCurrency, formatCurrencyDecimal } from '../logic/subscriptionInflationCalculations';
interface ResultsPanelProps { result: SubscriptionInflationResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Estimated Future Subscription Cost</h2>
            <div className="hero-number">{formatCurrency(result.totalCostLow)} – {formatCurrency(result.totalCostHigh)}</div>
            <div className="hero-label">Total estimated subscription spending over the projection period</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{formatCurrencyDecimal(result.monthlyAtEndLow)} – {formatCurrencyDecimal(result.monthlyAtEndHigh)}</div><div className="stat-label">Monthly at End</div></div>
                <div className="secondary-stat"><div className="stat-value">{formatCurrency(result.inflationImpactLow)}</div><div className="stat-label">Inflation Impact (Low)</div></div>
                <div className="secondary-stat"><div className="stat-value">{formatCurrency(result.inflationImpactHigh)}</div><div className="stat-label">Inflation Impact (High)</div></div>
            </div>
        </div>
    );
}
