import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, decimals: number = 2): string {
  return price.toFixed(decimals);
}

export function formatCurrency(amount: number, currency: string = 'USDC'): string {
  return `${amount.toFixed(2)} ${currency}`;
}

export function formatPercentage(value: number, decimals: number = 2): string {
  return `${(value * 100).toFixed(decimals)}%`;
}

export function calculatePnL(
  entryPrice: number,
  currentPrice: number,
  size: number,
  side: 'Long' | 'Short',
  leverage: number
): number {
  const priceChange = side === 'Long' 
    ? currentPrice - entryPrice 
    : entryPrice - currentPrice;
  
  return (priceChange / entryPrice) * size * leverage;
}

export function calculateLiquidationPrice(
  entryPrice: number,
  leverage: number,
  side: 'Long' | 'Short'
): number {
  const maintenanceMargin = 0.05; // 5%
  const liquidationDistance = (1 / leverage) - maintenanceMargin;
  
  if (side === 'Long') {
    return entryPrice * (1 - liquidationDistance);
  } else {
    return entryPrice * (1 + liquidationDistance);
  }
}

export function generateMockPriceData(
  basePrice: number,
  periods: number = 100,
  volatility: number = 0.02
): Array<{ time: number; price: number; volume: number }> {
  const data = [];
  let price = basePrice;
  const now = Date.now();
  
  for (let i = 0; i < periods; i++) {
    const change = (Math.random() - 0.5) * volatility;
    price = Math.max(0.01, Math.min(0.99, price + change));
    
    data.push({
      time: now - (periods - i) * 60000, // 1 minute intervals
      price: parseFloat(price.toFixed(3)),
      volume: Math.random() * 1000000 + 500000,
    });
  }
  
  return data;
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}
