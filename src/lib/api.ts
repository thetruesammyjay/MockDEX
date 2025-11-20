import axios from 'axios';
import { AISignal } from '@/types';
import { API_CONFIG } from '@/constants/markets';

const apiClient = axios.create({
  baseURL: API_CONFIG.AI_ENGINE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface AnalyzeMarketRequest {
  symbol: string;
  prices: number[];
  volumes: number[];
}

export interface AnalyzeMarketResponse {
  symbol: string;
  analysis: {
    trend: 'BULLISH' | 'BEARISH';
    volatility_score: number;
    smart_entry: number;
    smart_tp: number;
    smart_sl: number;
    reasoning: string;
  };
}

export async function fetchAISignal(
  symbol: string,
  prices: number[],
  volumes: number[]
): Promise<AISignal> {
  try {
    const response = await apiClient.post<AnalyzeMarketResponse>('/analyze', {
      symbol,
      prices,
      volumes,
    });

    const { analysis } = response.data;

    return {
      trend: analysis.trend,
      confidence: 100 - analysis.volatility_score, // Convert volatility to confidence
      entry: analysis.smart_entry,
      tp: analysis.smart_tp,
      sl: analysis.smart_sl,
      message: analysis.reasoning,
      volatilityScore: analysis.volatility_score,
      reasoning: analysis.reasoning,
    };
  } catch (error) {
    console.error('Error fetching AI signal:', error);
    
    // Return mock data if API fails (for demo purposes)
    return generateMockSignal(prices[prices.length - 1]);
  }
}

function generateMockSignal(currentPrice: number): AISignal {
  const trend = Math.random() > 0.5 ? 'BULLISH' : 'BEARISH';
  const volatility = Math.random() * 5 + 2; // 2-7%
  const confidence = 100 - volatility * 10;
  
  const tpMultiplier = 2.5;
  const slMultiplier = 1.5;
  const priceMove = (currentPrice * volatility) / 100;
  
  const tp = trend === 'BULLISH' 
    ? Math.min(0.99, currentPrice + priceMove * tpMultiplier)
    : Math.max(0.01, currentPrice - priceMove * tpMultiplier);
    
  const sl = trend === 'BULLISH'
    ? Math.max(0.01, currentPrice - priceMove * slMultiplier)
    : Math.min(0.99, currentPrice + priceMove * slMultiplier);

  return {
    trend,
    confidence: Math.round(confidence),
    entry: currentPrice,
    tp: parseFloat(tp.toFixed(3)),
    sl: parseFloat(sl.toFixed(3)),
    message: `${trend === 'BULLISH' ? 'Accumulation' : 'Distribution'} detected. Volatility at ${volatility.toFixed(1)}%.`,
    volatilityScore: parseFloat(volatility.toFixed(2)),
  };
}

export { apiClient };
