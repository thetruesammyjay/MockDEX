export type OrderSide = 'Long' | 'Short';

export type OrderType = 'Market' | 'Limit';

export interface MarketData {
  symbol: string;
  currentPrice: number;
  volume24h: number;
  priceChange24h: number;
  oracleLatency: number;
}

export interface AISignal {
  trend: 'BULLISH' | 'BEARISH';
  confidence: number;
  entry: number;
  tp: number;
  sl: number;
  message: string;
  volatilityScore?: number;
  reasoning?: string;
}

export interface Position {
  id: string;
  side: OrderSide;
  size: number;
  entryPrice: number;
  leverage: number;
  collateral: number;
  unrealizedPnL: number;
  liquidationPrice: number;
}

export interface WalletState {
  connected: boolean;
  publicKey: string | null;
  balance: number;
}

export interface OrderFormData {
  side: OrderSide;
  orderType: OrderType;
  entryPrice: number;
  collateralSize: number;
  leverage: number;
  takeProfit?: number;
  stopLoss?: number;
}

export interface ChartDataPoint {
  time: number;
  price: number;
  volume: number;
}
