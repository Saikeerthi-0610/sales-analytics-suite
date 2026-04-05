import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import './SalesProfitChart.css'

const data = [
  { month: 'Jan 2023', sales: 50000, forecast: null },
  { month: 'Feb 2023', sales: 58000, forecast: null },
  { month: 'Mar 2023', sales: 62000, forecast: null },
  { month: 'Apr 2023', sales: 67000, forecast: null },
  { month: 'May 2023', sales: 48000, forecast: null },
  { month: 'Jun 2023', sales: 52000, forecast: null },
  { month: 'Jul 2023', sales: 63155, forecast: null },
  { month: 'Aug 2023', sales: 61000, forecast: null },
  { month: 'Sep 2023', sales: 54000, forecast: null },
  { month: 'Oct 2023', sales: 52000, forecast: null },
  { month: 'Nov 2023', sales: 58000, forecast: null },
  { month: 'Dec 2023', sales: 56000, forecast: null },
  { month: 'Jan 2024', sales: 60000, forecast: null },
  { month: 'Feb 2024', sales: 65000, forecast: null },
  { month: 'Mar 2024', sales: 50000, forecast: null },
  { month: 'Apr 2024', sales: 58000, forecast: null },
  { month: 'May 2024', sales: 60000, forecast: null },
  { month: 'Jun 2024', sales: 8000, forecast: null },
  { month: 'Jul 2024', sales: 5000, forecast: null },
  { month: 'Aug 2024', sales: null, forecast: 15000 },
  { month: 'Sep 2024', sales: null, forecast: 18000 },
  { month: 'Oct 2024', sales: null, forecast: 20000 }
]

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    const value = data.sales || data.forecast
    return (
      <motion.div 
        className="revenue-tooltip"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <p className="tooltip-month-label">{data.month}</p>
        <p className="tooltip-sales-value">sales : {value?.toFixed(2)}</p>
      </motion.div>
    )
  }
  return null
}

const SalesProfitChart = ({ data }) => {
  // Add forecast data to the end
  const chartData = [...data]
  if (chartData.length > 0) {
    const lastMonth = chartData[chartData.length - 1]
    const avgSales = chartData.reduce((sum, item) => sum + (item.sales || 0), 0) / chartData.length
    
    // Add 3 months of forecast
    for (let i = 1; i <= 3; i++) {
      chartData.push({
        month: `Forecast ${i}`,
        sales: null,
        forecast: avgSales * (1 + (i * 0.05))
      })
    }
  }

  return (
    <motion.div 
      className="chart-card revenue-chart-card"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="chart-header">
        <div>
          <h3 className="chart-title">Revenue Trend & Forecast</h3>
          <p className="chart-subtitle">Monthly performance with 3-month predictive modeling</p>
        </div>
        <div className="chart-legend">
          <div className="legend-item">
            <div className="legend-dot actual"></div>
            <span>ACTUAL</span>
          </div>
          <div className="legend-item">
            <div className="legend-dot forecast"></div>
            <span>FORECAST</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis 
            dataKey="month" 
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            stroke="#e5e7eb"
            axisLine={false}
            tickLine={false}
          />
          <YAxis 
            tick={{ fontSize: 11, fill: '#9ca3af' }}
            stroke="#e5e7eb"
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#3b82f6', strokeWidth: 1, strokeDasharray: '5 5' }} />
          <Area 
            type="monotone" 
            dataKey="sales" 
            stroke="#3b82f6" 
            strokeWidth={2.5}
            fill="url(#colorSales)"
            dot={false}
            activeDot={{ r: 5, fill: '#3b82f6', strokeWidth: 2, stroke: '#fff' }}
            animationDuration={1500}
            animationEasing="ease-in-out"
          />
          <Line 
            type="monotone" 
            dataKey="forecast" 
            stroke="#93c5fd" 
            strokeWidth={2.5}
            strokeDasharray="5 5"
            dot={false}
            activeDot={{ r: 5, fill: '#93c5fd', strokeWidth: 2, stroke: '#fff' }}
            animationDuration={1500}
            animationEasing="ease-in-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}

export default SalesProfitChart
