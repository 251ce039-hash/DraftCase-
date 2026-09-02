import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { MOCK_STUDENT_STATS, MOCK_CASES } from '../data/mockCases'

function DraftHistory() {
  const navigate = useNavigate()
  const [selectedDraft, setSelectedDraft] = useState(MOCK_STUDENT_STATS.recentDrafts[0])

  const associatedCase = MOCK_CASES.find((c) => c.id === selectedDraft.caseId) || MOCK_CASES[0]

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="dashboard-content history-content">
        <section className="history-header">
          <div>
            <h1 className="page-main-heading">My Drafts & Review History</h1>
            <p className="page-subheading">
              Track your legal drafting trajectory, past case submissions, rubric scores, and mentor feedback.
            </p>
          </div>
          <button
            type="button"
            className="primary-button"
            onClick={() => navigate('/draft')}
          >
            + Start New Draft
          </button>
        </section>

        <div className="history-grid-layout">
          {/* Left Column: Drafts List */}
          <div className="history-list-column">
            <h3 className="section-title-sm">Completed Submissions ({MOCK_STUDENT_STATS.recentDrafts.length})</h3>

            <div className="history-cards-stack">
              {MOCK_STUDENT_STATS.recentDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className={`history-card-item ${selectedDraft.id === draft.id ? 'active' : ''}`}
                  onClick={() => setSelectedDraft(draft)}
                >
                  <div className="history-item-top">
                    <span className="history-category-pill">{draft.category}</span>
                    <span className="history-date">{draft.lastEdited}</span>
                  </div>

                  <h4 className="history-item-title">{draft.title}</h4>

                  <div className="history-item-footer">
                    <span className="history-status-tag">
                      <span className="status-dot"></span>
                      {draft.status}
                    </span>
                    <div className="history-score-display">
                      <span className="grade-box">{draft.grade}</span>
                      <span className="score-text">{draft.score}/100</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Detailed Review & Feedback Pane */}
          <div className="history-detail-column">
            <div className="detail-card">
              <div className="detail-card-header">
                <div>
                  <span className="doc-pill">{associatedCase.documentType}</span>
                  <h2 className="detail-title">{selectedDraft.title}</h2>
                  <p className="detail-meta">
                    Submitted by <strong>{MOCK_STUDENT_STATS.name}</strong> • {selectedDraft.lastEdited}
                  </p>
                </div>

                <div className="detail-score-circle">
                  <span className="circle-grade">{selectedDraft.grade}</span>
                  <span className="circle-score">{selectedDraft.score} / 100</span>
                </div>
              </div>

              <div className="detail-section">
                <h4 className="detail-section-title">Case Overview</h4>
                <p className="detail-text">{associatedCase.summary}</p>
              </div>

              <div className="detail-section">
                <h4 className="detail-section-title text-green">Key Evaluated Strengths</h4>
                <ul className="feedback-bullets">
                  {associatedCase.sampleFeedback.strengths.map((str, idx) => (
                    <li key={idx}>{str}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-section">
                <h4 className="detail-section-title text-amber">Areas for Revision</h4>
                <ul className="feedback-bullets">
                  {associatedCase.sampleFeedback.areasForImprovement.map((imp, idx) => (
                    <li key={idx}>{imp}</li>
                  ))}
                </ul>
              </div>

              <div className="detail-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => navigate(`/draft?case=${selectedDraft.caseId}`)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M12 20h9" />
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                  </svg>
                  Reopen & Revise Draft in Studio
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DraftHistory
