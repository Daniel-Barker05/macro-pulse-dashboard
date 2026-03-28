import { useState, useEffect } from 'react'
import styles from './Sectors.module.css'
import { parseChartData, calculateMetrics, formatPercent, getChangeIcon, getChangeColor, sortTable } from '../utils/helpers'
import { batchFetchYahoo } from '../utils/api'
import Sparkline from '../components/Sparkline'

const SECTORS = [
  { symbol: 'XLK', name: 'Technology' },
  { symbol: 'XLV', name: 'Healthcare' },
  { symbol: 'XLE', name: 'Energy' },
  { symbol: 'XLRE', name: 'Real Estate' },
  { symbol: 'XLI', name: 'Industrials' },
  { symbol: 'XLY', name: 'Discretionary' },
  { symbol: 'XLP', name: 'Staples' },
  { symbol: 'XLU', name: 'Utilities' },
  { symbol: 'XLF', name: 'Financials' },
]

export default function Sectors() {
  const [data, setData] = useState([])
  const [sortCol, setSortCol] = useState('changePercent')
  const [sortDir, setSortDir] = useState('desc')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const charts = await batchFetchYahoo(SECTORS.map(s => s.symbol))
      
      const processed = SECTORS.map(sector => {
        const chart = parseChartData(charts[sector.symbol])
        if (chart?.close) {
          const metrics = calculateMetrics(chart.close)
          const pricesFiveDay = chart.close.slice(-5)
          const pricesOneMonth = chart.close

          return {
            ...sector,
            current: metrics.current,
            changePercent: metrics.changePercent,
            change5d: ((pricesFiveDay[pricesFiveDay.length - 1] - pricesFiveDay[0]) / pricesFiveDay[0] * 100),
            change1m: ((pricesOneMonth[pricesOneMonth.length - 1] - pricesOneMonth[0]) / pricesOneMonth[0] * 100),
            sparkline: chart.close,
            high: metrics.high,
            low: metrics.low,
          }
        }
        return { ...sector, current: 0, changePercent: 0, change5d: 0, change1m: 0, sparkline: [] }
      })

      setData(processed)
      setLoading(false)
    }

    fetchData()
  }, [])

  const handleSort = (column) => {
    if (sortCol === column) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortCol(column)
      setSortDir('desc')
    }
  }

  const sortedData = sortTable([...data], sortCol, sortDir)

  return (
    <div className={styles.sectors}>
      <div className={styles.table}>
        <div className={styles.header}>
          <div className={styles.col1} onClick={() => handleSort('name')}>
            Sector {sortCol === 'name' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col2} onClick={() => handleSort('current')}>
            Price {sortCol === 'current' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col3} onClick={() => handleSort('change1m')}>
            1M {sortCol === 'change1m' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col4} onClick={() => handleSort('change5d')}>
            5D {sortCol === 'change5d' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
          <div className={styles.col5}>Sparkline</div>
          <div className={styles.col6} onClick={() => handleSort('changePercent')}>
            Change {sortCol === 'changePercent' && (sortDir === 'asc' ? '▲' : '▼')}
          </div>
        </div>

        {sortedData.map(row => (
          <div key={row.symbol} className={styles.row}>
            <div className={styles.col1}>{row.name}</div>
            <div className={styles.col2}>${row.current.toFixed(2)}</div>
            <div className={styles.col3} style={{ color: getChangeColor(row.change1m) }}>
              {formatPercent(row.change1m)}
            </div>
            <div className={styles.col4} style={{ color: getChangeColor(row.change5d) }}>
              {formatPercent(row.change5d)}
            </div>
            <div className={styles.col5}>
              <Sparkline data={row.sparkline} />
            </div>
            <div className={styles.col6} style={{ color: getChangeColor(row.changePercent) }}>
              {getChangeIcon(row.changePercent)} {formatPercent(row.changePercent)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
