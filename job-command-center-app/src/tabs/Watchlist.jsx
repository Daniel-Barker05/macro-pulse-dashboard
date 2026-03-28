import { useState, useEffect } from 'react'
import styles from './Watchlist.module.css'
import { loadWatchlist, saveWatchlist, getDefaultWatchlist, parseChartData, calculateMetrics, formatPrice, formatPercent, getChangeIcon, getChangeColor } from '../utils/helpers'
import { batchFetchYahoo } from '../utils/api'
import WatchlistItemForm from '../components/WatchlistItemForm'
import Sparkline from '../components/Sparkline'

export default function Watchlist() {
  const [watchlist, setWatchlist] = useState([])
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [input, setInput] = useState('')

  useEffect(() => {
    const list = loadWatchlist()
    setWatchlist(list)
    fetchData(list)
  }, [])

  const fetchData = async (list) => {
    setLoading(true)
    const Charts = await batchFetchYahoo(list)
    
    const processed = {}
    list.forEach(symbol => {
      if (Charts[symbol]) {
        const chart = parseChartData(Charts[symbol])
        if (chart?.close) {
          processed[symbol] = {
            metrics: calculateMetrics(chart.close),
            sparkline: chart.close,
          }
        }
      }
    })
    setData(processed)
    setLoading(false)
  }

  const addToWatchlist = (symbol) => {
    const upper = symbol.toUpperCase()
    if (!watchlist.includes(upper) && upper.length > 0) {
      const newList = [...watchlist, upper]
      setWatchlist(newList)
      saveWatchlist(newList)
      setInput('')
      fetchData(newList)
    }
  }

  const removeFromWatchlist = (symbol) => {
    const newList = watchlist.filter(s => s !== symbol)
    setWatchlist(newList)
    saveWatchlist(newList)
    setData(prev => {
      const copy = { ...prev }
      delete copy[symbol]
      return copy
    })
  }

  const resetToDefaults = () => {
    const defaults = getDefaultWatchlist()
    setWatchlist(defaults)
    saveWatchlist(defaults)
    setData({})
    fetchData(defaults)
  }

  return (
    <div className={styles.watchlist}>
      <div className={styles.controls}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            placeholder="Enter symbol..."
            value={input}
            onChange={(e) => setInput(e.target.value.toUpperCase())}
            onKeyPress={(e) => e.key === 'Enter' && addToWatchlist(input)}
            className={styles.input}
          />
          <button onClick={() => addToWatchlist(input)} className={styles.button}>
            Add
          </button>
        </div>
        <button onClick={resetToDefaults} className={styles.resetButton}>
          Reset to Defaults
        </button>
      </div>

      {loading && <div className={styles.loading}>Loading watchlist data...</div>}

      <div className={styles.table}>
        <div className={styles.header}>
          <div className={styles.col1}>Symbol</div>
          <div className={styles.col2}>Price</div>
          <div className={styles.col3}>Change</div>
          <div className={styles.col4}>Chart</div>
          <div className={styles.col5}></div>
        </div>

        {watchlist.map(symbol => {
          const item = data[symbol]
          return (
            <div key={symbol} className={styles.row}>
              <div className={styles.col1}>
                <span className={styles.symbol}>{symbol}</span>
              </div>
              <div className={styles.col2}>
                <span className={styles.price}>{item ? formatPrice(item.metrics.current) : 'N/A'}</span>
              </div>
              <div className={styles.col3}>
                {item && (
                  <span style={{ color: getChangeColor(item.metrics.change) }}>
                    {getChangeIcon(item.metrics.change)} {formatPercent(item.metrics.changePercent)}
                  </span>
                )}
              </div>
              <div className={styles.col4}>
                {item && <Sparkline data={item.sparkline} />}
              </div>
              <div className={styles.col5}>
                <button
                  onClick={() => removeFromWatchlist(symbol)}
                  className={styles.removeBtn}
                >
                  ✕
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
