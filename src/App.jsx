import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [quotes, setQuotes] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(30)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchQuotes = async (pageNum) => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`https://api.freeapi.app/api/v1/public/quotes?page=${pageNum}&limit=10`)
      const data = await res.json()
      if (data.success) {
        setQuotes(data.data.data)
        setTotalPages(data.data.totalPages)
      } else {
        throw new Error('Failed to fetch quotes')
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuotes(page)
  }, [page])

  const handlePrev = () => {
    if (page > 1) setPage(p => p - 1)
  }

  const handleNext = () => {
    if (page < totalPages) setPage(p => p + 1)
  }

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Inspiring Quotes</h1>
        <p className="subtitle">Browse wisdom from great minds</p>
      </header>

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading quotes...</p>
        </div>
      )}

      {error && (
        <div className="error">
          <p>Something went wrong: {error}</p>
          <button onClick={() => fetchQuotes(page)}>Try Again</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="quotes-grid">
            {quotes.map(quote => (
              <div key={quote.id} className="quote-card">
                <blockquote className="quote-content">
                  "{quote.content}"
                </blockquote>
                <div className="quote-author">— {quote.author}</div>
                {quote.tags.length > 0 && (
                  <div className="quote-tags">
                    {quote.tags.map(tag => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pagination">
            <button
              onClick={handlePrev}
              disabled={page === 1}
              className="page-btn"
            >
              Previous
            </button>
            <span className="page-info">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={page === totalPages}
              className="page-btn"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default App
