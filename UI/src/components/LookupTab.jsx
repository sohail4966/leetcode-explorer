import { useState, useEffect } from 'react'
import { getCompaniesForProblem } from '../api/client'

const RANGES = [
  { value: '', label: 'All time' },
  { value: 'THIRTY_DAYS', label: 'Last month' },
  { value: 'THREE_MONTHS', label: 'Last 3 months' },
  { value: 'SIX_MONTHS', label: 'Last 6 months' },
  { value: 'MORE_THAN_SIX_MONTHS', label: 'Older than 6 months' },
]

export default function LookupTab() {
  const [query, setQuery] = useState('')
  const [recency, setRecency] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const q = query.trim()
    if (!q) { setResults(null); return }
    setLoading(true)
    let cancelled = false
    const t = setTimeout(() => {
      getCompaniesForProblem(q, recency)
        .then(d => { if (!cancelled) setResults(d) })
        .catch(() => { if (!cancelled) setResults([]) })
        .finally(() => { if (!cancelled) setLoading(false) })
    }, 300)
    return () => { cancelled = true; clearTimeout(t) }
  }, [query, recency])

  return (
    <div className="lookup-container">
      <div className="lookup-controls">
        <input className="search-input" placeholder="🔍 Search a problem to see which companies asked it..."
          value={query} onChange={e => setQuery(e.target.value)} autoFocus />
        <select className="pc-select" value={recency} onChange={e => setRecency(e.target.value)}>
          {RANGES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
        </select>
      </div>

      {!query.trim() && <div className="pc-empty">Type a problem name to list the unique companies that asked it.</div>}
      {loading && <div className="loading">Loading...</div>}
      {!loading && results && results.length === 0 && query.trim() && <div className="pc-empty">No matching problems</div>}
      {!loading && query.trim() && results && results.map(p => (
        <div key={p.id} className="pc-item">
          <div className="pc-title">
            <a href={p.link} target="_blank" rel="noopener noreferrer">{p.title}</a>
            <span className={`difficulty-badge ${p.difficulty}`}>{p.difficulty}</span>
          </div>
          <div className="pc-count">{p.companies.length} {p.companies.length === 1 ? 'company' : 'companies'}</div>
          <div className="pc-companies">
            {p.companies.map(c => <span key={c} className="pc-chip">{c}</span>)}
          </div>
        </div>
      ))}
    </div>
  )
}
