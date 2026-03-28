import { useState, useEffect } from 'react'
import styles from './Global.module.css'
import { parseChartData, calculateMetrics, formatPercent, getChangeIcon, getChangeColor } from '../utils/helpers'
import { batchFetchYahoo } from '../utils/api'
import Sparkline from '../components/Sparkline'

const GLOBAL_ETFS = [
  { symbol: 'EWG', name: 'Germany' },
  { symbol: 'EWU', name: 'UK' },
  { symbol: 'EWJ', name: 'Japan' },
  { symbol: 'FXI', name: 'China' },
  { symbol: 'EWZ', name: 'Brazil' },
  { symbol: 'INDA', name: 'India' },
  { symbol: 'EWY', name: 'South Korea' },
  { symbol: 'EWA', name: 'Australia' },
  { symbol: 'DXY=F', name: 'US Dollar Idx' },
]

export default function Global() {
  const [globalData, setGlobalData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const charts = await batchFetchYahoo(GLOBAL_ETFS.map(e => e.symbol))
      
      const processed = GLOBAL_ETFS.map(etf => {
        const chart = parseChartData(charts[etf.symbol])
        if (chart?.close) {
          const metrics = calculateMetrics(chart.close)
          return {
            ...etf,
            price: metrics.current,
            change: metrics.changePercent,
            change1m: chart.close.length > 20
              ? ((chart.close[chart.close.length - 1] - chart.close[Math.max(0, chart.close.length - 20)]) / chart.close[Math.max(0, chart.close.length - 20)] * 100)
              : metrics.changePercent,
            high: metrics.high,
            low: metrics.low,
            sparkline: chart.close,
          }
        }
        return { ...etf, price: 0, change: 0, change1m: 0, high: 0, low: 0, sparkline: [] }
      })

      setGlobalData(processed)
      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className={styles.global}>
      <div className={styles.table}>
        <div className={styles.header}>
          <div className={styles.col1}>Region/Index</div>
          <div className={styles.col2}>Price</div>
          <div className={styles.col3}>1M Change</div>
          <div className={styles.col4}>Daily Change</div>
          <div className={styles.col5}>52W H/L</div>
          <div className={styles.col6}>Chart</div>
        </div>

        {globalData.map(etf => (
          <div key={etf.symbol} className={styles.row}>
            <div className={styles.col1}>
              <span className={styles.name}>{etf.name}</span>
              <span className={styles.symbol}>{etf.symbol}</span>
            </div>
            <div className={styles.col2} style={{ fontWeight: 600, color: '#60a5fa' }}>
              {etf.price.toFixed(2)}
            </div>
            <div className={styles.col3} style={{ color: getChangeColor(etf.change1m) }}>
              {formatPercent(etf.change1m)}
            </div>
            <div className={styles.col4} style={{ color: getChangeColor(etf.change) }}>
              {getChangeIcon(etf.change)} {formatPercent(etf.change)}
            </div>
            <div className={styles.col5}>
              <span className={styles.range}>{etf.high.toFixed(2)}</span>
              <span className={styles.range}>{etf.low.toFixed(2)}</span>
            </div>
            <div className={styles.col6}>
              <Sparkline data={etf.sparkline} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
