import { useState, useEffect } from 'react'
import styles from './Commodities.module.css'
import { parseChartData, calculateMetrics, formatPercent, getChangeIcon, getChangeColor } from '../utils/helpers'
import { batchFetchYahoo } from '../utils/api'
import Sparkline from '../components/Sparkline'

const COMMODITIES = [
  { symbol: 'CL=F', name: 'Crude Oil', unit: '$/bbl' },
  { symbol: 'GC=F', name: 'Gold', unit: '$/oz' },
  { symbol: 'SI=F', name: 'Silver', unit: '$/oz' },
  { symbol: 'HG=F', name: 'Copper', unit: '$/lb' },
  { symbol: 'NG=F', name: 'Natural Gas', unit: '$/MMBtu' },
  { symbol: 'ZW=F', name: 'Wheat', unit: '$/bu' },
]

export default function Commodities() {
  const [commodityData, setCommodityData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const charts = await batchFetchYahoo(COMMODITIES.map(c => c.symbol))
      
      const processed = COMMODITIES.map(commodity => {
        const chart = parseChartData(charts[commodity.symbol])
        if (chart?.close) {
          const metrics = calculateMetrics(chart.close)
          const change1m = chart.close.length > 20 
            ? ((chart.close[chart.close.length - 1] - chart.close[Math.max(0, chart.close.length - 20)]) / chart.close[Math.max(0, chart.close.length - 20)] * 100)
            : metrics.changePercent

          return {
            ...commodity,
            price: metrics.current,
            change: metrics.changePercent,
            change1m,
            high: metrics.high,
            low: metrics.low,
            sparkline: chart.close,
          }
        }
        return { ...commodity, price: 0, change: 0, change1m: 0, high: 0, low: 0, sparkline: [] }
      })

      setCommodityData(processed)
      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className={styles.commodities}>
      <div className={styles.table}>
        <div className={styles.header}>
          <div className={styles.col1}>Commodity</div>
          <div className={styles.col2}>Price</div>
          <div className={styles.col3}>1M Change</div>
          <div className={styles.col4}>Daily Change</div>
          <div className={styles.col5}>52W H/L</div>
          <div className={styles.col6}>Chart</div>
        </div>

        {commodityData.map(commodity => (
          <div key={commodity.symbol} className={styles.row}>
            <div className={styles.col1}>
              <span className={styles.name}>{commodity.name}</span>
              <span className={styles.unit}>{commodity.unit}</span>
            </div>
            <div className={styles.col2} style={{ fontWeight: 600, color: '#60a5fa' }}>
              {commodity.price.toFixed(2)}
            </div>
            <div className={styles.col3} style={{ color: getChangeColor(commodity.change1m) }}>
              {formatPercent(commodity.change1m)}
            </div>
            <div className={styles.col4} style={{ color: getChangeColor(commodity.change) }}>
              {getChangeIcon(commodity.change)} {formatPercent(commodity.change)}
            </div>
            <div className={styles.col5}>
              <span className={styles.range}>{commodity.high.toFixed(2)}</span>
              <span className={styles.range}>{commodity.low.toFixed(2)}</span>
            </div>
            <div className={styles.col6}>
              <Sparkline data={commodity.sparkline} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
