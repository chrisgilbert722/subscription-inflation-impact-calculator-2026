import { SubscriptionInflationInput, monthlyTiers, annualIncreaseRates, timeHorizons, subscriptionGrowthOptions } from '../logic/subscriptionInflationCalculations';

interface InputCardProps { inputs: SubscriptionInflationInput; setInputs: React.Dispatch<React.SetStateAction<SubscriptionInflationInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Monthly Subscription Total</label>
                    <select value={inputs.monthlySubscriptionTotal} onChange={e => setInputs(prev => ({ ...prev, monthlySubscriptionTotal: e.target.value }))}>
                        {monthlyTiers.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                    </select>
                </div>
                <div className="input-group"><label>Annual Inflation Rate</label>
                    <select value={inputs.annualIncreaseRate} onChange={e => setInputs(prev => ({ ...prev, annualIncreaseRate: e.target.value }))}>
                        {annualIncreaseRates.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                    </select>
                </div>
                <div className="input-group"><label>Years Projected</label>
                    <select value={inputs.timeHorizon} onChange={e => setInputs(prev => ({ ...prev, timeHorizon: e.target.value }))}>
                        {timeHorizons.map(h => <option key={h.value} value={h.value}>{h.label}</option>)}
                    </select>
                </div>
                <div className="input-group"><label>Subscription Growth (Optional)</label>
                    <select value={inputs.subscriptionGrowth} onChange={e => setInputs(prev => ({ ...prev, subscriptionGrowth: e.target.value }))}>
                        {subscriptionGrowthOptions.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                    </select>
                </div>
            </div>
        </div>
    );
}
