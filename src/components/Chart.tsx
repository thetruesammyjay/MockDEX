import React from 'react';
import { Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '@/types';
import { formatPrice } from '@/lib/utils';

interface ChartProps {
  data: ChartDataPoint[];
  isLoading?: boolean;
}

export default function Chart({ data, isLoading }: ChartProps) {
  if (isLoading || data.length === 0) {
    return (
      <div className="absolute inset-0 flex items-center justify-center text-gray-600 flex-col gap-2 px-4">
        <Activity size={40} className="lg:w-12 lg:h-12 opacity-20 animate-pulse" />
        <span className="text-xs lg:text-sm text-center">[Loading Market Data...]</span>
      </div>
    );
  }

  // Transform data for recharts
  const chartData = data.map(point => ({
    time: new Date(point.time).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    price: point.price,
  }));

  return (
    <div className="w-full h-full p-2 lg:p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
          <XAxis 
            dataKey="time" 
            stroke="#6b7280"
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            tickLine={{ stroke: '#374151' }}
            interval="preserveStartEnd"
            minTickGap={30}
          />
          <YAxis 
            domain={['dataMin - 0.02', 'dataMax + 0.02']}
            stroke="#6b7280"
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            tickLine={{ stroke: '#374151' }}
            tickFormatter={(value) => `$${formatPrice(value, 2)}`}
            width={45}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1c2333', 
              border: '1px solid #2a3040',
              borderRadius: '8px',
              color: '#fff',
              fontSize: '12px'
            }}
            formatter={(value: number) => [`$${formatPrice(value, 3)}`, 'Price']}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#14F195" 
            strokeWidth={2}
            dot={false}
            animationDuration={300}
          />
        </LineChart>
      </ResponsiveContainer>
      
      <div className="absolute bottom-2 left-2 lg:bottom-6 lg:left-6 text-[10px] lg:text-xs text-gray-500">
        <div className="bg-solana-card/80 backdrop-blur-sm px-2 py-1 lg:px-3 lg:py-2 rounded-lg border border-gray-700">
          [Polymarket Data via Switchboard]
        </div>
      </div>
    </div>
  );
}
