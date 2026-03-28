// Utility functions for common operations

export const formatNumber = (num, decimals = 2) => {
  if (!num && num !== 0) return 'N/A'
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

export const formatPercent = (num, decimals = 2) => {
  if (num === null || num === undefined) return 'N/A'
  return `${formatNumber(num, decimals)}%`
}

export const formatPrice = (num) => {
  if (num === null || num === undefined) return 'N/A'
  return `$${formatNumber(num, 2)}`
}

export const formatCompact = (num) => {
  if (!num && num !== 0) return 'N/A'
  if (Math.abs(num) >= 1e9) {
    return `$${(num / 1e9).toFixed(1)}B`
  }
  if (Math.abs(num) >= 1e6) {
    return `$${(num / 1e6).toFixed(1)}M`
  }
  if (Math.abs(num) >= 1e3) {
    return `$${(num / 1e3).toFixed(1)}K`
  }
  return formatPrice(num)
}

export const getChangeColor = (change) => {
  if (change === null || change === undefined) return '#6b7280'
  if (change > 0) return '#10b981'
  if (change < 0) return '#ef4444'
  return '#6b7280'
}

export const getChangeIcon = (change) => {
  if (change > 0) return '📈'
  if (change < 0) return '📉'
  return '➡️'
}

export const getGaugeColor = (value) => {
  // 0-20: Fear (red)
  // 20-40: Extreme Fear (orange-red)
  // 40-60: Neutral (yellow)
  // 60-80: Greed (green-blue)
  // 80-100: Extreme Greed (green)
  if (value <= 20) return '#ef4444'
  if (value <= 40) return '#f97316'
  if (value <= 60) return '#eab308'
  if (value <= 80) return '#06b6d4'
  return '#10b981'
}

export const getSectorColor = (value) => {
  // Map color based on performance
  if (value > 2) return '#10b981'
  if (value > 0) return '#6ee7b7'
  if (value > -2) return '#f87171'
  return '#ef4444'
}

export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

export const parseChartData = (data) => {
  if (!data?.chart?.result?.[0]) return null
  
  const result = data.chart.result[0]
  const timestamps = result.timestamp || []
  const quotes = result.indicators?.quote?.[0] || {}
  
  return {
    timestamps,
    open: quotes.open || [],
    high: quotes.high || [],
    low: quotes.low || [],
    close: quotes.close || [],
    volume: quotes.volume || [],
    adjclose: result.indicators?.adjclose?.[0]?.adjclose || [],
  }
}

export const calculateMetrics = (prices) => {
  const validPrices = prices.filter(p => p !== null && p !== undefined)
  if (validPrices.length === 0) return {}

  const current = validPrices[validPrices.length - 1]
  const previous = validPrices[0]
  const change = current - previous
  const changePercent = (change / previous) * 100

  const high = Math.max(...validPrices)
  const low = Math.min(...validPrices)
  const avg = validPrices.reduce((a, b) => a + b, 0) / validPrices.length

  return {
    current,
    change,
    changePercent,
    high,
    low,
    avg,
  }
}

export const generateSparkline = (data, width = 100, height = 30) => {
  if (!data || data.length < 2) return ''
  
  const validData = data.filter(d => d !== null && d !== undefined)
  if (validData.length < 2) return ''

  const min = Math.min(...validData)
  const max = Math.max(...validData)
  const range = max - min || 1

  const points = validData.map((value, i) => {
    const x = (i / (validData.length - 1)) * width
    const y = height - ((value - min) / range) * height
    return `${x},${y}`
  }).join(' ')

  const isPositive = validData[validData.length - 1] >= validData[0]
  const color = isPositive ? '#10b981' : '#ef4444'

  return `<svg viewBox="0 0 ${width} ${height}" width="100%" height="100%">
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="1.5" />
  </svg>`
}

export const sortTable = (data, column, direction = 'asc') => {
  const sorted = [...data]
  sorted.sort((a, b) => {
    const aVal = a[column]
    const bVal = b[column]
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return direction === 'asc' ? aVal - bVal : bVal - aVal
    }
    
    const aStr = String(aVal).toLowerCase()
    const bStr = String(bVal).toLowerCase()
    return direction === 'asc' ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr)
  })
  return sorted
}

export const loadWatchlist = () => {
  const stored = localStorage.getItem('watchlist')
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return getDefaultWatchlist()
    }
  }
  return getDefaultWatchlist()
}

export const saveWatchlist = (list) => {
  localStorage.setItem('watchlist', JSON.stringify(list))
}

export const getDefaultWatchlist = () => {
  return ['LLY', 'MSFT', 'TSM', 'MA', 'CCJ', 'MELI', 'BRK-B', 'ARES', 'JPM', 'IBIT']
}

export const removeAccents = (str) => {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}
