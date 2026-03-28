import { useState, useEffect } from 'react'
import styles from './Sentiment.module.css'
import { getCNNFearGreed, getCryptoFearGreed } from '../utils/api'
import FearGreedGauge from '../components/FearGreedGauge'

export default function Sentiment() {
  const [cnnData, setCnnData] = useState(null)
  const [cryptoData, setCryptoData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      const [cnn, crypto] = await Promise.all([
        getCNNFearGreed(),
        getCryptoFearGreed(),
      ])
      setCnnData(cnn)
      setCryptoData(crypto)
      setLoading(false)
    }

    fetchData()
    const interval = setInterval(fetchData, 300000) // Update every 5 minutes
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={styles.sentiment}>
      <h2>Market Sentiment Analysis</h2>

      <div className={styles.grid}>
        <div className={styles.section}>
          <h3>🏛️ Traditional Markets (CNN Fear & Greed)</h3>
          {cnnData?.data && (
            <div className={styles.content}>
              <FearGreedGauge 
                value={parseInt(cnnData.data[0].x)} 
                label={cnnData.data[0].label}
              />
              {cnnData.data && (
                <div className={styles.history}>
                  <h4>7-Day History</h4>
                  <div className={styles.bars}>
                    {cnnData.data.slice(0, 7).map((item, idx) => (
                      <div key={idx} className={styles.bar}>
                        <div 
                          className={styles.barFill}
                          style={{ height: `${(parseInt(item.x) / 100) * 100}%` }}
                        />
                        <span className={styles.barLabel}>{item.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className={styles.section}>
          <h3>₿ Cryptocurrency (Crypto F&G)</h3>
          {cryptoData?.data && (
            <div className={styles.content}>
              <FearGreedGauge 
                value={parseInt(cryptoData.data[0].value)} 
                label={cryptoData.data[0].value_classification}
              />
              {cryptoData.data && (
                <div className={styles.history}>
                  <h4>30-Day History</h4>
                  <div className={styles.bars}>
                    {cryptoData.data.slice(0, 30).map((item, idx) => (
                      <div key={idx} className={styles.bar}>
                        <div 
                          className={styles.barFill}
                          style={{ height: `${(parseInt(item.value) / 100) * 100}%` }}
                        />
                        <span className={styles.barLabel}>{item.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className={styles.interpretation}>
        <h3>📊 Sentiment Interpretation</h3>
        <div className={styles.scale}>
          <div className={styles.level}>
            <span className={styles.label}>0-20</span>
            <span className={styles.text}><span className={styles.extreme}>Extreme Fear</span> - Potential buying opportunity</span>
          </div>
          <div className={styles.level}>
            <span className={styles.label}>20-40</span>
            <span className={styles.text}><span className={styles.fear}>Fear</span> - Markets are pulling back</span>
          </div>
          <div className={styles.level}>
            <span className={styles.label}>40-60</span>
            <span className={styles.text}><span className={styles.neutral}>Neutral</span> - Market equilibrium</span>
          </div>
          <div className={styles.level}>
            <span className={styles.label}>60-80</span>
            <span className={styles.text}><span className={styles.greed}>Greed</span> - Markets are rallying</span>
          </div>
          <div className={styles.level}>
            <span className={styles.label}>80-100</span>
            <span className={styles.text}><span className={styles.extreme}>Extreme Greed</span> - Potential selling opportunity</span>
          </div>
        </div>
      </div>
    </div>
  )
}
