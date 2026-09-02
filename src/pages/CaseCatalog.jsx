import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { MOCK_CASES } from '../data/mockCases'

function CaseCatalog() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedDifficulty, setSelectedDifficulty] = useState('All')

  const categories = ['All', 'Contracts', 'Litigation & Pleadings', 'Criminal Law', 'Intellectual Property']
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced']

  const filteredCases = MOCK_CASES.filter((c) => {
    const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory
    const matchesDifficulty = selectedDifficulty === 'All' || c.difficulty === selectedDifficulty
    const matchesSearch = c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          c.client.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesDifficulty && matchesSearch
  })

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="dashboard-content catalog-content">
        {/* Header */}
        <section className="catalog-header">
          <div>
            <h1 className="page-main-heading">Simulated Case Library</h1>
            <p className="page-subheading">
              Select an educational legal scenario to practice drafting contracts, statutory notices, bail applications, and pleadings.
            </p>
          </div>

          <div className="search-bar-wrapper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Search by case title, client, or legal issue..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </section>

        {/* Filter Controls Row */}
        <div className="filters-bar">
          <div className="filter-group">
            <span className="filter-title">Category:</span>
            <div className="filter-pills-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-tag-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-title">Difficulty:</span>
            <div className="filter-pills-list">
              {difficulties.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  className={`filter-tag-btn ${selectedDifficulty === diff ? 'active' : ''}`}
                  onClick={() => setSelectedDifficulty(diff)}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Case Cards Grid */}
        <div className="catalog-grid">
          {filteredCases.length > 0 ? (
            filteredCases.map((c) => (
              <div key={c.id} className="catalog-card">
                <div className="case-card-top">
                  <span
                    className="category-tag"
                    style={{ backgroundColor: `${c.categoryColor}15`, color: c.categoryColor }}
                  >
                    {c.category}
                  </span>
                  <span
                    className="difficulty-badge"
                    style={{ backgroundColor: `${c.difficultyColor}15`, color: c.difficultyColor }}
                  >
                    {c.difficulty}
                  </span>
                </div>

                <h3 className="case-title">{c.title}</h3>
                <p className="case-summary">{c.summary}</p>

                <div className="catalog-meta-box">
                  <div className="meta-row">
                    <span className="meta-label">Client Entity:</span>
                    <span className="meta-val">{c.client}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Jurisdiction:</span>
                    <span className="meta-val">{c.jurisdiction}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Est. Time:</span>
                    <span className="meta-val">{c.estimatedTime}</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Key Checkpoints:</span>
                    <span className="meta-val">{c.checklist.length} Checkpoints</span>
                  </div>
                </div>

                <div className="catalog-card-bottom">
                  <span className="doc-type-badge">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    </svg>
                    {c.documentType}
                  </span>
                  <button
                    type="button"
                    className="primary-button card-launch-btn"
                    onClick={() => navigate(`/draft?case=${c.id}`)}
                  >
                    Start Drafting →
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-results-box">
              <p>No legal cases found matching your filters.</p>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setSelectedCategory('All')
                  setSelectedDifficulty('All')
                  setSearchTerm('')
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default CaseCatalog
