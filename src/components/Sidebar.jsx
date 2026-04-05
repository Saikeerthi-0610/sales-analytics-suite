import React from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, Code, Database, Lightbulb, TrendingUp } from 'lucide-react'
import './Sidebar.css'

const Sidebar = ({ activePage, setActivePage }) => {

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Database, label: 'Data Explorer' },
    { icon: Code, label: 'Python Logic' },
    { icon: Database, label: 'SQL Queries' },
    { icon: Lightbulb, label: 'Business Insights' }
  ]

  return (
    <motion.div 
      className="sidebar"
      initial={{ x: -240 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="sidebar-header">
        <div className="logo-icon-wrapper">
          <TrendingUp className="logo-icon" />
        </div>
        <div>
          <h2 className="logo-title">SalesInsight</h2>
          <p className="logo-subtitle">ANALYTICS SUITE</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.label}
            className={`nav-item ${activePage === item.label ? 'active' : ''}`}
            onClick={() => setActivePage(item.label)}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </motion.div>
        ))}
      </nav>
    </motion.div>
  )
}

export default Sidebar
