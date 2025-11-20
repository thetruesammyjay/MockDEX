import { useState, useCallback, useEffect } from 'react';
import { WalletState } from '@/types';
import { solanaService } from '@/lib/solana';

export function useWallet() {
  const [walletState, setWalletState] = useState<WalletState>({
    connected: false,
    publicKey: null,
    balance: 0,
  });
  const [isConnecting, setIsConnecting] = useState(false);

  // Check if wallet is already connected on mount
  useEffect(() => {
    const wallet = solanaService.getWallet();
    if (wallet && wallet.connected) {
      setWalletState({
        connected: true,
        publicKey: wallet.publicKey,
        balance: wallet.balance,
      });
    }
  }, []);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    try {
      const wallet = await solanaService.connect();
      setWalletState({
        connected: true,
        publicKey: wallet.publicKey,
        balance: wallet.balance,
      });
    } catch (error) {
      console.error('Failed to connect wallet:', error);
      throw error;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(async () => {
    try {
      await solanaService.disconnect();
      setWalletState({
        connected: false,
        publicKey: null,
        balance: 0,
      });
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
      throw error;
    }
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!walletState.connected) return;
    
    try {
      const balance = await solanaService.getBalance();
      setWalletState(prev => ({ ...prev, balance }));
    } catch (error) {
      console.error('Failed to refresh balance:', error);
    }
  }, [walletState.connected]);

  return {
    walletState,
    isConnecting,
    connect,
    disconnect,
    refreshBalance,
  };
}
