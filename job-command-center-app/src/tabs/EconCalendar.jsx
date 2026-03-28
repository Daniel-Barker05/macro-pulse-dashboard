import { useState } from 'react'
import styles from './EconCalendar.module.css'

// Mock economic data - in production, fetch from calendar API
const MOCK_EVENTS = [
  { date: '2024-03-28', time: '08:30 AM', indicator: 'Initial Jobless Claims', expected: '212K', previous: '210K', forecast: '', impact: 'high' },
  { date: '2024-03-28', time: '10:00 AM', indicator: 'Consumer Confidence', expected: '103.6', previous: '104.7', forecast: '', impact: 'medium' },
  { date: '2024-03-29', time: '08:30 AM', indicator: 'Nonfarm Payroll', expected: '180K', previous: '275K', forecast: '', impact: 'high' },
  { date: '2024-03-29', time: '10:00 AM', indicator: 'Unemployment Rate', expected: '3.9%', previous: '3.9%', forecast: '', impact: 'high' },
  { date: '2024-04-01', time: '09:45 AM', indicator: 'Markit Manufacturing PMI', expected: '52.4', previous: '52.0', forecast: '', impact: 'medium' },
  { date: '2024-04-01', time: '10:00 AM', indicator: 'ISM Manufacturing', expected: '50.0', previous: '50.8', forecast: '', impact: 'high' },
]

export default function EconCalendar() {
  const [filter, setFilter] = useState('all')

  const filteredEvents = filter === 'all' 
    ? MOCK_EVENTS 
    : MOCK_EVENTS.filter(e => e.impact === filter)

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high':
        return '#ef4444'
      case 'medium':
        return '#f97316'
      case 'low':
        return '#eab308'
      default:
        return '#9ca3af'
    }
  }

  const getImpactLabel = (impact) => {
    switch (impact) {
      case 'high':
        return '🔴 HIGH'
      case 'medium':
        return '🟠 MEDIUM'
      case 'low':
        return '🟡 LOW'
      default:
        return 'N/A'
    }
  }

  return (
    <div className={styles.econCalendar}>
      <div className={styles.header}>
        <h2>📅 Economic Calendar</h2>
        <p>Key economic releases and indicators</p>
      </div>

      <div className={styles.filters}>
        <button 
          className={filter === 'all' ? styles.active : ''} 
          onClick={() => setFilter('all')}
        >
          All Events
        </button>
        <button 
          className={filter === 'high' ? styles.active : ''} 
          onClick={() => setFilter('high')}
        >
          High Impact
        </button>
        <button 
          className={filter === 'medium' ? styles.active : ''} 
          onClick={() => setFilter('medium')}
        >
          Medium Impact
        </button>
        <button 
          className={filter === 'low' ? styles.active : ''} 
          onClick={() => setFilter('low')}
        >
          Low Impact
        </button>
      </div>

      <div className={styles.table}>
        <div className={styles.headerRow}>
          <div className={styles.col1}>Date & Time</div>
          <div className={styles.col2}>Indicator</div>
          <div className={styles.col3}>Expected</div>
          <div className={styles.col4}>Previous</div>
          <div className={styles.col5}>Impact</div>
        </div>

        {filteredEvents.map((event, idx) => (
          <div key={idx} className={styles.row}>
            <div className={styles.col1}>
              <span className={styles.date}>{event.date}</span>
              <span className={styles.time}>{event.time}</span>
            </div>
            <div className={styles.col2}>{event.indicator}</div>
            <div className={styles.col3}>{event.expected}</div>
            <div className={styles.col4}>{event.previous}</div>
            <div className={styles.col5} style={{ color: getImpactColor(event.impact) }}>
              {getImpactLabel(event.impact)}
            </div>
          </div>
        ))}
      </div>

      <div className={styles.note}>
        <p>💡 Tip: High-impact releases can cause significant market volatility. Monitor these events for trading opportunities.</p>
      </div>
    </div>
  )
}
