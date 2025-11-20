import React from 'react';
import { Wallet } from 'lucide-react';
import { WalletState } from '@/types';

interface WalletButtonProps {
  walletState: WalletState;
  isConnecting: boolean;
  onConnect: () => void;
  onDisconnect: () => void;
}

export default function WalletButton({ 
  walletState, 
  isConnecting, 
  onConnect,
  onDisconnect 
}: WalletButtonProps) {
  if (walletState.connected) {
    return (
      <div 
        className="bg-solana-border px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-lg flex items-center gap-1.5 lg:gap-2 text-xs lg:text-sm border border-gray-700 cursor-pointer hover:bg-gray-700 transition-colors"
        onClick={onDisconnect}
        title="Click to disconnect"
      >
        <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-solana-green animate-pulse"></div>
        <span className="font-mono text-solana-green">{walletState.balance.toFixed(2)} SOL</span>
      </div>
    );
  }

  return (
    <button 
      onClick={onConnect}
      disabled={isConnecting}
      className="bg-[#512da8] hover:bg-[#40208a] disabled:bg-gray-600 disabled:cursor-not-allowed text-white text-xs lg:text-sm font-bold py-1.5 lg:py-2 px-3 lg:px-4 rounded-lg flex items-center gap-1.5 lg:gap-2 transition-all"
    >
      <Wallet size={14} className="lg:w-4 lg:h-4" /> 
      {isConnecting ? 'Connecting...' : 'Connect'}
    </button>
  );
}