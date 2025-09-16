import { Routes, Route } from 'react-router-dom'
import { AppProvider } from './contexts/AppContext'
import Dashboard from './pages/Dashboard'
import Editor from './pages/Editor'
import Analytics from './pages/Analytics'
import Landing from './pages/Landing'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-bg text-dark-text">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/editor/:projectId?" element={<Editor />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App