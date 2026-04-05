import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import './PythonPreprocessing.css'

const pythonCode = `import pandas as pd
import numpy as np

# 1. Load Dataset
df = pd.read_csv('raw_sales_data.csv')

# 2. Data Cleaning
# Remove duplicates
df.drop_duplicates(inplace=True)

# Handle missing values
df['Sales'] = df['Sales'].fillna(df['Sales'].median())
df['Profit'] = df['Profit'].fillna(0)

# Convert Date to datetime object
df['Order Date'] = pd.to_datetime(df['Order Date'])

# 3. Feature Engineering
# Calculate Profit Margin
df['Profit Margin'] = (df['Profit'] / df['Sales']) * 100

# Extract Year and Month
df['Year'] = df['Order Date'].dt.year
df['Month'] = df['Order Date'].dt.month_name()

# Customer Segmentation (RFM - simple version)
# Segmenting based on total spend
def segment_customer(spend):
    if spend > 5000: return 'Platinum'
    elif spend > 2000: return 'Gold'
    else: return 'Silver'

customer_spend = df.groupby('Customer Name')['Sales'].sum().reset_index()
customer_spend['Segment'] = customer_spend['Sales'].apply(segment_customer)
df = df.merge(customer_spend[['Customer Name', 'Segment']], on='Customer Name')

# 4. Export Cleaned Data
df.to_csv('cleaned_sales_data.csv', index=False)
print('Data Preprocessing Complete. Exported to cleaned_sales_data.csv')`

const PythonPreprocessing = () => {
  const [displayedCode, setDisplayedCode] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (currentIndex < pythonCode.length) {
      const timeout = setTimeout(() => {
        setDisplayedCode(pythonCode.slice(0, currentIndex + 1))
        setCurrentIndex(currentIndex + 1)
      }, 10)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex])

  return (
    <motion.div 
      className="python-preprocessing"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="code-editor"
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="editor-header">
          <div className="editor-controls">
            <span className="control-dot red"></span>
            <span className="control-dot yellow"></span>
            <span className="control-dot green"></span>
          </div>
          <div className="editor-filename">data_preprocessing.py</div>
        </div>
        
        <div className="editor-content">
          <SyntaxHighlighter
            language="python"
            style={vscDarkPlus}
            showLineNumbers={true}
            customStyle={{
              margin: 0,
              padding: '24px',
              background: 'transparent',
              fontSize: '14px',
              lineHeight: '1.6'
            }}
            lineNumberStyle={{
              minWidth: '3em',
              paddingRight: '1em',
              color: '#6b7280',
              userSelect: 'none'
            }}
          >
            {displayedCode}
          </SyntaxHighlighter>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default PythonPreprocessing
