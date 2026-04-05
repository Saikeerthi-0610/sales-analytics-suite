import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import './CategoryChart.css'

const data = [
  { name: 'Consumer', value: 323570.73, color: '#10b981' },
  { name: 'Corporate', value: 280450, color: '#3b82f6' },
  { name: 'Home Office', value: 195230, color: '#f59e0b' }
]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <motion.div 
        className="segment-tooltip"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <p className="tooltip-segment-name" style={{ color: payload[0].payload.color }}>
          {payload[0].name} : {payload[0].value.toFixed(2)}
        </p>
      </motion.div>
    )
  }
  return null
}

const CategoryChart = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <motion.div 
      className="chart-card segment-chart-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="segment-header">
        <h3 className="segment-title">Customer Segments</h3>
        <p className="segment-subtitle">Revenue distribution by buyer type</p>
      </div>
      
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            paddingAngle={3}
            dataKey="value"
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            animationBegin={0}
            animationDuration={1000}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell 
                key={`cell-${index}`} 
                fill={entry.color}
                opacity={activeIndex === null || activeIndex === index ? 1 : 0.6}
                style={{ 
                  filter: activeIndex === index ? 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' : 'none',
                  transition: 'all 0.3s ease'
                }}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <div className="segment-legend">
        {data.map((item, index) => (
          <motion.div 
            key={item.name}
            className="segment-legend-item"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <div className="segment-legend-dot" style={{ backgroundColor: item.color }}></div>
            <span className="segment-legend-label">{item.name}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default CategoryChart
