import styles from './MarketCard.module.css'
import { formatPrice, formatPercent, getChangeIcon, getChangeColor } from '../utils/helpers'

export default function MarketCard({ symbol, data, name, unit = '$' }) {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>{name}</h3>
        <span className={styles.symbol}>{symbol}</span>
      </div>
      <div className={styles.price}>
        {data?.current ? `${unit}${data.current.toFixed(2)}` : 'N/A'}
      </div>
      <div className={styles.change} style={{ color: getChangeColor(data?.changePercent) }}>
        {data && (
          <>
            {getChangeIcon(data.changePercent)} {formatPercent(data.changePercent)}
          </>
        )}
      </div>
    </div>
  )
}
