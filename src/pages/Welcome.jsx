import { useNavigate } from 'react-router-dom'

function Welcome() {
  const navigate = useNavigate()

  return (
    <main className="app-container">
      <div className="welcome-card">
        {/* Legal Drafting Icon */}
        <div className="icon-wrapper" aria-hidden="true">
          <svg
            className="brand-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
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

        {/* Product Category Tag */}
        <span className="badge">Educational Platform</span>

        {/* Welcome Header and Description */}
        <h1 className="title">Welcome to DraftCase</h1>
        <p className="description">
          Practice legal drafting with simulated cases and guided feedback.
        </p>

        {/* Primary Call to Action */}
        <button
          type="button"
          className="primary-button"
          onClick={() => navigate('/login')}
        >
          Get Started
        </button>

        {/* Platform Highlights */}
        <div className="features-preview">
          <div className="feature-item">
            <span className="feature-dot"></span>
            <span>Simulated Cases</span>
          </div>
          <div className="feature-item">
            <span className="feature-dot"></span>
            <span>Guided Feedback</span>
          </div>
          <div className="feature-item">
            <span className="feature-dot"></span>
            <span>Law Student Ready</span>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Welcome
