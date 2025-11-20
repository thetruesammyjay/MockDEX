export const MARKETS = {
  TRUMP_2024: {
    id: 'trump_2024',
    name: 'TRUMP 2024',
    description: 'Trump to win 2024 Presidential Election',
    initialPrice: 0.65,
    minPrice: 0.01,
    maxPrice: 0.99,
  },
  // Add more markets as needed
};

export const LEVERAGE_OPTIONS = [1, 2, 3, 5, 10, 15, 20];

export const DEFAULT_SLIPPAGE = 0.01; // 1%

export const API_CONFIG = {
  AI_ENGINE_URL: process.env.NEXT_PUBLIC_AI_ENGINE_URL || 'http://localhost:8000',
  ORACLE_UPDATE_INTERVAL: 1000, // 1 second
};

export const WALLET_CONFIG = {
  NETWORK: process.env.NEXT_PUBLIC_SOLANA_NETWORK || 'devnet',
  RPC_ENDPOINT: process.env.NEXT_PUBLIC_SOLANA_RPC || 'https://api.devnet.solana.com',
};
