import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, ShoppingCart, Users } from 'lucide-react'
import './MetricsCards.css'

const AnimatedCounter = ({ end, duration = 2000, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime
    let animationFrame

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / duration, 1)
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4)
      const currentCount = Math.floor(easeOutQuart * end)
      
      setCount(currentCount)

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [end, duration])

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>
}

const MetricsCards = ({ metrics }) => {
  const metricsConfig = [
    {
      icon: DollarSign,
      label: 'REVENUE',
      value: Math.round(metrics.revenue / 1000),
      prefix: '$',
      suffix: 'k',
      change: '+12.5%',
      positive: true,
      color: '#3b82f6'
    },
    {
      icon: TrendingUp,
      label: 'NET PROFIT',
      value: Math.round(metrics.profit / 1000),
      prefix: '$',
      suffix: 'k',
      change: '+8.2%',
      positive: true,
      color: '#10b981'
    },
    {
      icon: ShoppingCart,
      label: 'ORDERS',
      value: metrics.orders,
      change: '+14.1%',
      positive: true,
      color: '#f59e0b'
    },
    {
      icon: Users,
      label: 'AVG. MARGIN',
      value: Math.round(metrics.margin * 10) / 10,
      suffix: '%',
      change: metrics.margin > 10 ? '+1.2%' : '-1.2%',
      positive: metrics.margin > 10,
      color: '#8b5cf6'
    }
  ]

  return (
    <div className="metrics-grid">
      {metricsConfig.map((metric, index) => (
        <motion.div
          key={metric.label}
          className="metric-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.4 }}
        >
          <div className="metric-header">
            <div 
              className="metric-icon"
              style={{ color: metric.color }}
            >
              <metric.icon size={20} />
            </div>
            <div 
              className={`metric-change ${metric.positive ? 'positive' : 'negative'}`}
            >
              {metric.change}
            </div>
          </div>
          <p className="metric-label">{metric.label}</p>
          <h3 className="metric-value">
            <AnimatedCounter 
              end={metric.value} 
              prefix={metric.prefix || ''} 
              suffix={metric.suffix || ''}
            />
          </h3>
        </motion.div>
      ))}
    </div>
  )
}

export default MetricsCards
