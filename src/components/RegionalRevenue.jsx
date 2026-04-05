import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import './RegionalRevenue.css'

const data = [
  { region: 'East', value: 87530 },
  { region: 'South', value: 82456 },
  { region: 'Central', value: 87530 },
  { region: 'West', value: 65432 },
  { region: 'North', value: 78945 }
]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <motion.div 
        className="bar-tooltip"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <p className="tooltip-region">{payload[0].payload.region}</p>
        <p className="tooltip-bar-value">value: {payload[0].value.toLocaleString()}</p>
      </motion.div>
    )
  }
  return null
}

const RegionalRevenue = ({ selectedRegion }) => {
  const filteredData = selectedRegion === 'All Regions' 
    ? data 
    : data.filter(item => item.region === selectedRegion)

  return (
    <motion.div 
      className="chart-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <h3 className="chart-title">Regional Revenue</h3>
      
      <ResponsiveContainer width="100%" height={280}>
        <BarChart 
          data={filteredData} 
          layout="vertical"
          margin={{ top: 20, right: 30, left: 60, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11, fill: '#9ca3af' }} stroke="#e5e7eb" />
          <YAxis 
            type="category" 
            dataKey="region" 
            tick={{ fontSize: 12, fill: '#374151' }} 
            stroke="#e5e7eb"
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }} />
          <Bar 
            dataKey="value" 
            fill="#3b82f6" 
            radius={[0, 8, 8, 0]}
            animationDuration={1200}
            animationEasing="ease-out"
          />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

export default RegionalRevenue
