import { useState, useCallback } from 'react';
import { AISignal, ChartDataPoint } from '@/types';
import { fetchAISignal } from '@/lib/api';

export function useAISignal() {
  const [signal, setSignal] = useState<AISignal | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchSignal = useCallback(async (
    symbol: string,
    chartData: ChartDataPoint[]
  ) => {
    if (chartData.length === 0) {
      setError('No chart data available');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const prices = chartData.map(d => d.price);
      const volumes = chartData.map(d => d.volume);

      const aiSignal = await fetchAISignal(symbol, prices, volumes);
      setSignal(aiSignal);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch AI signal');
      console.error('Error fetching AI signal:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearSignal = useCallback(() => {
    setSignal(null);
    setError(null);
  }, []);

  return {
    signal,
    isLoading,
    error,
    fetchSignal,
    clearSignal,
  };
}
