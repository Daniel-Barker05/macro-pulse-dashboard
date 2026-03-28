// API service for all data fetching

const API_BASE = process.env.NODE_ENV === 'production' ? 'https://macro-pulse-backend.onrender.com' : 'http://localhost:5001'

// Yahoo Finance
export const getYahooChart = async (symbol, range = '1mo', interval = '1d') => {
  try {
    const res = await fetch(`${API_BASE}/api/yahoo/chart/${symbol}?range=${range}&interval=${interval}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error(`Error fetching ${symbol}:`, error)
    return null
  }
}

export const getYahooQuotes = async (symbols) => {
  try {
    const res = await fetch(`${API_BASE}/api/yahoo/quotes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symbols })
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error('Error fetching quotes:', error)
    return []
  }
}

export const getTrending = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/yahoo/trending`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error('Error fetching trending:', error)
    return null
  }
}

// CoinGecko
export const getCoinData = async (id, vs_currency = 'usd', days = 30) => {
  try {
    const res = await fetch(`${API_BASE}/api/coingecko/coins/${id}?vs_currency=${vs_currency}&days=${days}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error(`Error fetching crypto ${id}:`, error)
    return null
  }
}

export const getMarketData = async (per_page = 250) => {
  try {
    const res = await fetch(`${API_BASE}/api/coingecko/market?per_page=${per_page}&order=market_cap_desc`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error('Error fetching market data:', error)
    return []
  }
}

// CNN Fear & Greed
export const getCNNFearGreed = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/cnn/fear-greed`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error('Error fetching CNN F&G:', error)
    return null
  }
}

// Alternative Fear & Greed (Crypto)
export const getCryptoFearGreed = async () => {
  try {
    const res = await fetch(`${API_BASE}/api/alternative/fear-greed`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error('Error fetching crypto F&G:', error)
    return null
  }
}

// AI Analysis
export const analyzeMarkets = async (query, marketData) => {
  try {
    const res = await fetch(`${API_BASE}/api/anthropic/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, marketData })
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } catch (error) {
    console.error('Error analyzing markets:', error)
    return null
  }
}

// Batch fetch with deduplication
export const batchFetchYahoo = async (symbols) => {
  // Deduplicate symbols
  const unique = [...new Set(symbols)]
  
  // Fetch in parallel
  const results = await Promise.allSettled(
    unique.map(symbol => getYahooChart(symbol))
  )

  const data = {}
  results.forEach((result, idx) => {
    if (result.status === 'fulfilled' && result.value) {
      data[unique[idx]] = result.value
    }
  })

  return data
}
