import { useState } from 'react'
import styles from './AIAnalysis.module.css'
import { analyzeMarkets } from '../utils/api'

export default function AIAnalysis() {
  const [query, setQuery] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleAnalyze = async () => {
    if (!query.trim()) return

    setLoading(true)
    setError(null)
    setAnalysis(null)

    try {
      const result = await analyzeMarkets(query, {
        timestamp: new Date().toISOString(),
        query,
      })

      if (result?.content?.[0]?.text) {
        setAnalysis(result.content[0].text)
      } else {
        setError('No analysis returned')
      }
    } catch (err) {
      setError(err.message || 'Failed to analyze')
    } finally {
      setLoading(false)
    }
  }

  const exampleQueries = [
    'What is the current market sentiment and why?',
    'Which sectors are outperforming in the current market?',
    'Analyze the yield curve implications for 2024',
    'Compare crypto fear & greed with traditional market sentiment',
  ]

  return (
    <div className={styles.aiAnalysis}>
      <div className={styles.intro}>
        <h2>🤖 AI Market Analysis</h2>
        <p>Ask Claude AI about macro market trends, analysis, and insights powered by real-time market data</p>
      </div>

      <div className={styles.queryBox}>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about market trends, sectors, rates, sentiment... (e.g., 'What signals suggest a market reversal?')"
          className={styles.textarea}
          onKeyPress={(e) => e.key === 'Enter' && e.ctrlKey && handleAnalyze()}
        />
        <button 
          onClick={handleAnalyze} 
          disabled={!query.trim() || loading}
          className={styles.analyzeBtn}
        >
          {loading ? 'Analyzing...' : '✨ Analyze Market'}
        </button>
      </div>

      {error && (
        <div className={styles.error}>
          <p>❌ {error}</p>
          <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
            Make sure your Anthropic API key is configured in the backend .env file
          </p>
        </div>
      )}

      {analysis && (
        <div className={styles.result}>
          <h3>Analysis Result</h3>
          <div className={styles.content}>
            {analysis.split('\n').map((line, idx) => (
              line.trim() && <p key={idx}>{line}</p>
            ))}
          </div>
        </div>
      )}

      <div className={styles.examples}>
        <h3>📝 Example Queries</h3>
        <div className={styles.exampleGrid}>
          {exampleQueries.map((ex, idx) => (
            <button
              key={idx}
              onClick={() => {
                setQuery(ex)
              }}
              className={styles.exampleBtn}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.info}>
        <h3>ℹ️ How It Works</h3>
        <ul>
          <li>Enter your market analysis question or research topic</li>
          <li>Claude AI will analyze the question and provide insights</li>
          <li>Responses are generated based on current market context</li>
          <li>Press <code>Ctrl + Enter</code> to submit or click the Analyze button</li>
        </ul>
      </div>
    </div>
  )
}
