import React, { useState } from 'react';
import { Brain, ArrowRight } from 'lucide-react';
import { OrderSide, AISignal } from '@/types';

interface OrderFormProps {
  currentPrice: number;
  aiSignal: AISignal | null;
  aiLoading: boolean;
  onFetchAISignal: () => void;
  onSubmitOrder: (orderData: any) => void;
}

export default function OrderForm({ 
  currentPrice, 
  aiSignal, 
  aiLoading,
  onFetchAISignal,
  onSubmitOrder 
}: OrderFormProps) {
  const [side, setSide] = useState<OrderSide>('Long');
  const [entryPrice, setEntryPrice] = useState(currentPrice);
  const [collateralSize, setCollateralSize] = useState('');
  const [leverage, setLeverage] = useState(5);
  const [takeProfit, setTakeProfit] = useState<string>('');
  const [stopLoss, setStopLoss] = useState<string>('');

  // Update entry price when current price changes
  React.useEffect(() => {
    setEntryPrice(currentPrice);
  }, [currentPrice]);

  const handleApplyTP = (price: number) => {
    setTakeProfit(price.toFixed(3));
  };

  const handleApplySL = (price: number) => {
    setStopLoss(price.toFixed(3));
  };

  const handleSubmit = () => {
    const orderData = {
      side,
      entryPrice,
      collateralSize: parseFloat(collateralSize) || 0,
      leverage,
      takeProfit: takeProfit ? parseFloat(takeProfit) : undefined,
      stopLoss: stopLoss ? parseFloat(stopLoss) : undefined,
    };
    
    onSubmitOrder(orderData);
  };

  const buyingPower = collateralSize ? parseFloat(collateralSize) * leverage : 0;

  return (
    <div className="p-3 lg:p-4 flex-1 overflow-y-auto">
      {/* AI Scanner Button */}
      <div className="mb-3 lg:mb-4">
        <button 
          onClick={onFetchAISignal}
          disabled={aiLoading}
          className="w-full bg-gradient-to-r from-solana-purple to-solana-green text-black font-bold py-3 lg:py-3.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base"
        >
          {aiLoading ? (
            <span className="animate-pulse">Scanning Chain...</span>
          ) : (
            <>
              <Brain size={18} /> AI Market Scan
            </>
          )}
        </button>
      </div>

      {/* Long/Short Toggle */}
      <div className="flex bg-solana-dark p-1 rounded-xl mb-4 lg:mb-6 border border-gray-800">
        <button 
          onClick={() => setSide('Long')}
          className={`flex-1 py-2.5 lg:py-2 rounded-lg font-bold text-sm transition-all ${
            side === 'Long' 
              ? 'bg-solana-green text-black shadow-lg' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Long
        </button>
        <button 
          onClick={() => setSide('Short')}
          className={`flex-1 py-2.5 lg:py-2 rounded-lg font-bold text-sm transition-all ${
            side === 'Short' 
              ? 'bg-[#FF4B4B] text-white shadow-lg' 
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Short
        </button>
      </div>

      {/* Inputs */}
      <div className="space-y-3 lg:space-y-4">
        <div className="bg-solana-dark rounded-xl p-3 border border-gray-800 hover:border-gray-600 transition-colors">
          <label className="text-[10px] text-gray-400 uppercase font-bold mb-1 block">
            Entry Price
          </label>
          <div className="flex items-center justify-between">
            <input 
              type="number" 
              value={entryPrice} 
              onChange={(e) => setEntryPrice(parseFloat(e.target.value))}
              step="0.01"
              className="bg-transparent w-full text-white text-lg lg:text-xl font-mono outline-none" 
            />
            <span className="text-gray-500 text-sm font-bold">USDC</span>
          </div>
        </div>

        <div className="bg-solana-dark rounded-xl p-3 border border-gray-800 hover:border-gray-600 transition-colors">
          <label className="text-[10px] text-gray-400 uppercase font-bold mb-1 block">
            Collateral Size
          </label>
          <div className="flex items-center justify-between">
            <input 
              type="number" 
              value={collateralSize}
              onChange={(e) => setCollateralSize(e.target.value)}
              placeholder="100.00" 
              step="10"
              className="bg-transparent w-full text-white text-lg lg:text-xl font-mono outline-none" 
            />
            <span className="text-gray-500 text-sm font-bold">USDC</span>
          </div>
        </div>

        {/* Leverage Slider */}
        <div className="py-3 lg:py-4">
          <div className="flex justify-between text-xs text-gray-400 mb-2">
            <span>Leverage</span>
            <span className="text-solana-green font-bold">{leverage}x</span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="20" 
            value={leverage} 
            onChange={(e) => setLeverage(parseInt(e.target.value))}
            className="w-full h-2 lg:h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-solana-purple" 
          />
          <div className="flex justify-between text-[10px] text-gray-600 mt-1">
            <span>1x</span>
            <span>5x</span>
            <span>10x</span>
            <span>20x</span>
          </div>
        </div>

        {/* TP/SL Inputs */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-solana-dark rounded-xl p-2.5 lg:p-3 border border-gray-800 hover:border-gray-600 transition-colors">
            <label className="text-[9px] lg:text-[10px] text-gray-400 uppercase font-bold mb-1 block">
              Take Profit
            </label>
            <input 
              type="number" 
              value={takeProfit}
              onChange={(e) => setTakeProfit(e.target.value)}
              placeholder="Optional" 
              step="0.001"
              className="bg-transparent w-full text-white text-xs lg:text-sm font-mono outline-none" 
            />
          </div>
          <div className="bg-solana-dark rounded-xl p-2.5 lg:p-3 border border-gray-800 hover:border-gray-600 transition-colors">
            <label className="text-[9px] lg:text-[10px] text-gray-400 uppercase font-bold mb-1 block">
              Stop Loss
            </label>
            <input 
              type="number" 
              value={stopLoss}
              onChange={(e) => setStopLoss(e.target.value)}
              placeholder="Optional" 
              step="0.001"
              className="bg-transparent w-full text-white text-xs lg:text-sm font-mono outline-none" 
            />
          </div>
        </div>

        {/* AI Suggestion Pills */}
        {aiSignal && (
          <div className="flex gap-2 animate-in fade-in slide-in-from-bottom-2">
            <button
              type="button"
              className="flex-1 bg-solana-green/5 border border-solana-green/30 p-2 rounded-lg cursor-pointer hover:bg-solana-green/10 group active:scale-95 transition-transform"
              onClick={() => handleApplyTP(aiSignal.tp)}
            >
              <div className="text-[9px] lg:text-[10px] text-solana-green opacity-70 mb-1">Apply AI TP</div>
              <div className="text-xs lg:text-sm text-solana-green font-mono font-bold group-hover:underline">
                ${aiSignal.tp}
              </div>
            </button>
            <button
              type="button"
              className="flex-1 bg-[#FF4B4B]/5 border border-[#FF4B4B]/30 p-2 rounded-lg cursor-pointer hover:bg-[#FF4B4B]/10 group active:scale-95 transition-transform"
              onClick={() => handleApplySL(aiSignal.sl)}
            >
              <div className="text-[9px] lg:text-[10px] text-[#FF4B4B] opacity-70 mb-1">Apply AI SL</div>
              <div className="text-xs lg:text-sm text-[#FF4B4B] font-mono font-bold group-hover:underline">
                ${aiSignal.sl}
              </div>
            </button>
          </div>
        )}

        <button 
          onClick={handleSubmit}
          disabled={!collateralSize || parseFloat(collateralSize) <= 0}
          className={`w-full py-3.5 lg:py-4 rounded-xl font-bold text-white shadow-lg mt-2 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm lg:text-base ${
            side === 'Long' 
              ? 'bg-solana-green text-black hover:bg-[#0ee088]' 
              : 'bg-[#FF4B4B] hover:bg-[#e03e3e]'
          }`}
        >
          {side === 'Long' ? 'Confirm Long' : 'Confirm Short'} <ArrowRight size={16} />
        </button>

        <div className="flex justify-between text-xs text-gray-500 pt-2 border-t border-gray-800 mt-3 lg:mt-4">
          <span>Buying Power</span>
          <span className="text-gray-300 font-mono">
            {buyingPower.toFixed(2)} USDC
          </span>
        </div>
      </div>
    </div>
  );
}