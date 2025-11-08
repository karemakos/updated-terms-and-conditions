
import { useState, useEffect } from 'react';
import type { GoldData } from '../types';

// Function to generate mock historical data
const generateInitialHistory = (basePrice: number) => {
    const history = [];
    let price = basePrice;
    for (let i = 0; i < 30; i++) {
        const date = new Date();
        date.setMinutes(date.getMinutes() - (30 - i) * 5);
        price += (Math.random() - 0.5) * 10;
        history.push({
            time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            price: parseFloat(price.toFixed(2)),
        });
    }
    return history;
};

const useGoldData = (): GoldData | null => {
    const [data, setData] = useState<GoldData | null>(null);

    useEffect(() => {
        const basePriceOunce = 1950.00;

        // Initialize with some data
        const initialHistory = generateInitialHistory(basePriceOunce);
        const currentPrice = initialHistory[initialHistory.length - 1].price;
        const dailyStartPrice = initialHistory[0].price * (1 + (Math.random() - 0.5) * 0.02);
        const weeklyStartPrice = initialHistory[0].price * (1 + (Math.random() - 0.5) * 0.05);

        const initialData: GoldData = {
            priceOunce: currentPrice,
            priceGram: parseFloat((currentPrice / 31.1035).toFixed(2)),
            dailyChange: parseFloat(((currentPrice - dailyStartPrice) / dailyStartPrice * 100).toFixed(2)),
            weeklyChange: parseFloat(((currentPrice - weeklyStartPrice) / weeklyStartPrice * 100).toFixed(2)),
            trend: 'stable',
            history: initialHistory,
        };
        setData(initialData);

        // Simulate real-time updates
        const interval = setInterval(() => {
            setData(prevData => {
                if (!prevData) return null;

                const lastPrice = prevData.history[prevData.history.length - 1].price;
                const change = (Math.random() - 0.49) * 2; // Bias towards slight increase
                const newPrice = parseFloat((lastPrice + change).toFixed(2));

                const newHistory = [...prevData.history.slice(1), {
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    price: newPrice,
                }];

                const newTrend = change > 0.5 ? 'up' : change < -0.5 ? 'down' : prevData.trend;

                return {
                    ...prevData,
                    priceOunce: newPrice,
                    priceGram: parseFloat((newPrice / 31.1035).toFixed(2)),
                    dailyChange: parseFloat(((newPrice - dailyStartPrice) / dailyStartPrice * 100).toFixed(2)),
                    weeklyChange: parseFloat(((newPrice - weeklyStartPrice) / weeklyStartPrice * 100).toFixed(2)),
                    trend: newTrend,
                    history: newHistory,
                };
            });
        }, 5000); // Update every 5 seconds

        return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return data;
};

export default useGoldData;
