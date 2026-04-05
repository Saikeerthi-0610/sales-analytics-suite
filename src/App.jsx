import React, { useState, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import MetricsCards from './components/MetricsCards'
import SalesProfitChart from './components/SalesProfitChart'
import CategoryChart from './components/CategoryChart'
import DataExplorer from './components/DataExplorer'
import PythonPreprocessing from './components/PythonPreprocessing'
import SQLAnalysis from './components/SQLAnalysis'
import BusinessInsights from './components/BusinessInsights'
import Login from './components/Login'
import Welcome from './components/Welcome'
import { salesData, filterData, calculateMetrics, getSegmentDistribution, generateMonthlyData } from './data/salesData'
import './App.css'

function App() {
  const [selectedRegion, setSelectedRegion] = useState('All Regions')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [searchTerm, setSearchTerm] = useState('')
  const [activePage, setActivePage] = useState('Dashboard')
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showWelcome, setShowWelcome] = useState(false)

  // Filter data based on search, region, and category
  const filteredData = useMemo(() => {
    return filterData(salesData, searchTerm, selectedRegion, selectedCategory)
  }, [searchTerm, selectedRegion, selectedCategory])

  // Calculate metrics from filtered data
  const metrics = useMemo(() => {
    return calculateMetrics(filteredData)
  }, [filteredData])

  // Get segment distribution
  const segmentData = useMemo(() => {
    return getSegmentDistribution(filteredData)
  }, [filteredData])

  // Generate monthly chart data
  const monthlyData = useMemo(() => {
    return generateMonthlyData(filteredData)
  }, [filteredData])

  // Check if user is already logged in (from localStorage)
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const hasSeenWelcome = localStorage.getItem('hasSeenWelcome')
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsAuthenticated(true)
      
      // Show welcome page only if user hasn't seen it in this session
      if (!hasSeenWelcome) {
        setShowWelcome(true)
      }
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    setIsAuthenticated(true)
    setShowWelcome(true)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleGetStarted = () => {
    setShowWelcome(false)
    localStorage.setItem('hasSeenWelcome', 'true')
  }

  const handleLogout = () => {
    setUser(null)
    setIsAuthenticated(false)
    setShowWelcome(false)
    localStorage.removeItem('user')
    localStorage.removeItem('hasSeenWelcome')
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />
  }

  if (showWelcome) {
    return <Welcome user={user} onGetStarted={handleGetStarted} />
  }

  const renderContent = () => {
    switch(activePage) {
      case 'Dashboard':
        return (
          <motion.div 
            className="dashboard-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {filteredData.length === 0 ? (
              <div style={{ 
                padding: '60px 20px', 
                textAlign: 'center',
                background: 'white',
                borderRadius: '12px',
                margin: '20px 0'
              }}>
                <h3 style={{ color: '#6b7280', marginBottom: '10px' }}>No data found</h3>
                <p style={{ color: '#9ca3af' }}>
                  Try adjusting your search term or filters. 
                  {(searchTerm || selectedRegion !== 'All Regions' || selectedCategory !== 'All Categories') && (
                    <button 
                      onClick={() => {
                        setSearchTerm('')
                        setSelectedRegion('All Regions')
                        setSelectedCategory('All Categories')
                      }}
                      style={{
                        marginLeft: '10px',
                        padding: '8px 16px',
                        background: '#2563eb',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer'
                      }}
                    >
                      Clear All Filters
                    </button>
                  )}
                </p>
              </div>
            ) : (
              <>
                <MetricsCards metrics={metrics} />
                <div className="charts-row">
                  <SalesProfitChart data={monthlyData} />
                  <CategoryChart data={segmentData} />
                </div>
              </>
            )}
          </motion.div>
        )
      case 'Data Explorer':
        return <DataExplorer data={filteredData} />
      case 'Python Logic':
        return <PythonPreprocessing />
      case 'SQL Queries':
        return <SQLAnalysis />
      case 'Business Insights':
        return <BusinessInsights />
      default:
        return null
    }
  }

  return (
    <div className="app">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="main-content">
        <Header 
          activePage={activePage}
          selectedRegion={selectedRegion}
          setSelectedRegion={setSelectedRegion}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          user={user}
          onLogout={handleLogout}
        />
        {renderContent()}
      </div>
    </div>
  )
}

export default App
