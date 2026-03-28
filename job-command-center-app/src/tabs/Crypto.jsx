import { useState, useEffect } from 'react'
import styles from './Crypto.module.css'
import { getMarketData, getCoinData } from '../utils/api'
import { formatPrice, formatPercent, getChangeIcon, getChangeColor } from '../utils/helpers'
import Sparkline from '../components/Sparkline'

export default function Crypto() {
  const [cryptoData, setCryptoData] = useState([])
  const [loading, setLoading] = useState(true)
  const [sortCol, setSortCol] = useState('market_cap_rank')
  const [sortDir, setSortDir] = useState('asc')

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const coins = await getMarketData(100)
      
      const processed = coins.slice(0, 50).map(coin => ({
        symbol: coin.symbol.toUpperCase(),
        name: coin.name,
        price: coin.current_price,
        change1h: coin.price_change_percentage_1h_in_currency,
        change24h: coin.price_change_percentage_24h_in_currency,
        change7d: coin.price_change_percentage_7d_in_currency,
        market_cap: coin.market_cap,
        market_cap_rank: coin.market_cap_rank,
        sparkline: coin.sparkline_in_7d?.price || [],
      }))

      setCryptoData(processed)
      setLoading(false)
    }

    fetchData()
  }, [])

  const handleSort = (column) => {
    if (sortCol === column) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortCol(column)
      setSortDir('asc')
    }
  }

  const sortedData = [...cryptoData].sort((a, b) => {
    const aVal = a[sortCol]
    const bVal = b[sortCol]
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sortDir === 'asc' ? aVal - bVal : bVal - aVal
    }
    
    return 0
  })

  return (
    <div className={styles.crypto}>
      <div className={styles.table}>
        <div className={styles.header}>
          <div className={styles.col1} onClick={() => handleSort('market_cap_rank')}>
            Rank {sortCol === 'market_cap_rank' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col2} onClick={() => handleSort('name')}>
            Coin {sortCol === 'name' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col3} onClick={() => handleSort('price')}>
            Price {sortCol === 'price' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col4} onClick={() => handleSort('change1h')}>
            1H {sortCol === 'change1h' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col5} onClick={() => handleSort('change24h')}>
            24H {sortCol === 'change24h' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col6} onClick={() => handleSort('change7d')}>
            7D {sortCol === 'change7d' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col7}>7D Chart</div>
        </div>

        {sortedData.map(coin => (
          <div key={coin.symbol} className={styles.row}>
            <div className={styles.col1}>{coin.market_cap_rank}</div>
            <div className={styles.col2}>
              <span className={styles.symbol}>{coin.symbol}</span>
              <span className={styles.name}>{coin.name}</span>
            </div>
            <div className={styles.col3} style={{ fontWeight: 600, color: '#60a5fa' }}>
              ${coin.price?.toFixed(2)}
            </div>
            <div className={styles.col4} style={{ color: getChangeColor(coin.change1h) }}>
              {formatPercent(coin.change1h)}
            </div>
            <div className={styles.col5} style={{ color: getChangeColor(coin.change24h) }}>
              {getChangeIcon(coin.change24h)} {formatPercent(coin.change24h)}
            </div>
            <div className={styles.col6} style={{ color: getChangeColor(coin.change7d) }}>
              {formatPercent(coin.change7d)}
            </div>
            <div className={styles.col7}>
              <Sparkline data={coin.sparkline} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
