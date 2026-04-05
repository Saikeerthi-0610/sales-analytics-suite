import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, MapPin, Users, Calendar, AlertTriangle, Package, Archive, Tag, Target, LineChart } from 'lucide-react'
import './BusinessInsights.css'

const insights = [
  {
    number: '01',
    title: 'High-Value Electronics',
    description: 'Electronics contribute to 42% of total revenue but have a lower profit margin (19%) compared to Office Supplies (28%).',
    icon: TrendingUp,
    color: '#3b82f6'
  },
  {
    number: '02',
    title: 'Regional Growth',
    description: 'The West region shows a 15% YoY growth, primarily driven by the Furniture category during Q3.',
    icon: MapPin,
    color: '#10b981'
  },
  {
    number: '03',
    title: 'Customer Loyalty',
    description: 'Top 10% of customers generate 35% of total revenue, suggesting a high potential for a loyalty program.',
    icon: Users,
    color: '#8b5cf6'
  },
  {
    number: '04',
    title: 'Seasonal Trends',
    description: 'Sales peak consistently in November and December, likely due to holiday shopping and year-end clearances.',
    icon: Calendar,
    color: '#f59e0b'
  },
  {
    number: '05',
    title: 'Profitability Leak',
    description: 'The South region has the highest sales volume but the lowest profit margin due to high shipping costs.',
    icon: AlertTriangle,
    color: '#ef4444'
  },
  {
    number: '06',
    title: 'Product Performance',
    description: 'Smartphones are the top-selling product, but Laptops generate 2x more profit per unit sold.',
    icon: Package,
    color: '#06b6d4'
  },
  {
    number: '07',
    title: 'Inventory Optimization',
    description: 'Office Supplies have the highest turnover rate, indicating a need for more frequent stock replenishment.',
    icon: Archive,
    color: '#ec4899'
  },
  {
    number: '08',
    title: 'Discount Impact',
    description: 'Orders with >20% discount show a significant drop in profit margin without a proportional increase in volume.',
    icon: Tag,
    color: '#f97316'
  },
  {
    number: '09',
    title: 'Segment Opportunity',
    description: 'Gold-tier customers have the highest churn rate; targeted re-engagement campaigns are recommended.',
    icon: Target,
    color: '#14b8a6'
  },
  {
    number: '10',
    title: 'Forecasting',
    description: 'Based on current trends, Q1 2025 revenue is projected to grow by 8% compared to Q1 2024.',
    icon: LineChart,
    color: '#6366f1'
  }
]

const BusinessInsights = () => {
  return (
    <motion.div 
      className="business-insights"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="insights-grid">
        {insights.map((insight, index) => (
          <InsightCard 
            key={insight.number}
            insight={insight}
            delay={index * 0.08}
          />
        ))}
      </div>
    </motion.div>
  )
}

const InsightCard = ({ insight, delay }) => {
  const Icon = insight.icon

  return (
    <motion.div 
      className="insight-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)' }}
    >
      <div className="insight-header">
        <motion.div 
          className="insight-number"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: delay + 0.2, type: 'spring', stiffness: 200 }}
        >
          {insight.number}
        </motion.div>
        <motion.div 
          className="insight-icon-wrapper"
          style={{ backgroundColor: `${insight.color}15` }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: 'spring', stiffness: 300 }}
        >
          <Icon size={32} style={{ color: insight.color }} />
        </motion.div>
      </div>
      
      <motion.h3 
        className="insight-title"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.3 }}
      >
        {insight.title}
      </motion.h3>
      
      <motion.p 
        className="insight-description"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.4 }}
      >
        {insight.description}
      </motion.p>
    </motion.div>
  )
}

export default BusinessInsights
