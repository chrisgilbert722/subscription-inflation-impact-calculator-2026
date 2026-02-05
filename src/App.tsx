import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import AdContainer from './components/AdContainer';
import Footer from './components/Footer';
import { calculateSubscriptionInflation, generateBreakdownRows, SubscriptionInflationInput } from './logic/subscriptionInflationCalculations';

export default function App() {
    const [inputs, setInputs] = useState<SubscriptionInflationInput>({ monthlySubscriptionTotal: '100', annualIncreaseRate: 'average', timeHorizon: '5', subscriptionGrowth: 'none' });
    const result = calculateSubscriptionInflation(inputs);
    const rows = generateBreakdownRows(inputs);
    return (
        <div className="container">
            <Header /><AdContainer slot="top-banner" format="horizontal" /><ResultsPanel result={result} /><InputCard inputs={inputs} setInputs={setInputs} /><BreakdownTable rows={rows} /><AdContainer slot="mid-content" format="rectangle" /><SEOText /><Footer /><AdContainer slot="sticky-footer" format="horizontal" sticky />
        </div>
    );
}
