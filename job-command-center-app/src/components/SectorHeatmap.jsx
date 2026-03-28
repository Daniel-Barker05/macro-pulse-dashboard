import styles from './SectorHeatmap.module.css'
import { getSectorColor, formatPercent } from '../utils/helpers'

export default function SectorHeatmap({ data }) {
  return (
    <div className={styles.heatmap}>
      {Object.entries(data).map(([symbol, metrics]) => (
        <div
          key={symbol}
          className={styles.cell}
          style={{
            background: getSectorColor(metrics.changePercent),
          }}
        >
          <span className={styles.symbol}>{symbol}</span>
          <span className={styles.change}>{formatPercent(metrics.changePercent)}</span>
        </div>
      ))}
    </div>
  )
}
