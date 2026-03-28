import { useState, useEffect } from 'react'
import styles from './Credit.module.css'
import { parseChartData, calculateMetrics, formatPercent, getChangeIcon, getChangeColor } from '../utils/helpers'
import { batchFetchYahoo } from '../utils/api'
import Sparkline from '../components/Sparkline'

const CREDIT_ETFS = [
  { symbol: 'LQD', name: 'Investment Grade' },
  { symbol: 'HYG', name: 'High Yield' },
  { symbol: 'EMB', name: 'Emerging Market' },
  { symbol: 'TLT', name: '20+ Year Treas' },
  { symbol: 'SHY', name: 'Short-term Treas' },
  { symbol: 'TIPS', name: 'TIPS' },
]

export default function Credit() {
  const [creditData, setCreditData] = useState([])
  const [vix, setVix] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const symbols = [...CREDIT_ETFS.map(e => e.symbol), '^VIX']
      const charts = await batchFetchYahoo(symbols)
      
      const processed = CREDIT_ETFS.map(etf => {
        const chart = parseChartData(charts[etf.symbol])
        if (chart?.close) {
          const metrics = calculateMetrics(chart.close)
          return {
            ...etf,
            price: metrics.current,
            change: metrics.changePercent,
            change1m: ((chart.close[chart.close.length - 1] - chart.close[Math.max(0, chart.close.length - 20)]) / chart.close[Math.max(0, chart.close.length - 20)] * 100),
            sparkline: chart.close,
          }
        }
        return { ...etf, price: 0, change: 0, change1m: 0, sparkline: [] }
      })

      setCreditData(processed)

      // Get VIX
      const vixChart = parseChartData(charts['^VIX'])
      if (vixChart?.close) {
        const vixMetrics = calculateMetrics(vixChart.close)
        setVix(vixMetrics)
      }

      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className={styles.credit}>
      {vix && (
        <div className={styles.vixCard}>
          <h3>VIX Index</h3>
          <div className={styles.vixValue}>{vix.current.toFixed(2)}</div>
          <div className={styles.vixChange} style={{ color: getChangeColor(-vix.changePercent) }}>
            {getChangeIcon(-vix.changePercent)} {formatPercent(-vix.changePercent)}
          </div>
          <div className={styles.vixRange}>
            <span>H: {vix.high.toFixed(2)}</span>
            <span>L: {vix.low.toFixed(2)}</span>
          </div>
        </div>
      )}

      <div className={styles.table}>
        <div className={styles.header}>
          <div className={styles.col1}>Bond ETF</div>
          <div className={styles.col2}>Price</div>
          <div className={styles.col3}>1M Return</div>
          <div className={styles.col4}>Daily Change</div>
          <div className={styles.col5}>Chart</div>
        </div>

        {creditData.map(etf => (
          <div key={etf.symbol} className={styles.row}>
            <div className={styles.col1}>
              <span className={styles.symbol}>{etf.symbol}</span>
              <span className={styles.name}>{etf.name}</span>
            </div>
            <div className={styles.col2}>${etf.price.toFixed(3)}</div>
            <div className={styles.col3} style={{ color: getChangeColor(etf.change1m) }}>
              {formatPercent(etf.change1m)}
            </div>
            <div className={styles.col4} style={{ color: getChangeColor(etf.change) }}>
              {getChangeIcon(etf.change)} {formatPercent(etf.change)}
            </div>
            <div className={styles.col5}>
              <Sparkline data={etf.sparkline} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
