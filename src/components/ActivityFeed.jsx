import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, TrendingUp, AlertCircle, CheckCircle, Brain } from 'lucide-react'
import './ActivityFeed.css'

const activities = [
  {
    icon: Brain,
    title: 'AI Insight Generated',
    description: 'Electronics category shows 42% revenue contribution',
    time: '2 min ago',
    type: 'info'
  },
  {
    icon: TrendingUp,
    title: 'Sales Spike Detected',
    description: 'West region experiencing 15% YoY growth',
    time: '5 min ago',
    type: 'success'
  },
  {
    icon: AlertCircle,
    title: 'Attention Required',
    description: 'South region profit margin below target',
    time: '12 min ago',
    type: 'warning'
  },
  {
    icon: CheckCircle,
    title: 'Goal Achieved',
    description: 'Monthly revenue target reached',
    time: '1 hour ago',
    type: 'success'
  },
  {
    icon: Zap,
    title: 'Real-time Update',
    description: 'New order from Gold-tier customer',
    time: '2 hours ago',
    type: 'info'
  }
]

const ActivityFeed = () => {
  const [visibleActivities, setVisibleActivities] = useState([])

  useEffect(() => {
    activities.forEach((_, index) => {
      setTimeout(() => {
        setVisibleActivities(prev => [...prev, index])
      }, index * 200)
    })
  }, [])

  const getTypeColor = (type) => {
    switch(type) {
      case 'success': return '#10b981'
      case 'warning': return '#f59e0b'
      case 'info': return '#667eea'
      default: return '#6b7280'
    }
  }

  return (
    <motion.div 
      className="activity-feed"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
    >
      <div className="feed-header">
        <h3 className="feed-title">AI Activity Feed</h3>
        <span className="live-indicator">
          <span className="pulse-dot"></span>
          Live
        </span>
      </div>

      <div className="activities-list">
        <AnimatePresence>
          {activities.map((activity, index) => (
            visibleActivities.includes(index) && (
              <motion.div
                key={index}
                className="activity-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <div 
                  className="activity-icon"
                  style={{ backgroundColor: `${getTypeColor(activity.type)}15` }}
                >
                  <activity.icon size={16} style={{ color: getTypeColor(activity.type) }} />
                </div>
                <div className="activity-content">
                  <p className="activity-title">{activity.title}</p>
                  <p className="activity-description">{activity.description}</p>
                  <span className="activity-time">{activity.time}</span>
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default ActivityFeed
