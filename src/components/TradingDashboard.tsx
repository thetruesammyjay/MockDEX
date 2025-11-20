import React, { useState } from 'react';
import Header from './Header';
import Chart from './Chart';
import OrderForm from './OrderForm';
import AISignalWidget from './AISignalWidget';
import WalletButton from './WalletButton';
import { useMarketData } from '@/hooks/useMarketData';
import { useAISignal } from '@/hooks/useAISignal';
import { useWallet } from '@/hooks/useWallet';
import { MARKETS } from '@/constants/markets';
import { Menu, X } from 'lucide-react';

export default function TradingDashboard() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  
  const { marketData, chartData, isLoading: marketLoading } = useMarketData(
    MARKETS.TRUMP_2024.id,
    MARKETS.TRUMP_2024.initialPrice
  );

  const { signal, isLoading: aiLoading, fetchSignal } = useAISignal();
  
  const { 
    walletState, 
    isConnecting, 
    connect, 
    disconnect 
  } = useWallet();

  const handleFetchAISignal = async () => {
    await fetchSignal(marketData.symbol, chartData);
  };

  const handleApplyTP = (price: number) => {
    console.log('Applying TP:', price);
    // In production, this would update the order form
  };

  const handleApplySL = (price: number) => {
    console.log('Applying SL:', price);
    // In production, this would update the order form
  };

  const handleSubmitOrder = (orderData: any) => {
    console.log('Submitting order:', orderData);
    
    // Show confirmation
    alert(`Order Submitted!\n\nSide: ${orderData.side}\nEntry: $${orderData.entryPrice}\nSize: ${orderData.collateralSize} USDC\nLeverage: ${orderData.leverage}x${orderData.takeProfit ? `\nTP: $${orderData.takeProfit}` : ''}${orderData.stopLoss ? `\nSL: $${orderData.stopLoss}` : ''}`);
    
    // Close mobile menu after order submission
    setShowMobileMenu(false);
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-solana-dark text-gray-100 font-sans overflow-hidden">
      
      {/* LEFT: Chart Area */}
      <div className="flex-1 flex flex-col border-r border-gray-800 min-h-0">
        {/* Header */}
        <Header marketData={marketData} />
        
        {/* Mobile Menu Button */}
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="lg:hidden fixed bottom-4 right-4 z-50 bg-gradient-to-r from-solana-purple to-solana-green text-black p-4 rounded-full shadow-2xl hover:opacity-90 transition-opacity"
        >
          {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
        
        {/* Chart Container */}
        <div className="flex-1 bg-solana-dark relative min-h-[300px] lg:min-h-0">
          <Chart data={chartData} isLoading={marketLoading} />
          
          {/* AI Insight Widget - Hidden on mobile when menu is open */}
          {signal && !showMobileMenu && (
            <AISignalWidget 
              signal={signal}
              onApplyTP={handleApplyTP}
              onApplySL={handleApplySL}
            />
          )}
        </div>
      </div>

      {/* RIGHT: Order Form - Responsive */}
      <div className={`
        fixed lg:relative inset-0 lg:inset-auto
        lg:w-[340px] xl:w-[380px]
        bg-solana-card flex flex-col border-l border-gray-800
        transform transition-transform duration-300 ease-in-out
        z-40 lg:z-auto
        ${showMobileMenu ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
      `}>
        
        {/* Mobile Close Button */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-800">
          <h2 className="text-lg font-bold">Place Order</h2>
          <button 
            onClick={() => setShowMobileMenu(false)}
            className="text-gray-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>
        
        {/* Wallet Header */}
        <div className="p-4 border-b border-gray-800 flex justify-end">
          <WalletButton 
            walletState={walletState}
            isConnecting={isConnecting}
            onConnect={connect}
            onDisconnect={disconnect}
          />
        </div>

        {/* Order Entry Form */}
        <OrderForm 
          currentPrice={marketData.currentPrice}
          aiSignal={signal}
          aiLoading={aiLoading}
          onFetchAISignal={handleFetchAISignal}
          onSubmitOrder={handleSubmitOrder}
        />
      </div>
      
      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
          onClick={() => setShowMobileMenu(false)}
        />
      )}
    </div>
  );
}
