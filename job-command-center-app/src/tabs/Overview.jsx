import { useState, useEffect } from 'react'
import styles from './Overview.module.css'
import { getCNNFearGreed, getCryptoFearGreed, batchFetchYahoo } from '../utils/api'
import { getDefaultWatchlist } from '../utils/helpers'
import { formatPrice, formatPercent, getChangeIcon, getChangeColor, parseChartData, calculateMetrics } from '../utils/helpers'
import FearGreedGauge from '../components/FearGreedGauge'
import MarketCard from '../components/MarketCard'
import SectorHeatmap from '../components/SectorHeatmap'

const MAJOR_INDICES = ['%5EGSPC', '%5ENDX', '%5EDJI', 'CL=F', 'GC=F', 'DXY=F']
const SECTOR_SYMBOLS = ['XLK', 'XLV', 'XLE', 'XLRE', 'XLI', 'XLY', 'XLP', 'XLU', 'XLRE', 'XLF']

export default function Overview() {
  const [cnnFearGreed, setCnnFearGreed] = useState(null)
  const [cryptoFearGreed, setCryptoFearGreed] = useState(null)
  const [marketData, setMarketData] = useState({})
  const [sectorData, setSectorData] = useState({})
  const [watchlistData, setWatchlistData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      
      // Fetch Fear & Greed indices
      const [cnn, crypto] = await Promise.all([
        getCNNFearGreed(),
        getCryptoFearGreed(),
      ])
      
      setCnnFearGreed(cnn)
      setCryptoFearGreed(crypto)

      // Fetch market data
      const marketSymbols = [...MAJOR_INDICES, ...SECTOR_SYMBOLS]
      const data = await batchFetchYahoo(marketSymbols)
      
      const processed = {}
      MAJOR_INDICES.forEach(symbol => {
        if (data[symbol]) {
          const chart = parseChartData(data[symbol])
          if (chart?.close) {
            processed[symbol] = calculateMetrics(chart.close)
          }
        }
      })
      setMarketData(processed)

      const sectorProcessed = {}
      SECTOR_SYMBOLS.forEach(symbol => {
        if (data[symbol]) {
          const chart = parseChartData(data[symbol])
          if (chart?.close) {
            sectorProcessed[symbol] = calculateMetrics(chart.close)
          }
        }
      })
      setSectorData(sectorProcessed)

      // Fetch watchlist data
      const watchlist = getDefaultWatchlist()
      const watchlistCharts = await batchFetchYahoo(watchlist)
      const watchlistProcessed = watchlist.map(symbol => {
        const chart = parseChartData(watchlistCharts[symbol])
        return {
          symbol,
          metrics: chart?.close ? calculateMetrics(chart.close) : {},
        }
      })
      setWatchlistData(watchlistProcessed)

      setLoading(false)
    }

    fetchData()
  }, [])

  return (
    <div className={styles.overview}>
      <div className={styles.fearGreedSection}>
        <div className={styles.fearGreedCard}>
          <h3>Market Fear & Greed</h3>
          {cnnFearGreed?.data?.[0] && (
            <FearGreedGauge
              value={parseInt(cnnFearGreed.data[0].x)}
              label={cnnFearGreed.data[0].label}
            />
          )}
        </div>

        <div className={styles.fearGreedCard}>
          <h3>Crypto Fear & Greed</h3>
          {cryptoFearGreed?.data?.[0] && (
            <FearGreedGauge
              value={parseInt(cryptoFearGreed.data[0].value)}
              label={cryptoFearGreed.data[0].value_classification}
            />
          )}
        </div>
      </div>

      <div className={styles.marketCards}>
        <h2>Major Indices</h2>
        <div className={styles.cardGrid}>
          <MarketCard symbol="SPY" data={marketData['%5EGSPC']} name="S&P 500" />
          <MarketCard symbol="QQQ" data={marketData['%5ENDX']} name="Nasdaq 100" />
          <MarketCard symbol="IWM" data={marketData['%5EDJI']} name="DJ 30" />
          <MarketCard symbol="CL" data={marketData['CL=F']} name="Oil" unit="$/bbl" />
          <MarketCard symbol="GC" data={marketData['GC=F']} name="Gold" unit="$/oz" />
          <MarketCard symbol="DXY" data={marketData['DXY=F']} name="USD Index" unit="idx" />
        </div>
      </div>

      <div className={styles.sectorSection}>
        <h2>Sector Performance</h2>
        <SectorHeatmap data={sectorData} />
      </div>

      <div className={styles.watchlistSection}>
        <h2>Watchlist Snapshot</h2>
        <div className={styles.watchlistTable}>
          {watchlistData.map(item => (
            <div key={item.symbol} className={styles.watchlistRow}>
              <span className={styles.symbol}>{item.symbol}</span>
              <span className={styles.price}>{formatPrice(item.metrics.current)}</span>
              <span className={styles.change} style={{ color: getChangeColor(item.metrics.change) }}>
                {getChangeIcon(item.metrics.change)} {formatPercent(item.metrics.changePercent)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
