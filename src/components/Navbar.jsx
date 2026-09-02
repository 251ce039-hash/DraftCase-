import { Link, useLocation, useNavigate } from 'react-router-dom'
import { MOCK_STUDENT_STATS } from '../data/mockCases'

function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const isActive = (path) => {
    if (path === '/draft') {
      return location.pathname.startsWith('/draft')
    }
    return location.pathname === path
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/dashboard" className="nav-brand">
          <div className="brand-icon-box" aria-hidden="true">
            <svg
              className="brand-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <div className="brand-text-group">
            <span className="brand-title">DraftCase</span>
            <span className="brand-subtitle">Legal Practice</span>
          </div>
        </Link>

        {/* Main Navigation Links */}
        <nav className="nav-links" aria-label="Main Navigation">
          <Link
            to="/dashboard"
            className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}
          >
            <svg className="nav-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
            </svg>
            Dashboard
          </Link>

          <Link
            to="/cases"
            className={`nav-link ${isActive('/cases') ? 'active' : ''}`}
          >
            <svg className="nav-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
              <path d="M6 6h10" />
              <path d="M6 10h10" />
            </svg>
            Case Simulations
          </Link>

          <Link
            to="/draft"
            className={`nav-link ${isActive('/draft') ? 'active' : ''}`}
          >
            <svg className="nav-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            Drafting Studio
          </Link>

          <Link
            to="/history"
            className={`nav-link ${isActive('/history') ? 'active' : ''}`}
          >
            <svg className="nav-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 8v4l3 3" />
              <circle cx="12" cy="12" r="9" />
            </svg>
            My Drafts
          </Link>
        </nav>

        {/* Student Profile & Quick Actions */}
        <div className="nav-user-section">
          <div className="user-profile-badge">
            <div className="user-avatar" title={MOCK_STUDENT_STATS.name}>
              {MOCK_STUDENT_STATS.name.charAt(0)}
            </div>
            <div className="user-meta">
              <span className="user-name">{MOCK_STUDENT_STATS.name}</span>
              <span className="user-role">Law Student</span>
            </div>
          </div>

          <button
            type="button"
            className="sign-out-btn"
            onClick={() => navigate('/')}
            title="Exit to Welcome Screen"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Exit</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Navbar
