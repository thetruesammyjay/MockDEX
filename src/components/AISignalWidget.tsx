import React from 'react';
import { Brain } from 'lucide-react';
import { AISignal } from '@/types';

interface AISignalWidgetProps {
  signal: AISignal;
  onApplyTP: (price: number) => void;
  onApplySL: (price: number) => void;
}

export default function AISignalWidget({ signal, onApplyTP, onApplySL }: AISignalWidgetProps) {
  return (
    <div className="absolute top-2 right-2 lg:top-4 lg:right-4 bg-solana-card p-3 lg:p-4 rounded-xl border border-solana-purple/30 shadow-[0_0_20px_rgba(153,69,255,0.15)] w-[calc(100%-1rem)] max-w-[280px] lg:max-w-[300px] animate-in fade-in slide-in-from-right-5 backdrop-blur-md z-10">
      <div className="flex items-center justify-between mb-2 lg:mb-3">
        <div className="flex items-center gap-2 text-solana-green">
          <Brain size={16} className="lg:w-[18px] lg:h-[18px]" />
          <span className="text-[10px] lg:text-xs font-bold uppercase tracking-wider">AI Signal</span>
        </div>
        <span className="text-[9px] lg:text-[10px] bg-solana-green/10 text-solana-green px-1.5 lg:px-2 py-0.5 rounded-full">
          {signal.confidence}% Conf.
        </span>
      </div>
      
      <p className="text-xs lg:text-sm text-gray-300 mb-2 lg:mb-3 leading-snug">
        {signal.message}
      </p>
      
      <div className="grid grid-cols-2 gap-1.5 lg:gap-2 text-xs">
        <button
          onClick={() => onApplyTP(signal.tp)}
          className="bg-solana-green/10 p-2 lg:p-2.5 rounded-lg border border-solana-green/20 hover:bg-solana-green/20 transition-colors cursor-pointer group"
        >
          <div className="text-solana-green font-bold mb-0.5 lg:mb-1 text-[10px] lg:text-xs">TAKE PROFIT</div>
          <div className="font-mono text-sm lg:text-lg group-hover:underline">${signal.tp}</div>
        </button>
        <button
          onClick={() => onApplySL(signal.sl)}
          className="bg-red-500/10 p-2 lg:p-2.5 rounded-lg border border-red-500/20 hover:bg-red-500/20 transition-colors cursor-pointer group"
        >
          <div className="text-red-400 font-bold mb-0.5 lg:mb-1 text-[10px] lg:text-xs">STOP LOSS</div>
          <div className="font-mono text-sm lg:text-lg group-hover:underline">${signal.sl}</div>
        </button>
      </div>
      
      {signal.volatilityScore && (
        <div className="mt-2 lg:mt-3 pt-2 lg:pt-3 border-t border-gray-700 text-[10px] lg:text-xs text-gray-400">
          <div className="flex justify-between">
            <span>Volatility</span>
            <span className="text-gray-300">{signal.volatilityScore.toFixed(2)}%</span>
          </div>
        </div>
      )}
    </div>
  );
}
