import { useState, useEffect } from 'react'
import styles from './Rates.module.css'
import { parseChartData, calculateMetrics, formatPercent, getChangeColor } from '../utils/helpers'
import { batchFetchYahoo } from '../utils/api'

const RATES = [
  { symbol: 'SHY', name: '1-3Y Treas' },
  { symbol: 'IEF', name: '7-10Y Treas' },
  { symbol: 'TLT', name: '20+Y Treas' },
  { symbol: 'VGIT', name: 'Intermediate' },
  { symbol: 'VGSH', name: 'Short-term' },
]

export default function Rates() {
  const [yieldData, setYieldData] = useState([])
  const [spreads, setSpreads] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const charts = await batchFetchYahoo(RATES.map(r => r.symbol))
      
      const processed = RATES.map(rate => {
        const chart = parseChartData(charts[rate.symbol])
        if (chart?.close) {
          const metrics = calculateMetrics(chart.close)
          return {
            ...rate,
            yield: metrics.current,
            change: metrics.changePercent,
          }
        }
        return { ...rate, yield: 0, change: 0 }
      })

      setYieldData(processed)

      // Calculate spreads
      const shy = processed.find(r => r.symbol === 'SHY')?.yield || 0
      const ief = processed.find(r => r.symbol === 'IEF')?.yield || 0
      const tlt = processed.find(r => r.symbol === 'TLT')?.yield || 0

      setSpreads({
        '10y_minus_3y': ief - shy,
        '30y_minus_10y': tlt - ief,
        '30y_minus_3y': tlt - shy,
      })

      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className={styles.rates}>
      <div className={styles.header}>
        <h2>US Treasury Rates</h2>
      </div>

      <div className={styles.grid}>
        <div className={styles.yields}>
          <h3>Yields</h3>
          {yieldData.map(rate => (
            <div key={rate.symbol} className={styles.item}>
              <span className={styles.label}>{rate.name}</span>
              <span className={styles.value}>{rate.yield.toFixed(3)}%</span>
              <span className={styles.change} style={{ color: getChangeColor(rate.change) }}>
                {rate.change > 0 ? '+' : ''}{formatPercent(rate.change)}
              </span>
            </div>
          ))}
        </div>

        <div className={styles.spreads}>
          <h3>Term Spreads (bps)</h3>
          <div className={styles.spread}>
            <span className={styles.label}>10Y - 3Y</span>
            <span className={styles.value}>{(spreads['10y_minus_3y'] * 100).toFixed(0)}</span>
          </div>
          <div className={styles.spread}>
            <span className={styles.label}>30Y - 10Y</span>
            <span className={styles.value}>{(spreads['30y_minus_10y'] * 100).toFixed(0)}</span>
          </div>
          <div className={styles.spread}>
            <span className={styles.label}>30Y - 3Y</span>
            <span className={styles.value}>{(spreads['30y_minus_3y'] * 100).toFixed(0)}</span>
          </div>
        </div>
      </div>

      <div className={styles.curve}>
        <h3>Yield Curve</h3>
        <svg viewBox="0 0 400 200" className={styles.svg}>
          <defs>
            <linearGradient id="curveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#60a5fa', stopOpacity: 0.3 }} />
              <stop offset="100%" style={{ stopColor: '#60a5fa', stopOpacity: 0 }} />
            </linearGradient>
          </defs>

          {/* Grid */}
          <line x1="30" y1="20" x2="30" y2="180" stroke="#374151" strokeWidth="1" />
          <line x1="30" y1="180" x2="380" y2="180" stroke="#374151" strokeWidth="1" />

          {/* Curve */}
          {yieldData.length > 0 && (
            <>
              <polyline
                points={yieldData
                  .map((r, i) => {
                    const x = 50 + (i * 70)
                    const y = 180 - (r.yield * 20)
                    return `${x},${y}`
                  })
                  .join(' ')}
                fill="url(#curveGradient)"
                stroke="#60a5fa"
                strokeWidth="2"
              />
              {yieldData.map((r, i) => {
                const x = 50 + (i * 70)
                const y = 180 - (r.yield * 20)
                return (
                  <g key={r.symbol}>
                    <circle cx={x} cy={y} r="4" fill="#60a5fa" />
                    <text x={x} y={195} textAnchor="middle" fill="#9ca3af" fontSize="10">
                      {r.symbol}
                    </text>
                  </g>
                )
              })}
            </>
          )}

          {/* Y-axis label */}
          <text x="10" y="100" textAnchor="middle" fill="#9ca3af" fontSize="10" transform="rotate(-90 10 100)">
            Yield %
          </text>
        </svg>
      </div>
    </div>
  )
}
