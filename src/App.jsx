import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import CaseCatalog from './pages/CaseCatalog'
import DraftingStudio from './pages/DraftingStudio'
import DraftHistory from './pages/DraftHistory'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/cases" element={<CaseCatalog />} />
        <Route path="/draft" element={<DraftingStudio />} />
        <Route path="/history" element={<DraftHistory />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
