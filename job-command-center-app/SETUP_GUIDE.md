# 🚀 Macro Pulse Setup & Development Guide

## Project Overview

**Macro Pulse** is a full-stack real-time macro market dashboard with:
- React + Vite frontend (port 3000)
- Express.js backend (port 5000)  
- Dark theme UI with professional styling
- 11 feature-rich tabs with market data
- AI-powered analysis with Claude 3.5 Sonnet

## Directory Structure

```
macro-pulse-dashboard/
├── backend/                      # Express.js server
│   ├── server.js               # Main backend server
│   ├── package.json            # Backend dependencies
│   ├── .env                    # Environment variables
│   └── .env.example            # Example env template
├── src/                        # React frontend source
│   ├── App.jsx                 # Main dashboard component
│   ├── main.jsx                # Vite entry point
│   ├── index.css               # Global styles
│   ├── tabs/                   # Tab components (11 tabs)
│   │   ├── Overview.jsx
│   │   ├── Watchlist.jsx
│   │   ├── Sectors.jsx
│   │   ├── Rates.jsx
│   │   ├── Credit.jsx
│   │   ├── Commodities.jsx
│   │   ├── Crypto.jsx
│   │   ├── Global.jsx
│   │   ├── Sentiment.jsx
│   │   ├── EconCalendar.jsx
│   │   └── AIAnalysis.jsx
│   ├── components/             # Reusable components
│   │   ├── FearGreedGauge.jsx
│   │   ├── MarketCard.jsx
│   │   ├── Sparkline.jsx
│   │   ├── SectorHeatmap.jsx
│   │   └── WatchlistItemForm.jsx
│   └── utils/                  # Utilities
│       ├── api.js              # Backend API calls
│       └── helpers.js          # Helper functions
├── index.html                  # Vite entry HTML
├── vite.config.js              # Vite configuration
├── package.json                # Root package.json
├── start.sh                    # Launch script
└── README.md                   # Project README
```

## Quick Start (5 minutes)

### 1. Prerequisites
- Node.js 18+ (Check: `node --version`)
- npm or yarn package manager

### 2. Installation
```bash
# Install all dependencies
npm install && cd backend && npm install && cd ..
```

### 3. Configuration
```bash
# Copy the example env file
cp backend/.env.example backend/.env

# Edit backend/.env and add your Anthropic API key
# Get one from https://console.anthropic.com/
ANTHROPIC_API_KEY=sk-ant-...
```

### 4. Start Development Servers
```bash
# Option 1: Using the launch script (macOS/Linux)
./start.sh

# Option 2: Manual commands
npm run dev:backend    # Terminal 1
npm run dev:frontend   # Terminal 2

# Option 3: Using concurrently
npm run dev            # Both servers in one terminal
```

### 5. Access the Dashboard
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## Available NPM Scripts

```bash
# Development
npm run dev              # Start both backend and frontend
npm run dev:frontend     # Start Vite dev server (port 3000)
npm run dev:backend      # Start Express backend (port 5000)

# Production
npm run build            # Build frontend for production
npm run build:backend    # Ensure backend deps installed
npm run preview          # Preview production build locally

# Individual scripts
npm run build:frontend   # Build React app with Vite
```

## Features by Tab

### 📊 Overview
- CNN Fear & Greed sentiment gauge
- Crypto Fear & Greed gauge
- Major indices cards (S&P 500, Nasdaq, Gold, Oil, USD Index)
- Sector performance heatmap
- Watchlist snapshot with 10 default stocks

### ⭐ Watchlist
- Add/remove any stock, ETF, or commodity
- Real-time prices and % changes
- Sparkline charts
- Persistent storage via localStorage
- Default: LLY MSFT TSM MA CCJ MELI BRK-B ARES JPM IBIT

### 🏭 Sectors
- 9 sector ETFs (Technology, Healthcare, Energy, etc.)
- Sortable by:  1M return, 5D return, daily change
- 52-week highs/lows
- Sparkline trend charts

### 📈 Rates
- US Treasury rates (1-3Y, 7-10Y, 20+Y)
- Term spread analysis (5bps)
- Yield curve SVG visualization
- Real-time rate changes

### 💳 Credit
- Bond ETFs: LQD, HYG, EMB, TLT, SHY, TIPS
- VIX volatility index
- 1-month returns
- Daily price changes

### ⛽ Commodities
- 6 key commodities: Oil, Gold, Silver, Copper, Natural Gas, Wheat
- 1-month and daily changes
- 52-week range
- Sparkline trends

### ₿ Crypto
- Top 50 cryptocurrencies from CoinGecko
- Sortable table (rank, price, changes)
- 1h, 24h, 7d change %
- 7-day sparkline charts

### 🌍 Global
- International equity ETFs (Germany, UK, Japan, China, Brazil, India, Korea, Australia)
- USD Index
- 1-month and daily changes
- 52-week ranges

### 😨 Sentiment
- CNN Fear & Greed current + 7-day history
- Crypto F&G current + 30-day history
- Bar chart visualization
- Sentiment interpretation guide (0-100 scale)

### 📅 Econ Calendar
- Upcoming economic indicators
- Expected vs previous values
- Impact levels (high/medium/low)
- Filter by importance

### 🤖 AI Analysis
- Ask Claude AI questions about markets
- Powered by Claude 3.5 Sonnet
- Example queries provided
- Real-time analysis

## API Endpoints

### Backend Routes
```
GET  /api/health                    # Server status check

GET  /api/yahoo/chart/:symbol       # Stock price data
POST /api/yahoo/quotes              # Multiple quotes
GET  /api/yahoo/trending            # Trending symbols

GET  /api/coingecko/coins/:id       # Crypto data
GET  /api/coingecko/market          # Market overview

GET  /api/cnn/fear-greed           # Market sentiment
GET  /api/alternative/fear-greed   # Crypto sentiment

POST /api/anthropic/analyze         # AI analysis
```

## Data Sources

| Data Set | Source | Update Frequency | Rate Limit |
|----------|--------|------------------|------------|
| Stocks, Commodities | Yahoo Finance | Real-time | ✅ No auth needed |
| Crypto | CoinGecko | 10-60 seconds | ✅ Free tier |
| Market Sentiment | CNN | Hourly | ✅ No auth needed |
| Crypto Sentiment | Alternative.me | Daily | ✅ No auth needed |
| AI Analysis | Anthropic | Real-time | 🔑 API key required |

## Configuration

### Watchlist Defaults
Edit `src/utils/helpers.js`:
```javascript
export const getDefaultWatchlist = () => {
  return ['LLY', 'MSFT', 'TSM', 'MA', 'CCJ', 'MELI', 'BRK-B', 'ARES', 'JPM', 'IBIT']
}
```

### Cache Duration
Edit `backend/server.js`:
```javascript
const CACHE_DURATION = 60000 // milliseconds (1 minute)
```

### Market Symbols
Customize in each tab component:
```javascript
const MAJOR_INDICES = ['%5EGSPC', '%5ENDX', '%5EDJI', 'CL=F', 'GC=F', 'DXY=F']
```

## Styling & Design

### Color Scheme
```css
--dark-bg: #0a0e27
--surface: #1f2937
--primary: #60a5fa (light blue)
--success: #10b981 (green)
--danger: #ef4444 (red)
--neutral: #9ca3af (gray)
```

### Typography
- **Headers**: Instrument Sans (600-700 weight)
- **Body**: Instrument Sans (400-500 weight)
- **Data**: JetBrains Mono (500-700 weight)

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

## Troubleshooting

### "Cannot find module" errors
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
cd backend && npm install && cd ..
```

### Backend not connecting
- Check backend is running on port 5000
- Verify `npm run dev:backend` shows "Macro Pulse backend running"
- Check firewall isn't blocking port 5000

### No data appearing
- Open browser DevTools (F12)
- Check Console for errors
- Verify backend API: http://localhost:5000/api/health
- Check internet connection for external APIs

### AI Analysis returning errors
- Verify `ANTHROPIC_API_KEY` in backend/.env
- Check API key is valid and has credits
- Monitor backend logs for error details
- Test with simple query first

### Watchlist not persisting
- Check browser allows localStorage
- Open DevTools → Application → Local Storage
- Should see "watchlist" entry

## Production Deployment

### Build for Production
```bash
# Build the frontend
npm run build

# Output goes to: ./build/
```

### Deploy Backend
```bash
# Install production dependencies
cd backend && npm install --production

# Set environment
export NODE_ENV=production
export PORT=5000
export ANTHROPIC_API_KEY=sk-ant-...

# Start server
node server.js
```

Backend will serve the built frontend at `/` automatically.

### Deployment Platforms

**Heroku:**
```bash
heroku create macro-pulse
git push heroku main
heroku config:set ANTHROPIC_API_KEY=sk-ant-...
```

**Vercel (Frontend only):**
```bash
vercel --prod
```

**Railway/Fly.io (Full Stack):**
Follow platform-specific deployment guides.

## Performance Tips

1. **Reduce API calls**: Increase CACHE_DURATION for less frequent updates
2. **Optimize bundle**: Run `npm run build` and check size in `build/` folder
3. **Use CDN**: Serve from CDN for production
4. **Monitor**: Add APM (Application Performance Monitoring) tools

## Development Workflow

### Adding a New Tab
1. Create `src/tabs/NewTab.jsx`
2. Create `src/tabs/NewTab.module.css`
3. Import in `App.jsx`
4. Add to TABS array in `App.jsx`
5. Implement data fetching with utils/api.js

### Adding a New Component
1. Create in `src/components/NewComponent.jsx`
2. Create `src/components/NewComponent.module.css`
3. Export from component file
4. Import where needed

### Adding New Data Source
1. Add API endpoint in `backend/server.js`
2. Add proxy fetch logic with caching
3. Export wrapper function in `src/utils/api.js`
4. Use in tabs/components

## Security Considerations

1. **API Keys**: Never commit .env files with real keys
2. **CORS**: Backend proxies prevent CORS issues
3. **Rate Limiting**: Implement in production
4. **Input Validation**: Backend validates all inputs
5. **SSL/TLS**: Always use HTTPS in production

## Future Enhancements

- [ ] Real-time WebSocket updates
- [ ] User authentication & personalization
- [ ] Alert system for price movements
- [ ] Portfolio tracking
- [ ] Export to PDF/Excel
- [ ] Dark/Light mode toggle
- [ ] Settings persistence
- [ ] Mobile app with React Native

## License

MIT - Open source and free to use for personal and commercial projects

## Support & Contributing

- 📧 For issues: Check GitHub issues
- 🐛 Bug reports: Include browser console errors
- ✅ Feature requests: Welcome!
- 📝 Contributions: Pull requests accepted

## Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Express.js Docs](https://expressjs.com)
- [Yahoo Finance API](https://finance.yahoo.com)
- [CoinGecko API](https://www.coingecko.com/api)
- [Anthropic Claude API](https://anthropic.com/api)

---

**Happy Trading! 📈🚀**
