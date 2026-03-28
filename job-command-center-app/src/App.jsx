import { useState, useEffect } from 'react'
import styles from './App.module.css'
import Overview from './tabs/Overview'
import Watchlist from './tabs/Watchlist'
import Sectors from './tabs/Sectors'
import Rates from './tabs/Rates'
import Credit from './tabs/Credit'
import Commodities from './tabs/Commodities'
import Crypto from './tabs/Crypto'
import Global from './tabs/Global'
import Sentiment from './tabs/Sentiment'
import EconCalendar from './tabs/EconCalendar'
import AIAnalysis from './tabs/AIAnalysis'

const TABS = [
  { id: 'overview', label: 'Overview', icon: '📊' },
  { id: 'watchlist', label: 'Watchlist', icon: '⭐' },
  { id: 'sectors', label: 'Sectors', icon: '🏭' },
  { id: 'rates', label: 'Rates', icon: '📈' },
  { id: 'credit', label: 'Credit', icon: '💳' },
  { id: 'commodities', label: 'Commodities', icon: '⛽' },
  { id: 'crypto', label: 'Crypto', icon: '₿' },
  { id: 'global', label: 'Global', icon: '🌍' },
  { id: 'sentiment', label: 'Sentiment', icon: '😨' },
  { id: 'econ', label: 'Econ Calendar', icon: '📅' },
  { id: 'ai', label: 'AI Analysis', icon: '🤖' },
]

function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    localStorage.setItem('lastTab', activeTab)
  }, [activeTab])

  const renderTab = () => {
    switch (activeTab) {
      case 'overview':
        return <Overview />
      case 'watchlist':
        return <Watchlist />
      case 'sectors':
        return <Sectors />
      case 'rates':
        return <Rates />
      case 'credit':
        return <Credit />
      case 'commodities':
        return <Commodities />
      case 'crypto':
        return <Crypto />
      case 'global':
        return <Global />
      case 'sentiment':
        return <Sentiment />
      case 'econ':
        return <EconCalendar />
      case 'ai':
        return <AIAnalysis />
      default:
        return <Overview />
    }
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.title}>
            <h1>📡 Macro Pulse</h1>
            <p>Real-time macro market dashboard</p>
          </div>
        </div>
      </header>

      <nav className={styles.tabs}>
        {TABS.map(tab => (
          <button
            key={tab.id}
            className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className={styles.icon}>{tab.icon}</span>
            <span className={styles.label}>{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className={styles.content}>
        {renderTab()}
      </main>

      <footer className={styles.footer}>
        <p>Macro Pulse • Real-time market data • Last updated: {new Date().toLocaleTimeString()}</p>
      </footer>
    </div>
  )
}

export default App
