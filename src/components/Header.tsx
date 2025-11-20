import React from 'react';
import { Zap } from 'lucide-react';
import Image from 'next/image';
import { MarketData } from '@/types';
import { formatCurrency, formatPercentage } from '@/lib/utils';

interface HeaderProps {
  marketData: MarketData;
}

export default function Header({ marketData }: HeaderProps) {
  const priceChangeColor = marketData.priceChange24h >= 0 
    ? 'text-solana-green' 
    : 'text-red-400';

  return (
    <div className="h-auto lg:h-16 border-b border-gray-800 flex flex-col lg:flex-row items-start lg:items-center px-4 lg:px-6 py-3 lg:py-0 gap-3 lg:gap-4 bg-[#151925]">
      {/* Left Section: Market Info */}
      <div className="flex items-center gap-2 lg:gap-4 w-full lg:w-auto">
        <div className="flex items-center gap-2 lg:gap-3">
          {/* Logo - shows on desktop, hidden on very small mobile */}
          <div className="hidden sm:block">
            <Image 
              src="/logo.svg" 
              alt="MockDEX" 
              width={140}
              height={32}
              className="h-7 lg:h-8 w-auto"
              priority
            />
          </div>
          {/* Compact version for very small screens */}
          <div className="sm:hidden flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-solana-purple to-solana-green flex items-center justify-center font-bold text-black text-xs">
              M
            </div>
            <h1 className="text-base font-bold text-white"></h1>
          </div>
        </div>
        
        <div className="h-6 w-px bg-gray-700 hidden sm:block" />
        
        <div className="flex items-center gap-2">
          <h2 className="text-sm lg:text-base font-bold text-white">TRUMP 2024</h2>
          <span className="text-solana-green font-mono text-sm lg:text-base">
            ${marketData.currentPrice.toFixed(2)}
          </span>
          <span className="bg-solana-purple/20 text-solana-purple text-[10px] lg:text-xs px-1.5 lg:px-2 py-0.5 lg:py-1 rounded border border-solana-purple/30 whitespace-nowrap">
            Solana-Perp
          </span>
        </div>
      </div>
      
      {/* Right Section: Stats - Responsive Grid */}
      <div className="flex gap-4 lg:gap-6 text-xs lg:text-sm text-gray-400 w-full lg:w-auto justify-between lg:justify-end lg:ml-auto overflow-x-auto">
        <div className="flex flex-col items-start lg:items-end min-w-fit">
          <span className="text-[10px] lg:text-xs text-gray-500 whitespace-nowrap">24h Change</span>
          <span className={`${priceChangeColor} font-mono text-xs lg:text-sm`}>
            {marketData.priceChange24h >= 0 ? '+' : ''}
            {formatPercentage(marketData.priceChange24h)}
          </span>
        </div>
        <div className="flex flex-col items-start lg:items-end min-w-fit">
          <span className="text-[10px] lg:text-xs text-gray-500 whitespace-nowrap">Oracle</span>
          <span className="text-solana-green flex items-center gap-1 text-xs lg:text-sm">
            <Zap size={10} /> {marketData.oracleLatency}ms
          </span>
        </div>
        <div className="flex flex-col items-start lg:items-end min-w-fit">
          <span className="text-[10px] lg:text-xs text-gray-500 whitespace-nowrap">24h Vol</span>
          <span className="text-white text-xs lg:text-sm">
            ${(marketData.volume24h / 1000000).toFixed(1)}M
          </span>
        </div>
      </div>
    </div>
  );
}