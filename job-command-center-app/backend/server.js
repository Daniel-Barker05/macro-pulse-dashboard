import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import path from 'path';
import { fileURLToPath } from 'url';
import * as fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Cache management
const cache = new Map();
const CACHE_DURATION = 60000; // 1 minute

function getCached(key) {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  cache.delete(key);
  return null;
}

function setCache(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

// Helper function for API calls with retry
async function fetchWithRetry(url, options = {}, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'User-Agent': 'MacroPulse/1.0',
          ...options.headers,
        },
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(r => setTimeout(r, 1000 * (i + 1)));
    }
  }
}

// Yahoo Finance API proxy
app.get('/api/yahoo/chart/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const { interval = '1d', range = '1mo' } = req.query;
    const cacheKey = `yahoo_${symbol}_${range}_${interval}`;
    
    const cached = getCached(cacheKey);
    if (cached) return res.json(cached);

    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=${interval}&range=${range}`;
    const data = await fetchWithRetry(url);
    
    setCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    console.error('Yahoo Finance error:', error.message);
    res.status(500).json({ error: 'Failed to fetch Yahoo Finance data' });
  }
});

app.post('/api/yahoo/quotes', async (req, res) => {
  try {
    const { symbols } = req.body;
    if (!symbols || !Array.isArray(symbols)) {
      return res.status(400).json({ error: 'symbols array required' });
    }

    // Deduplicate symbols
    const uniqueSymbols = [...new Set(symbols)];
    const cacheKey = `yahoo_quotes_${uniqueSymbols.join(',')}`;
    
    const cached = getCached(cacheKey);
    if (cached) return res.json(cached);

    const url = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${uniqueSymbols[0]}?modules=price`;
    
    // Fetch quotes in parallel
    const quotes = await Promise.all(
      uniqueSymbols.map(symbol =>
        fetchWithRetry(`https://query2.finance.yahoo.com/v10/finance/quoteSummary/${symbol}?modules=price,summaryDetail`)
          .then(data => ({ symbol, ...data }))
          .catch(err => ({ symbol, error: err.message }))
      )
    );

    setCache(cacheKey, quotes);
    res.json(quotes);
  } catch (error) {
    console.error('Yahoo quotes error:', error.message);
    res.status(500).json({ error: 'Failed to fetch quotes' });
  }
});

// Yahoo Finance trending symbols
app.get('/api/yahoo/trending', async (req, res) => {
  try {
    const cacheKey = 'yahoo_trending';
    const cached = getCached(cacheKey);
    if (cached) return res.json(cached);

    const url = 'https://query1.finance.yahoo.com/v1/finance/trending/US';
    const data = await fetchWithRetry(url);
    
    setCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    console.error('Yahoo trending error:', error.message);
    res.status(500).json({ error: 'Failed to fetch trending data' });
  }
});

// CoinGecko API proxy
app.get('/api/coingecko/coins/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { vs_currency = 'usd', days = 30 } = req.query;
    const cacheKey = `coingecko_${id}_${vs_currency}_${days}`;
    
    const cached = getCached(cacheKey);
    if (cached) return res.json(cached);

    const url = `https://api.coingecko.com/api/v3/coins/${id}?vs_currency=${vs_currency}&days=${days}&sparkline=true`;
    const data = await fetchWithRetry(url);
    
    setCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    console.error('CoinGecko error:', error.message);
    res.status(500).json({ error: 'Failed to fetch crypto data' });
  }
});

app.get('/api/coingecko/market', async (req, res) => {
  try {
    const { order = 'market_cap_desc', per_page = 250, sparkline = true } = req.query;
    const cacheKey = `coingecko_market_${order}_${per_page}`;
    
    const cached = getCached(cacheKey);
    if (cached) return res.json(cached);

    const url = `https://api.coingecko.com/api/v3/coins/markets?order=${order}&per_page=${per_page}&sparkline=${sparkline}&vs_currency=usd`;
    const data = await fetchWithRetry(url);
    
    setCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    console.error('CoinGecko market error:', error.message);
    res.status(500).json({ error: 'Failed to fetch market data' });
  }
});

// CNN Fear & Greed Index
app.get('/api/cnn/fear-greed', async (req, res) => {
  try {
    const cacheKey = 'cnn_fear_greed';
    const cached = getCached(cacheKey);
    if (cached) return res.json(cached);

    const url = 'https://production.dataviz.cnn.io/index/fearandgreed/graphdata';
    const data = await fetchWithRetry(url);
    
    setCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    console.error('CNN F&G error:', error.message);
    res.status(500).json({ error: 'Failed to fetch Fear & Greed data' });
  }
});

// Alternative.me Fear & Greed (Crypto)
app.get('/api/alternative/fear-greed', async (req, res) => {
  try {
    const cacheKey = 'alt_fear_greed';
    const cached = getCached(cacheKey);
    if (cached) return res.json(cached);

    const url = 'https://api.alternative.me/fng/?limit=30';
    const data = await fetchWithRetry(url);
    
    setCache(cacheKey, data);
    res.json(data);
  } catch (error) {
    console.error('Alternative F&G error:', error.message);
    res.status(500).json({ error: 'Failed to fetch crypto F&G data' });
  }
});

// Anthropic API proxy for AI Analysis
app.post('/api/anthropic/analyze', async (req, res) => {
  try {
    const { query, marketData } = req.body;
    
    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(400).json({ error: 'Anthropic API key not configured' });
    }

    const response = await fetchWithRetry('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: `You are a macro market analyst. Analyze the following market data and provide insights:\n\nMarket Data:\n${JSON.stringify(marketData, null, 2)}\n\nQuery: ${query}`,
          },
        ],
      }),
    });

    res.json(response);
  } catch (error) {
    console.error('Anthropic API error:', error.message);
    res.status(500).json({ error: 'Failed to analyze with AI' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Serve static files from frontend build in production
const frontendPath = path.join(__dirname, '../build');
app.use(express.static(frontendPath));

// SPA fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Macro Pulse backend running on port ${PORT}`);
});
