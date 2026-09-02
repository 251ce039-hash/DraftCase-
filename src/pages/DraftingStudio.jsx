import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { MOCK_CASES } from '../data/mockCases'

// Standard legal clauses for quick insertion
const STANDARD_CLAUSES = [
  {
    name: 'Severability Clause',
    content: 'SEVERABILITY: If any provision of this document is held to be invalid or unenforceable, such provision shall be severed and the remaining provisions shall remain in full force and effect.',
  },
  {
    name: 'Governing Law & Jurisdiction',
    content: 'GOVERNING LAW: This agreement shall be governed by and construed in accordance with the laws of the State of Delaware, without giving effect to any conflict of law principles.',
  },
  {
    name: 'Entire Agreement / Merger',
    content: 'ENTIRE AGREEMENT: This instrument constitutes the entire agreement between the parties pertaining to the subject matter hereof, superseding all prior oral or written negotiations.',
  },
  {
    name: 'Dispute Resolution / Arbitration',
    content: 'DISPUTE RESOLUTION: Any dispute or claim arising out of or in connection with this contract shall be settled by binding commercial arbitration administered by AAA Rules.',
  },
]

function StudioWorkspace({ activeCase, onSaveDraft, onExportText, showToast }) {
  const [documentContent, setDocumentContent] = useState(activeCase.starterTemplate)
  const [activeTab, setActiveTab] = useState('brief') // 'brief' | 'checklist' | 'templates'
  const [checkedItems, setCheckedItems] = useState({})
  const [analysisResult, setAnalysisResult] = useState(activeCase.sampleFeedback)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const toggleChecklist = (id) => {
    setCheckedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  const handleInsertClause = (clauseText) => {
    setDocumentContent((prev) => prev + '\n\n' + clauseText)
    showToast('Clause inserted into drafting canvas.')
  }

  const handleRunAnalysis = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      const checkedCount = Object.values(checkedItems).filter(Boolean).length
      const totalChecklist = activeCase.checklist.length
      const wordCount = documentContent.trim().split(/\s+/).filter(Boolean).length

      let score = 85
      if (wordCount > 120) score += 5
      if (wordCount > 250) score += 4
      if (checkedCount >= totalChecklist - 1) score += 4

      score = Math.min(score, 98)
      const grade = score >= 95 ? 'A+' : score >= 90 ? 'A' : score >= 80 ? 'B+' : 'B'

      setAnalysisResult({
        score,
        grade,
        strengths: [
          `Solid drafting volume (${wordCount} words) covering required legal recitals.`,
          'Identified key definitions and enforceability terms.',
          `Completed ${checkedCount}/${totalChecklist} statutory checklist checkpoints.`,
        ],
        areasForImprovement: [
          'Ensure all dates and party identifying variables [Brackets] are populated.',
          'Review dispute resolution jurisdiction to eliminate ambiguous cross-border interpretations.',
        ],
      })
      setIsAnalyzing(false)
      showToast('Legal Feedback & Rubric analysis updated!')
    }, 800)
  }

  const words = documentContent.trim().split(/\s+/).filter(Boolean).length
  const characters = documentContent.length

  return (
    <>
      {/* Studio Header Bar Actions */}
      <div className="studio-topbar">
        <div className="topbar-left">
          <span className="doc-pill">{activeCase.documentType}</span>
          <span className="jurisdiction-pill">{activeCase.jurisdiction}</span>
        </div>

        <div className="topbar-right">
          <button type="button" className="btn-secondary" onClick={onSaveDraft}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
            Save Draft
          </button>

          <button type="button" className="btn-secondary" onClick={() => onExportText(documentContent)}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
            </svg>
            Copy Text
          </button>

          <button
            type="button"
            className="primary-button studio-eval-btn"
            onClick={handleRunAnalysis}
            disabled={isAnalyzing}
          >
            {isAnalyzing ? (
              <span>Analyzing...</span>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Evaluate Draft
              </>
            )}
          </button>
        </div>
      </div>

      {/* 3-Column Studio Workspace */}
      <div className="studio-workspace">
        {/* Left Column: Case Brief & Checklist */}
        <div className="studio-pane pane-left">
          <div className="pane-tabs">
            <button
              type="button"
              className={`pane-tab ${activeTab === 'brief' ? 'active' : ''}`}
              onClick={() => setActiveTab('brief')}
            >
              Case Brief
            </button>
            <button
              type="button"
              className={`pane-tab ${activeTab === 'checklist' ? 'active' : ''}`}
              onClick={() => setActiveTab('checklist')}
            >
              Drafting Checklist
            </button>
            <button
              type="button"
              className={`pane-tab ${activeTab === 'templates' ? 'active' : ''}`}
              onClick={() => setActiveTab('templates')}
            >
              Clauses
            </button>
          </div>

          <div className="pane-scrollable-content">
            {activeTab === 'brief' && (
              <div className="brief-content">
                <h3 className="brief-title">{activeCase.title}</h3>

                <div className="brief-meta-box">
                  <div><strong>Client:</strong> {activeCase.client}</div>
                  <div><strong>Document:</strong> {activeCase.documentType}</div>
                  <div><strong>Target Jurisdiction:</strong> {activeCase.jurisdiction}</div>
                </div>

                <div className="brief-section">
                  <h4 className="brief-subtitle">Factual Scenario & Instructions</h4>
                  <p className="brief-text">{activeCase.background}</p>
                </div>

                <div className="brief-section">
                  <h4 className="brief-subtitle">Essential Legal Objectives</h4>
                  <ul className="brief-bullets">
                    <li>Maintain formal legal drafting nomenclature and exact definitions.</li>
                    <li>Avoid ambiguous clauses that invite litigation.</li>
                    <li>Ensure statutory remedies and execution clauses are properly formatted.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'checklist' && (
              <div className="checklist-content">
                <div className="checklist-intro">
                  <h3 className="brief-title">Statutory Drafting Checklist</h3>
                  <p className="brief-text">Verify that each requisite element is incorporated in your document canvas.</p>
                </div>

                <div className="checklist-items-group">
                  {activeCase.checklist.map((item) => (
                    <label key={item.id} className="checklist-label-row">
                      <input
                        type="checkbox"
                        checked={!!checkedItems[item.id]}
                        onChange={() => toggleChecklist(item.id)}
                        className="custom-checkbox"
                      />
                      <span className={`checklist-label-text ${checkedItems[item.id] ? 'completed' : ''}`}>
                        {item.label}
                        {item.required && <span className="req-tag">Required</span>}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'templates' && (
              <div className="templates-content">
                <h3 className="brief-title">Standard Legal Clauses</h3>
                <p className="brief-text">Click any standard clause below to append it into your legal draft:</p>

                <div className="clause-cards-list">
                  {STANDARD_CLAUSES.map((clause) => (
                    <div key={clause.name} className="clause-card">
                      <div className="clause-card-header">
                        <span className="clause-name">{clause.name}</span>
                        <button
                          type="button"
                          className="insert-clause-btn"
                          onClick={() => handleInsertClause(clause.content)}
                        >
                          + Insert
                        </button>
                      </div>
                      <p className="clause-preview-text">{clause.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Center Column: Legal Canvas / Editor */}
        <div className="studio-pane pane-center">
          <div className="editor-toolbar">
            <div className="toolbar-stats">
              <span><strong>{words}</strong> Words</span>
              <span className="divider">•</span>
              <span><strong>{characters}</strong> Characters</span>
            </div>

            <div className="toolbar-actions">
              <button
                type="button"
                className="toolbar-btn"
                onClick={() => {
                  setDocumentContent(activeCase.starterTemplate)
                  showToast('Reset to original starter template.')
                }}
                title="Reset template"
              >
                Reset Template
              </button>
              <button
                type="button"
                className="toolbar-btn"
                onClick={() => {
                  setDocumentContent('')
                  showToast('Editor canvas cleared.')
                }}
                title="Clear text"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="editor-wrapper">
            <textarea
              className="legal-textarea"
              value={documentContent}
              onChange={(e) => setDocumentContent(e.target.value)}
              placeholder="Begin drafting your legal document here..."
              spellCheck="true"
            />
          </div>
        </div>

        {/* Right Column: AI Legal Mentor & Score Rubric */}
        <div className="studio-pane pane-right">
          <div className="feedback-header">
            <div className="feedback-title-group">
              <h3 className="feedback-pane-title">Legal Feedback & Rubric</h3>
              <span className="feedback-pane-subtitle">Real-time educational assessment</span>
            </div>

            <div className="score-badge-large">
              <span className="score-grade">{analysisResult.grade}</span>
              <span className="score-fraction">{analysisResult.score}/100</span>
            </div>
          </div>

          <div className="feedback-scrollable-content">
            <div className="feedback-meter-box">
              <div className="meter-header">
                <span className="meter-label">Drafting Quality Index</span>
                <span className="meter-pct">{analysisResult.score}%</span>
              </div>
              <div className="skill-bar-bg">
                <div
                  className="skill-bar-fill"
                  style={{
                    width: `${analysisResult.score}%`,
                    backgroundColor: analysisResult.score >= 90 ? '#16a34a' : '#2563eb',
                  }}
                ></div>
              </div>
            </div>

            <div className="feedback-section">
              <h4 className="feedback-heading text-green">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                Identified Strengths
              </h4>
              <ul className="feedback-list">
                {analysisResult.strengths.map((s, idx) => (
                  <li key={idx} className="strength-item">{s}</li>
                ))}
              </ul>
            </div>

            <div className="feedback-section">
              <h4 className="feedback-heading text-amber">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                Recommended Improvements
              </h4>
              <ul className="feedback-list">
                {analysisResult.areasForImprovement.map((imp, idx) => (
                  <li key={idx} className="improvement-item">{imp}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function DraftingStudio() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [toastMessage, setToastMessage] = useState('')

  const caseParam = searchParams.get('case') || 'case-nda-101'
  const activeCase = MOCK_CASES.find((c) => c.id === caseParam) || MOCK_CASES[0]

  const handleCaseChange = (newCaseId) => {
    setSearchParams({ case: newCaseId })
  }

  const showToast = (msg) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(''), 3000)
  }

  const handleSaveDraft = () => {
    showToast('Draft successfully saved to your workspace.')
  }

  const handleExportText = (content) => {
    navigator.clipboard.writeText(content)
    showToast('Full legal document copied to clipboard!')
  }

  return (
    <div className="studio-layout">
      <Navbar />

      {/* Case Switcher Topbar */}
      <div className="case-selector-bar">
        <div className="case-selector-group">
          <label htmlFor="case-select" className="topbar-label">Select Simulation Case:</label>
          <select
            id="case-select"
            className="case-select-dropdown"
            value={activeCase.id}
            onChange={(e) => handleCaseChange(e.target.value)}
          >
            {MOCK_CASES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title} ({c.difficulty})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="studio-toast" role="alert">
          {toastMessage}
        </div>
      )}

      {/* Dynamic Keyed Workspace */}
      <StudioWorkspace
        key={activeCase.id}
        activeCase={activeCase}
        onSaveDraft={handleSaveDraft}
        onExportText={handleExportText}
        showToast={showToast}
      />
    </div>
  )
}

export default DraftingStudio
