# MockDEX - Solana Perpetual Trading Platform

AI-powered perpetual trading platform for prediction markets on Solana. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Real-time Market Data**: Live price feeds with oracle latency monitoring
- **AI Trading Signals**: Smart entry, take-profit, and stop-loss recommendations
- **Leverage Trading**: Up to 20x leverage on prediction market outcomes
- **Wallet Integration**: Mock Phantom wallet connection (ready for production integration)
- **Professional UI**: Jupiter-style trading interface with Solana branding
- **Responsive Charts**: Real-time price visualization using Recharts

## Project Structure

```
mockdex/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── globals.css        # Global styles
│   ├── components/             # React components
│   │   ├── TradingDashboard.tsx
│   │   ├── WalletButton.tsx
│   │   ├── Chart.tsx
│   │   ├── OrderForm.tsx
│   │   ├── AISignalWidget.tsx
│   │   └── Header.tsx
│   ├── hooks/                  # Custom React hooks
│   │   ├── useMarketData.ts
│   │   ├── useAISignal.ts
│   │   └── useWallet.ts
│   ├── lib/                    # Utilities and services
│   │   ├── solana.ts          # Solana integration (mock)
│   │   ├── api.ts             # API client for AI engine
│   │   └── utils.ts           # Helper functions
│   ├── types/                  # TypeScript type definitions
│   │   └── index.ts
│   └── constants/              # App constants
│       └── markets.ts
├── public/                     # Static assets
├── .env.local                  # Environment variables
└── package.json
```

## 🛠️ Installation

### Prerequisites

- Node.js 18+ and npm/yarn
- (Optional) Python 3.9+ for the AI engine backend

### Step 1: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 2: Configure Environment Variables

Copy the `.env.local` file and update if needed:

```env
NEXT_PUBLIC_AI_ENGINE_URL=http://localhost:8000
NEXT_PUBLIC_SOLANA_NETWORK=devnet
NEXT_PUBLIC_SOLANA_RPC=https://api.devnet.solana.com
```

### Step 3: Run Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.


## AI Engine Integration

The frontend is designed to work with the Python FastAPI backend (`ai_signal_engine.py`).

### Running the AI Engine

```bash
cd backend
pip install fastapi uvicorn pandas numpy
uvicorn ai_signal_engine:app --reload
```

The AI engine will be available at `http://localhost:8000`.

### API Endpoint

```
POST /analyze
Content-Type: application/json

{
  "symbol": "TRUMP_2024",
  "prices": [0.55, 0.56, 0.54, ...],
  "volumes": [1000000, 1200000, ...]
}
```

## Features Overview

### Market Data Hook
- Real-time price updates every 2 seconds
- Simulated oracle latency
- Volume tracking
- Price history generation

### AI Signal System
- Fetches analysis from Python backend
- Fallback to mock data if backend unavailable
- Displays confidence scores
- One-click TP/SL application

### Wallet Integration
- Mock wallet for demo purposes
- Ready for Phantom/Backpack integration
- Balance display
- Connection state management

## Design System

### Colors
- **Solana Purple**: `#9945FF`
- **Solana Green**: `#14F195`
- **Dark Background**: `#10141f`
- **Card Background**: `#1c2333`

### Typography
- System fonts with fallback to sans-serif
- Mono font for prices and addresses

## Customization

### Adding New Markets

Edit `src/constants/markets.ts`:

```typescript
export const MARKETS = {
  YOUR_MARKET: {
    id: 'your_market',
    name: 'Your Market Name',
    description: 'Market description',
    initialPrice: 0.50,
    minPrice: 0.01,
    maxPrice: 0.99,
  },
};
```

### Adjusting Leverage Options

Edit `src/constants/markets.ts`:

```typescript
export const LEVERAGE_OPTIONS = [1, 2, 3, 5, 10, 15, 20, 50];
```

##  Production Readiness

### To Make Production-Ready

1. **Replace Mock Solana Integration**:
   - Install `@solana/web3.js` and `@solana/wallet-adapter-react`
   - Implement real wallet connections
   - Add transaction signing

2. **Deploy AI Engine**:
   - Host FastAPI backend (Railway, Render, or AWS)
   - Update `NEXT_PUBLIC_AI_ENGINE_URL`

3. **Add Real Oracle**:
   - Integrate Switchboard or Pyth
   - Connect to Polymarket API
   - Implement price feed relayer

4. **Implement Smart Contracts**:
   - Deploy Anchor program to Solana
   - Add position management
   - Implement liquidation logic

5. **Add Authentication**:
   - User accounts
   - Position history
   - Trade tracking

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

### Chart Not Rendering
- Check browser console for errors
- Ensure Recharts is properly installed
- Verify data format matches expected structure

## 📄 License

MIT License - feel free to use this project for your hackathon or commercial application.

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a PR.

## 📞 Support

For questions or issues, please open a GitHub issue or contact the development team.

---

Built with ❤️ for the Solana ecosystem
