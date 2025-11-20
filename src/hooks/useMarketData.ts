import { useState, useEffect, useCallback } from 'react';
import { MarketData, ChartDataPoint } from '@/types';
import { generateMockPriceData } from '@/lib/utils';

export function useMarketData(marketId: string, initialPrice: number = 0.65) {
  const [marketData, setMarketData] = useState<MarketData>({
    symbol: marketId,
    currentPrice: initialPrice,
    volume24h: 142500000,
    priceChange24h: 0.05,
    oracleLatency: 400,
  });

  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize chart data
  useEffect(() => {
    const initialData = generateMockPriceData(initialPrice, 100, 0.015);
    setChartData(initialData);
    setIsLoading(false);
  }, [initialPrice]);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMarketData(prev => {
        const volatility = 0.005; // 0.5% volatility
        const change = (Math.random() - 0.5) * volatility;
        const newPrice = Math.max(0.01, Math.min(0.99, prev.currentPrice + change));
        
        return {
          ...prev,
          currentPrice: parseFloat(newPrice.toFixed(3)),
          oracleLatency: Math.floor(Math.random() * 200 + 300), // 300-500ms
        };
      });

      // Add new data point to chart
      setChartData(prev => {
        const newPoint: ChartDataPoint = {
          time: Date.now(),
          price: marketData.currentPrice,
          volume: Math.random() * 1000000 + 500000,
        };
        
        // Keep last 100 points
        return [...prev.slice(-99), newPoint];
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [marketData.currentPrice]);

  const refreshMarketData = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setMarketData(prev => ({
        ...prev,
        volume24h: Math.random() * 50000000 + 100000000,
        priceChange24h: (Math.random() - 0.5) * 0.2,
      }));
      setIsLoading(false);
    }, 500);
  }, []);

  return {
    marketData,
    chartData,
    isLoading,
    refreshMarketData,
  };
}
