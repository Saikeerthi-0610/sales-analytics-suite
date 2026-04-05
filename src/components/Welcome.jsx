import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, Shield, Code, ArrowRight, FileText } from 'lucide-react'
import './Welcome.css'

const Welcome = ({ user, onGetStarted }) => {
  const features = [
    {
      icon: BarChart3,
      title: 'Real-time Visuals',
      description: 'Interactive Recharts-powered dashboards with dynamic filtering.',
      color: '#3b82f6'
    },
    {
      icon: Shield,
      title: 'SQL Verified',
      description: 'Production-ready SQL queries for complex data modeling.',
      color: '#10b981'
    },
    {
      icon: Code,
      title: 'Python ETL',
      description: 'Automated data cleaning and feature engineering pipelines.',
      color: '#f59e0b'
    }
  ]

  return (
    <div className="welcome-page">
      <div className="welcome-page-background">
        <div className="gradient-orb welcome-orb-1"></div>
        <div className="gradient-orb welcome-orb-2"></div>
      </div>

      <motion.div 
        className="welcome-page-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        {/* Main Hero */}
        <motion.div 
          className="welcome-page-hero"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.h1 
            className="welcome-page-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Master Your Sales
          </motion.h1>

          <motion.h2 
            className="welcome-page-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            With Data Intelligence
          </motion.h2>

          <motion.p 
            className="welcome-page-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            A comprehensive end-to-end analytics suite featuring automated data<br />
            pipelines, SQL modeling, and interactive business intelligence<br />
            visualizations.
          </motion.p>

          <motion.div 
            className="welcome-page-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <motion.button
              className="launch-dashboard-button"
              onClick={onGetStarted}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Launch Dashboard
              <ArrowRight size={18} />
            </motion.button>

            <motion.button
              className="view-docs-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Documentation
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          className="welcome-features-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="welcome-feature-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div 
                className="welcome-feature-icon"
                style={{ color: feature.color }}
              >
                <feature.icon size={24} />
              </div>
              <h3 className="welcome-feature-title">{feature.title}</h3>
              <p className="welcome-feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  )
}

export default Welcome
