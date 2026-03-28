import styles from './FearGreedGauge.module.css'
import { getGaugeColor } from '../utils/helpers'

export default function FearGreedGauge({ value, label }) {
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (value / 100) * circumference

  return (
    <div className={styles.gauge}>
      <svg viewBox="0 0 120 120" className={styles.svg}>
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="#374151"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke={getGaugeColor(value)}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
        <text
          x="60"
          y="60"
          textAnchor="middle"
          dominantBaseline="middle"
          className={styles.value}
        >
          {value}
        </text>
        <text
          x="60"
          y="80"
          textAnchor="middle"
          className={styles.label}
        >
          {label}
        </text>
      </svg>
    </div>
  )
}
