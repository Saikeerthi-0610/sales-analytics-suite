import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './DataExplorer.css'

const DataExplorer = ({ data }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const displayData = data.slice(0, 15)

  return (
    <motion.div 
      className="data-explorer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="data-table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ORDER ID</th>
              <th>CUSTOMER</th>
              <th>PRODUCT</th>
              <th>REGION</th>
              <th>SALES</th>
              <th>PROFIT</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {displayData.map((row, index) => (
              <motion.tr
                key={row.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <td className="order-id">{row.id}</td>
                <td className="customer-cell">
                  <span className="customer-avatar">{row.customer.split(' ').map(n => n[0]).join('')}</span>
                  {row.customer}
                </td>
                <td>{row.product}</td>
                <td className="region-cell">{row.region.toUpperCase()}</td>
                <td className="sales-cell">${row.sales.toFixed(2)}</td>
                <td className={`profit-cell ${row.profit < 0 ? 'negative' : 'positive'}`}>
                  ${Math.abs(row.profit).toFixed(2)}
                </td>
                <td className="status-cell">
                  <span className="status-badge">● {row.status}</span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="table-footer">
        <p className="records-info">Showing top {displayData.length} of {data.length} records</p>
        <div className="pagination">
          <button className="pagination-btn">Prev</button>
          <button className="pagination-btn">Next</button>
        </div>
      </div>
    </motion.div>
  )
}

export default DataExplorer
