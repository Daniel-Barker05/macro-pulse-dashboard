import styles from './Sparkline.module.css'

export default function Sparkline({ data }) {
  if (!data || data.length < 2) return <div className={styles.empty}>—</div>

  const validData = data.filter(d => d !== null && d !== undefined)
  if (validData.length < 2) return <div className={styles.empty}>—</div>

  const min = Math.min(...validData)
  const max = Math.max(...validData)
  const range = max - min || 1

  const width = 100
  const height = 30

  const points = validData.map((value, i) => {
    const x = (i / (validData.length - 1)) * width
    const y = height - ((value - min) / range) * height
    return `${x},${y}`
  }).join(' ')

  const isPositive = validData[validData.length - 1] >= validData[0]
  const color = isPositive ? '#10b981' : '#ef4444'

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={styles.svg}>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
