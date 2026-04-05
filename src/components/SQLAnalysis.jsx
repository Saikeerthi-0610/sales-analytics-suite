import React from 'react'
import { motion } from 'framer-motion'
import { Copy, Activity } from 'lucide-react'
import './SQLAnalysis.css'

const daxMeasures = [
  {
    label: 'TOTAL SALES',
    formula: 'Total Sales = SUM(Sales[Amount])'
  },
  {
    label: 'YOY GROWTH %',
    formula: 'YoY Growth = DIVIDE([Total Sales] - [Sales (Y)], [Sales (Y)])'
  },
  {
    label: 'PROFIT MARGIN %',
    formula: 'Margin % = DIVIDE(SUM(Sales[Profit]), [Total Sales])'
  },
  {
    label: 'ROLLING 3M AVG',
    formula: 'RM Rolling = AVERAGE(DATESINPERIOD(Calendar[Date], LASTDATE(Calendar[Date]), -3, MONTH))'
  }
]

const sqlQueries = [
  {
    title: 'Cohort Analysis: Customer Retention',
    query: `WITH FirstPurchase AS (
  SELECT
    customer_id,
    MIN(DATE_TRUNC('month', order_date)) as cohort_month
  FROM sales_data
  GROUP BY 1
),
SELECT
  f.cohort_month,
  DATE_TRUNC('month', s.order_date) as activity_month,
  COUNT(DISTINCT s.customer_id) as active_users
FROM FirstPurchase f
JOIN sales_data s ON f.customer_id = s.customer_id
GROUP BY 1, 2
ORDER BY 1, 2;`
  },
  {
    title: 'Pareto Analysis (80/20 Rule)',
    query: `WITH ProductSales AS (
  SELECT
    product_name,
    SUM(sales) as revenue
  FROM Sales_data
  GROUP BY 1
),
WithTotal AS (
  SELECT
    product_name,
    revenue,
    SUM(revenue) OVER (ORDER BY revenue DESC) as cumulative_revenue,
    SUM(revenue) OVER () as total_revenue
  FROM ProductSales
)
SELECT
  product_name,
  revenue,
  (cumulative_revenue / total_revenue) * 100 as pct_of_total
FROM RunningTotal
WHERE (cumulative_revenue / total_revenue) <= 0.80;`
  }
]

const SQLAnalysis = () => {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <motion.div 
      className="sql-analysis"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Power BI DAX Measures Section */}
      <motion.div 
        className="dax-measures-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="dax-header">
          <h2 className="dax-title">Power BI DAX Measures</h2>
          <p className="dax-subtitle">Essential formulas for building dynamic Power BI reports. Copy these into your DAX editor.</p>
        </div>
        
        <div className="dax-grid">
          {daxMeasures.map((measure, index) => (
            <motion.div
              key={index}
              className="dax-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="dax-label">{measure.label}</div>
              <div className="dax-formula">{measure.formula}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* SQL Queries Section */}
      <div className="sql-queries-container">
        {sqlQueries.map((item, index) => (
          <motion.div
            key={index}
            className="sql-query-block"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.15 }}
          >
            <div className="query-header">
              <div className="query-title-section">
                <div className="query-icon-wrapper">
                  <Activity size={16} />
                </div>
                <h3 className="query-title">{item.title}</h3>
              </div>
              <button 
                className="copy-button"
                onClick={() => copyToClipboard(item.query)}
                title="Copy query"
              >
                <Copy size={14} />
                COPY QUERY
              </button>
            </div>
            
            <div className="query-editor">
              <pre className="query-code">
                <code>{item.query}</code>
              </pre>
            </div>

            <div className="query-footer">
              <div className="status-indicator">
                <span className="status-dot"></span>
                Live Sync Active
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default SQLAnalysis
