import { useState, useEffect } from 'react'
import BrokerageDashboard from './components/BrokerageDashboard'
import MarketAnalytics from './components/MarketAnalytics'
import LoadingSpinner from './components/LoadingSpinner'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('brokerage')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  const handlePageChange = (page) => {
    setIsLoading(true)
    setTimeout(() => {
      setCurrentPage(page)
      setIsLoading(false)
    }, 500)
  }

  if (isLoading) {
    return (
      <div className="app">
        <LoadingSpinner />
      </div>
    )
  }

  return (
    <div className="app">
      <nav className="nav-tabs">
        <button 
          className={currentPage === 'brokerage' ? 'active' : ''}
          onClick={() => handlePageChange('brokerage')}
        >
          🏢 Brokerage Dashboard
        </button>
        <button 
          className={currentPage === 'market' ? 'active' : ''}
          onClick={() => handlePageChange('market')}
        >
          📊 Market Analytics
        </button>
      </nav>
      
      {currentPage === 'brokerage' && <BrokerageDashboard />}
      {currentPage === 'market' && <MarketAnalytics />}
    </div>
  )
}

export default App