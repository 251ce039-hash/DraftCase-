import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { MOCK_CASES, MOCK_STUDENT_STATS } from '../data/mockCases'

function Dashboard() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Contracts', 'Litigation & Pleadings', 'Criminal Law', 'Intellectual Property']

  const filteredCases = selectedCategory === 'All'
    ? MOCK_CASES
    : MOCK_CASES.filter((c) => c.category === selectedCategory)

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="dashboard-content">
        {/* Welcome Banner */}
        <section className="welcome-banner">
          <div className="banner-text">
            <div className="badge-pill">Law Student Studio</div>
            <h1 className="banner-title">Welcome back, {MOCK_STUDENT_STATS.name}</h1>
            <p className="banner-subtitle">
              You are currently on a <strong>{MOCK_STUDENT_STATS.currentStreakDays}-day practice streak</strong> at {MOCK_STUDENT_STATS.university}. Continue honing your legal precision and clause drafting.
            </p>
          </div>
          <div className="banner-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => navigate('/draft')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              Open Drafting Studio
            </button>
          </div>
        </section>

        {/* Key Metrics Grid */}
        <section className="metrics-grid" aria-label="Student Progress Summary">
          <div className="metric-card">
            <div className="metric-icon-box bg-blue">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Cases Completed</span>
              <span className="metric-value">{MOCK_STUDENT_STATS.casesCompleted}</span>
              <span className="metric-trend text-green">↑ 2 this week</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon-box bg-emerald">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Average Score</span>
              <span className="metric-value">{MOCK_STUDENT_STATS.averageScore}%</span>
              <span className="metric-trend text-green">Grade A standard</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon-box bg-amber">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Active Streak</span>
              <span className="metric-value">{MOCK_STUDENT_STATS.currentStreakDays} Days</span>
              <span className="metric-trend text-amber">Keep it up!</span>
            </div>
          </div>

          <div className="metric-card">
            <div className="metric-icon-box bg-purple">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Drafting Hours</span>
              <span className="metric-value">{MOCK_STUDENT_STATS.draftingHours} hrs</span>
              <span className="metric-trend">Total practice time</span>
            </div>
          </div>
        </section>

        {/* Main Content Split: Case Catalog & Recent Activity / Skills */}
        <div className="dashboard-grid-layout">
          {/* Left / Main Column: Case Simulations */}
          <div className="main-cases-column">
            <div className="section-header-row">
              <div>
                <h2 className="section-heading">Legal Case Simulations</h2>
                <p className="section-subtext">Choose a realistic simulated brief to practice drafting clauses and pleadings.</p>
              </div>
              <Link to="/cases" className="view-all-link">
                View all cases →
              </Link>
            </div>

            {/* Filter Pills */}
            <div className="category-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Case Cards List */}
            <div className="cases-cards-grid">
              {filteredCases.map((c) => (
                <div key={c.id} className="case-card">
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

                  <div className="case-meta-row">
                    <div className="meta-item">
                      <span className="meta-label">Client:</span>
                      <span className="meta-val">{c.client}</span>
                    </div>
                    <div className="meta-item">
                      <span className="meta-label">Time:</span>
                      <span className="meta-val">{c.estimatedTime}</span>
                    </div>
                  </div>

                  <div className="case-card-footer">
                    <span className="doc-type-badge">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      </svg>
                      {c.documentType}
                    </span>
                    <button
                      type="button"
                      className="card-action-btn"
                      onClick={() => navigate(`/draft?case=${c.id}`)}
                    >
                      Start Drafting
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Skills & Recent Drafts */}
          <aside className="sidebar-column">
            {/* Legal Skills Proficiency */}
            <div className="sidebar-card">
              <h3 className="sidebar-title">Drafting Skills Analysis</h3>
              <p className="sidebar-subtitle">Based on your recent statutory checklists and AI feedback.</p>

              <div className="skills-list">
                {MOCK_STUDENT_STATS.skills.map((skill) => (
                  <div key={skill.name} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="skill-bar-bg">
                      <div className="skill-bar-fill" style={{ width: `${skill.level}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Submissions */}
            <div className="sidebar-card">
              <div className="card-header-flex">
                <h3 className="sidebar-title">Recent Submissions</h3>
                <Link to="/history" className="small-link">History</Link>
              </div>

              <div className="recent-drafts-list">
                {MOCK_STUDENT_STATS.recentDrafts.map((draft) => (
                  <div key={draft.id} className="recent-draft-item">
                    <div className="draft-info">
                      <h4 className="draft-title">{draft.title}</h4>
                      <div className="draft-meta">
                        <span>{draft.category}</span>
                        <span>•</span>
                        <span>{draft.lastEdited}</span>
                      </div>
                    </div>
                    <div className="draft-score-badge">
                      <span className="grade-badge">{draft.grade}</span>
                      <span className="score-num">{draft.score}/100</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Practice Tip */}
            <div className="tip-box">
              <div className="tip-header">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                <span>Drafting Tip of the Day</span>
              </div>
              <p className="tip-body">
                Always ensure your non-disclosure clauses include standard carve-outs (e.g. independently developed or legally mandated disclosures) to withstand judicial scrutiny.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
