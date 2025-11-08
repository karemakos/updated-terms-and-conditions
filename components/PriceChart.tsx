
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import type { GoldData } from '../types';

interface PriceChartProps {
    data: GoldData['history'];
}

const PriceChart: React.FC<PriceChartProps> = ({ data }) => {
    return (
        <div className="h-80 md:h-96 w-full">
            <ResponsiveContainer>
                <AreaChart
                    data={data}
                    margin={{
                        top: 5,
                        right: 20,
                        left: -10,
                        bottom: 5,
                    }}
                >
                    <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#cc5500" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#cc5500" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.1)" />
                    <XAxis dataKey="time" stroke="#a0a0a0" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#a0a0a0" tick={{ fontSize: 12 }} domain={['dataMin - 10', 'dataMax + 10']} tickFormatter={(value) => `$${value}`} />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: '#1a2424', 
                            border: '1px solid #cc5500', 
                            color: '#e0e0e0' 
                        }} 
                        labelStyle={{ color: '#a0a0a0' }}
                        formatter={(value) => [`$${value}`, "Price"]}
                    />
                    <Area type="monotone" dataKey="price" stroke="#cc5500" strokeWidth={2} fillOpacity={1} fill="url(#colorPrice)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PriceChart;
