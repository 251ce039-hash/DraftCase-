import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('lawstudent@university.edu')
  const [password, setPassword] = useState('password123')
  const [feedbackMessage, setFeedbackMessage] = useState('')

  const handleLoginSubmit = (e) => {
    e.preventDefault()

    if (!email || !password) {
      setFeedbackMessage('Please enter both your email and password.')
      return
    }

    // Mock frontend login simulation with seamless redirect to student dashboard
    setFeedbackMessage('Authentication successful! Loading your dashboard...')
    setTimeout(() => {
      navigate('/dashboard')
    }, 400)
  }

  return (
    <main className="app-container">
      <div className="welcome-card auth-card">
        {/* DraftCase Logo & Brand Header */}
        <div className="brand-header">
          <div className="icon-wrapper icon-small" aria-hidden="true">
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
          <span className="brand-name">DraftCase</span>
        </div>

        {/* Heading & Subtitle */}
        <h1 className="title auth-title">Welcome back</h1>
        <p className="description auth-description">
          Sign in to continue your legal drafting practice
        </p>

        {/* Mock Login Feedback message */}
        {feedbackMessage && (
          <div className="auth-alert" role="status">
            {feedbackMessage}
          </div>
        )}

        {/* Login Form */}
        <form className="auth-form" onSubmit={handleLoginSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email address
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="lawstudent@university.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="primary-button submit-button">
            Login
          </button>
        </form>

        {/* Back to Welcome Navigation */}
        <div className="auth-footer">
          <Link to="/" className="back-link">
            ← Back to Welcome
          </Link>
        </div>
      </div>
    </main>
  )
}

export default Login
