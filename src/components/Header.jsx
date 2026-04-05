import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, Download, ChevronDown, LogOut, User, Search } from 'lucide-react'
import './Header.css'

const Header = ({ activePage, selectedRegion, setSelectedRegion, selectedCategory, setSelectedCategory, searchTerm, setSearchTerm, user, onLogout }) => {
  
  const getPageTitle = () => {
    switch(activePage) {
      case 'Dashboard':
        return { title: 'Performance Overview', subtitle: 'Monitoring key metrics and sales velocity across all channels.' }
      case 'Data Explorer':
        return { title: 'Raw Data Explorer', subtitle: 'Exploring granular transaction details and shipping logs.' }
      case 'Python Logic':
        return { title: 'Data Preprocessing (Python)', subtitle: 'Real-time data tracking and predictive analytics' }
      case 'SQL Queries':
        return { title: 'Advanced SQL Analysis', subtitle: 'Real-time data tracking and predictive analytics' }
      case 'Business Insights':
        return { title: 'Strategic Business Insights', subtitle: 'Real-time data tracking and predictive analytics' }
      default:
        return { title: 'Performance Overview', subtitle: 'Monitoring key metrics and sales velocity across all channels.' }
    }
  }

  const pageInfo = getPageTitle()
  const [showRegionDropdown, setShowRegionDropdown] = useState(false)
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false)
  
  const regionRef = useRef(null)
  const categoryRef = useRef(null)

  const regions = ['All Regions', 'North', 'South', 'East', 'West', 'Central']
  const categories = ['All Categories', 'Electronics', 'Furniture', 'Office Supplies', 'Clothing']

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (regionRef.current && !regionRef.current.contains(event.target)) {
        setShowRegionDropdown(false)
      }
      if (categoryRef.current && !categoryRef.current.contains(event.target)) {
        setShowCategoryDropdown(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  return (
    <motion.div 
      className="header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="header-content">
        <div className="header-title-section">
          <h1 className="header-title">{pageInfo.title}</h1>
          <p className="header-subtitle">{pageInfo.subtitle}</p>
        </div>

        <div className="header-actions">
          <div className="search-box">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search orders, products..." 
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button 
                className="clear-search"
                onClick={() => setSearchTerm('')}
                title="Clear search"
              >
                ×
              </button>
            )}
          </div>

          <div className="dropdown-container" ref={regionRef}>
            <motion.button 
              className="filter-button"
              onClick={() => {
                setShowRegionDropdown(!showRegionDropdown)
                setShowCategoryDropdown(false)
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Filter size={14} />
              {selectedRegion}
              <ChevronDown size={14} />
            </motion.button>
            
            <AnimatePresence>
              {showRegionDropdown && (
                <motion.div 
                  className="dropdown-menu"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {regions.map((region) => (
                    <motion.div
                      key={region}
                      className={`dropdown-item ${selectedRegion === region ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedRegion(region)
                        setShowRegionDropdown(false)
                      }}
                      whileHover={{ backgroundColor: '#f3f4f6' }}
                    >
                      {region}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button 
            className="export-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download size={16} />
            Export
          </motion.button>

          <div className="user-menu">
            <motion.div 
              className="user-avatar"
              whileHover={{ scale: 1.05 }}
            >
              <User size={16} />
            </motion.div>
            <motion.button 
              className="logout-button"
              onClick={onLogout}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              title="Logout"
            >
              <LogOut size={16} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Header
