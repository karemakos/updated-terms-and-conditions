
import React from 'react';
import { ArrowUpIcon, ArrowDownIcon } from './icons';

interface AnalyticsCardProps {
    title: string;
    value: string;
    change?: number;
    unit?: string;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ title, value, change, unit }) => {
    const isPositive = change !== undefined && change >= 0;

    return (
        <div className="bg-gradient-to-br from-light-bg to-petroleum-green/20 p-6 rounded-xl shadow-lg
                        border border-white/10 transition-all duration-300 hover:shadow-dark-orange/20 hover:border-dark-orange/50">
            <h3 className="text-text-secondary text-sm font-medium">{title}</h3>
            <div className="flex items-baseline space-x-2 mt-2">
                <p className="text-3xl font-bold text-white">{value}</p>
                {unit && <span className="text-text-secondary">{unit}</span>}
            </div>
            {change !== undefined && (
                <div className={`flex items-center mt-2 text-sm font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
                    {isPositive ? <ArrowUpIcon className="w-4 h-4" /> : <ArrowDownIcon className="w-4 h-4" />}
                    <span className="ml-1">{Math.abs(change)}%</span>
                </div>
            )}
        </div>
    );
};

export default AnalyticsCard;
