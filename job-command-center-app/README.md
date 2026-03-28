# 📡 Macro Pulse - Real-time Macro Market Dashboard

A comprehensive full-stack macro market dashboard built with Node.js/Express backend and React/Vite frontend. Real-time market data from Yahoo Finance, CoinGecko, CNN, and Alternative.me with AI-powered analysis.

## ✨ Features

### Dashboard Tabs
- **Overview**: Fear & Greed indices, major market indices, sector heatmap, watchlist
- **Watchlist**: Custom persistent watchlist with localStorage  
- **Sectors**: XLK, XLV, XLE, XLRE, XLI, XLY, XLP, XLU, XLF with sortable table and sparklines
- **Rates**: US Treasury yields, term spreads, and yield curve visualization
- **Credit**: Bond ETFs (LQD HYG EMB TLT SHY TIPS) + VIX index
- **Commodities**: Oil, Gold, Silver, Copper, Natural Gas, Wheat
- **Crypto**: CoinGecko markets with 7-day sparklines
- **Global**: International markets (EWG EWU EWJ FXI EWZ INDA EWY EWA DXY)
- **Sentiment**: CNN Fear & Greed + Crypto F&G with history charts
- **Econ Calendar**: Economic indicators and releases
- **AI Analysis**: Claude 3.5 Sonnet powered market analysis

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
cd backend && npm install && cd ..
```

2. **Configure backend:**
```bash
# Edit backend/.env and add your Anthropic API key
ANTHROPIC_API_KEY=sk-ant-...
```

3. **Start development servers:**
```bash
npm run dev
```

This runs backend on http://localhost:5000 and frontend on http://localhost:3000

### Individual Commands
```bash
npm run dev:frontend    # Frontend only
npm run dev:backend     # Backend only
npm run build           # Production build
npm run preview         # Preview build
```

## 📊 Architecture

**Backend**: Express.js server on port 5000
- Proxies Yahoo Finance, CoinGecko, CNN, Alternative.me APIs to avoid CORS
- 1-minute caching
- Batch data fetching with symbol deduplication

**Frontend**: React + Vite on port 3000
- Dark theme with JetBrains Mono for data
- Responsive design
- Module CSS for component isolation
- Custom chart components (FearGreedGauge, Sparkline, SectorHeatmap)

## 🎨 Design
- Dark theme: #0a0e27 background, #60a5fa primary blue
- Typography: Instrument Sans (body), JetBrains Mono (data)
- Responsive mobile/tablet/desktop

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
