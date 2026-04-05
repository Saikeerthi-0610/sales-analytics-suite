import React from 'react'
import { motion } from 'framer-motion'
import './TopProducts.css'

const products = [
  { rank: 1, name: 'Sofa', profit: 83360, sales: 28872.24 },
  { rank: 2, name: 'Stapler', profit: 56150, sales: 25788.35 },
  { rank: 3, name: 'Smartphone', profit: 54435, sales: 25587.92 },
  { rank: 4, name: 'Sneakers', profit: 52139, sales: 25382.13 },
  { rank: 5, name: 'Headphones', profit: 51128, sales: 24961.71 }
]

const TopProducts = () => {
  return (
    <motion.div 
      className="chart-card"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
    >
      <h3 className="chart-title">Top 5 Products by Sales</h3>
      
      <div className="products-list">
        {products.map((product, index) => (
          <motion.div
            key={product.rank}
            className="product-item"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + index * 0.1 }}
            whileHover={{ x: 4, backgroundColor: '#f9fafb' }}
          >
            <div className="product-info">
              <motion.div 
                className="product-rank"
                whileHover={{ scale: 1.1 }}
              >
                {product.rank}
              </motion.div>
              <div className="product-details">
                <p className="product-name">{product.name}</p>
                <p className="product-profit">Profit: ${product.profit.toLocaleString()}</p>
              </div>
            </div>
            <div className="product-sales">
              <p className="sales-value">${product.sales.toLocaleString()}</p>
              <motion.div 
                className="sales-bar"
                initial={{ width: 0 }}
                animate={{ width: `${(product.sales / products[0].sales) * 100}%` }}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.8, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default TopProducts
