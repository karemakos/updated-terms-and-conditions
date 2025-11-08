
import React from 'react';
import useGoldData from '../hooks/useGoldData';
import { useLanguage } from '../context/LanguageContext';
import AnalyticsCard from '../components/AnalyticsCard';
import PriceChart from '../components/PriceChart';

const HomePage: React.FC = () => {
    const goldData = useGoldData();
    const { t } = useLanguage();

    if (!goldData) {
        return <div className="flex items-center justify-center h-full text-lg">Loading Analytics...</div>;
    }

    const getPrediction = () => {
        switch (goldData.trend) {
            case 'up':
                return t('predictionUp');
            case 'down':
                return t('predictionDown');
            case 'stable':
                return t('predictionStable');
        }
    };

    return (
        <div className="space-y-8">
            {/* Analytics Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnalyticsCard title={t('goldPriceOunce')} value={`$${goldData.priceOunce.toFixed(2)}`} />
                <AnalyticsCard title={t('goldPriceGram')} value={`$${goldData.priceGram.toFixed(2)}`} />
                <AnalyticsCard title={t('dailyChange')} value={`${goldData.dailyChange.toFixed(2)}`} change={goldData.dailyChange} unit="%" />
                <AnalyticsCard title={t('weeklyChange')} value={`${goldData.weeklyChange.toFixed(2)}`} change={goldData.weeklyChange} unit="%" />
            </div>

            {/* Price Chart and Analysis */}
            <div className="bg-light-bg p-6 rounded-xl shadow-lg border border-white/10">
                <h2 className="text-2xl font-bold mb-4 text-white">{t('priceTrend')}</h2>
                <PriceChart data={goldData.history} />
            </div>

            <div className="bg-light-bg p-6 rounded-xl shadow-lg border border-white/10">
                 <h2 className="text-2xl font-bold mb-4 text-white">{t('analysisSummary')}</h2>
                 <p className="text-text-secondary">{getPrediction()}</p>
            </div>
        </div>
    );
};

export default HomePage;
