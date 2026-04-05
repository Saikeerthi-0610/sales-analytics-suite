// Comprehensive sales data for dynamic filtering
export const salesData = [
  // Electronics - North
  { id: 'CA-2024-108787', customer: 'Susan Thompson', product: 'Canon imageCLASS', category: 'Electronics', region: 'North', sales: 738.21, profit: 96.06, status: 'Shipped', date: '2024-01-15', segment: 'Consumer' },
  { id: 'CA-2024-108549', customer: 'David Taylor', product: 'Google Pixel 8', category: 'Electronics', region: 'North', sales: 755.84, profit: 60.29, status: 'Shipped', date: '2024-02-20', segment: 'Consumer' },
  { id: 'CA-2024-108966', customer: 'Barbara Harris', product: 'Sony WH-1000XM5', category: 'Electronics', region: 'North', sales: 835.88, profit: 88.38, status: 'Shipped', date: '2024-03-10', segment: 'Corporate' },
  { id: 'CA-2024-109001', customer: 'John Smith', product: 'Office Chair', category: 'Furniture', region: 'North', sales: 450.00, profit: 85.00, status: 'Shipped', date: '2024-01-12', segment: 'Corporate' },
  { id: 'CA-2024-109010', customer: 'Alice Cooper', product: 'Toy Cars Set', category: 'Office Supplies', region: 'North', sales: 45.99, profit: 12.50, status: 'Shipped', date: '2024-02-10', segment: 'Consumer' },
  { id: 'CA-2024-109011', customer: 'Bob Wilson', product: 'Model Cars Collection', category: 'Office Supplies', region: 'North', sales: 89.99, profit: 25.00, status: 'Shipped', date: '2024-03-05', segment: 'Consumer' },
  
  // Furniture - South
  { id: 'CA-2024-108175', customer: 'Linda Jackson', product: 'Kallax Shelf', category: 'Furniture', region: 'South', sales: 593.21, profit: -9.34, status: 'Shipped', date: '2024-01-25', segment: 'Home Office' },
  { id: 'CA-2024-108451', customer: 'Richard Martin', product: 'Herman Miller Aeron', category: 'Furniture', region: 'South', sales: 1431.95, profit: 272.66, status: 'Shipped', date: '2024-02-14', segment: 'Corporate' },
  { id: 'CA-2024-108970', customer: 'Sarah Miller', product: 'Desk Lamp', category: 'Furniture', region: 'South', sales: 90.00, profit: -4.15, status: 'Shipped', date: '2024-03-05', segment: 'Consumer' },
  { id: 'CA-2024-109002', customer: 'Mary Johnson', product: 'Laptop Stand', category: 'Electronics', region: 'South', sales: 125.50, profit: 35.20, status: 'Shipped', date: '2024-02-08', segment: 'Home Office' },
  
  // Office Supplies - Central
  { id: 'CA-2024-101146', customer: 'Michael Brown', product: 'Markers', category: 'Office Supplies', region: 'Central', sales: 300.37, profit: 73.71, status: 'Shipped', date: '2024-01-18', segment: 'Consumer' },
  { id: 'CA-2024-108134', customer: 'Susan Thompson', product: 'Bubble Mailer', category: 'Office Supplies', region: 'Central', sales: 294.16, profit: 29.45, status: 'Shipped', date: '2024-02-22', segment: 'Corporate' },
  { id: 'CA-2024-108867', customer: 'Emily Davis', product: 'Plastic Bin', category: 'Office Supplies', region: 'Central', sales: 1127.70, profit: 131.97, status: 'Shipped', date: '2024-03-12', segment: 'Home Office' },
  { id: 'CA-2024-108883', customer: 'Linda Jackson', product: 'Wall Art', category: 'Office Supplies', region: 'Central', sales: 1435.41, profit: 115.44, status: 'Shipped', date: '2024-01-30', segment: 'Consumer' },
  { id: 'CA-2024-109005', customer: 'James Davis', product: 'Monitor', category: 'Electronics', region: 'Central', sales: 899.99, profit: 180.00, status: 'Shipped', date: '2024-02-15', segment: 'Corporate' },
  { id: 'CA-2024-109012', customer: 'Carol White', product: 'RC Cars', category: 'Office Supplies', region: 'Central', sales: 129.99, profit: 35.00, status: 'Shipped', date: '2024-01-20', segment: 'Consumer' },
  
  // Clothing - East
  { id: 'CA-2024-102657', customer: 'Thomas Moore', product: 'Leather Boots', category: 'Clothing', region: 'East', sales: 253.26, profit: 18.57, status: 'Shipped', date: '2024-02-05', segment: 'Consumer' },
  { id: 'CA-2024-108351', customer: 'Emily Davis', product: 'Curtains', category: 'Clothing', region: 'East', sales: 1011.57, profit: 191.65, status: 'Shipped', date: '2024-03-08', segment: 'Corporate' },
  { id: 'CA-2024-108816', customer: 'Jessica Anderson', product: 'Wool Coat', category: 'Clothing', region: 'East', sales: 258.50, profit: -13.22, status: 'Shipped', date: '2024-01-22', segment: 'Home Office' },
  { id: 'CA-2024-109003', customer: 'Robert Williams', product: 'Printer Paper', category: 'Office Supplies', region: 'East', sales: 89.99, profit: 22.50, status: 'Shipped', date: '2024-03-01', segment: 'Consumer' },
  
  // Electronics - West
  { id: 'CA-2024-108862', customer: 'Michael Brown', product: 'Hoodie', category: 'Electronics', region: 'West', sales: 713.02, profit: -65.55, status: 'Shipped', date: '2024-02-18', segment: 'Consumer' },
  { id: 'CA-2024-108957', customer: 'Chris Wilson', product: 'Canon imageCLASS', category: 'Electronics', region: 'West', sales: 831.84, profit: 142.82, status: 'Shipped', date: '2024-03-15', segment: 'Corporate' },
  { id: 'CA-2024-109004', customer: 'Patricia Brown', product: 'Business Suit', category: 'Clothing', region: 'West', sales: 599.00, profit: 120.00, status: 'Shipped', date: '2024-01-28', segment: 'Corporate' },
  
  // Additional diverse products
  { id: 'CA-2024-109020', customer: 'David Lee', product: 'iPhone 15 Pro', category: 'Electronics', region: 'North', sales: 1299.00, profit: 350.00, status: 'Shipped', date: '2024-01-05', segment: 'Consumer' },
  { id: 'CA-2024-109021', customer: 'Sarah Johnson', product: 'MacBook Air', category: 'Electronics', region: 'South', sales: 1499.00, profit: 400.00, status: 'Shipped', date: '2024-02-12', segment: 'Corporate' },
  { id: 'CA-2024-109022', customer: 'Mike Brown', product: 'Standing Desk', category: 'Furniture', region: 'Central', sales: 799.00, profit: 180.00, status: 'Shipped', date: '2024-03-18', segment: 'Home Office' },
  { id: 'CA-2024-109023', customer: 'Lisa Anderson', product: 'Ergonomic Mouse', category: 'Electronics', region: 'East', sales: 79.99, profit: 25.00, status: 'Shipped', date: '2024-01-28', segment: 'Consumer' },
  { id: 'CA-2024-109024', customer: 'Tom Wilson', product: 'Wireless Keyboard', category: 'Electronics', region: 'West', sales: 129.99, profit: 40.00, status: 'Shipped', date: '2024-02-25', segment: 'Corporate' },
  { id: 'CA-2024-109025', customer: 'Emma Davis', product: 'Office Desk', category: 'Furniture', region: 'North', sales: 599.00, profit: 120.00, status: 'Shipped', date: '2024-03-20', segment: 'Corporate' },
  { id: 'CA-2024-109026', customer: 'James Miller', product: 'Bookshelf', category: 'Furniture', region: 'South', sales: 349.00, profit: 75.00, status: 'Shipped', date: '2024-01-15', segment: 'Home Office' },
  { id: 'CA-2024-109027', customer: 'Olivia Taylor', product: 'Desk Organizer', category: 'Office Supplies', region: 'Central', sales: 29.99, profit: 10.00, status: 'Shipped', date: '2024-02-18', segment: 'Consumer' },
]

// Generate monthly data for charts
export const generateMonthlyData = (filteredData) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthlyTotals = {}
  
  filteredData.forEach(item => {
    const date = new Date(item.date)
    const monthKey = `${months[date.getMonth()]} ${date.getFullYear()}`
    
    if (!monthlyTotals[monthKey]) {
      monthlyTotals[monthKey] = 0
    }
    monthlyTotals[monthKey] += item.sales
  })
  
  return Object.entries(monthlyTotals).map(([month, sales]) => ({
    month,
    sales,
    forecast: null
  }))
}

// Calculate metrics from filtered data
export const calculateMetrics = (filteredData) => {
  const totalRevenue = filteredData.reduce((sum, item) => sum + item.sales, 0)
  const totalProfit = filteredData.reduce((sum, item) => sum + item.profit, 0)
  const totalOrders = filteredData.length
  const avgMargin = totalRevenue > 0 ? (totalProfit / totalRevenue) * 100 : 0
  
  return {
    revenue: totalRevenue,
    profit: totalProfit,
    orders: totalOrders,
    margin: avgMargin
  }
}

// Get segment distribution
export const getSegmentDistribution = (filteredData) => {
  const segments = {}
  
  filteredData.forEach(item => {
    if (!segments[item.segment]) {
      segments[item.segment] = 0
    }
    segments[item.segment] += item.sales
  })
  
  const colors = {
    'Consumer': '#10b981',
    'Corporate': '#3b82f6',
    'Home Office': '#f59e0b'
  }
  
  return Object.entries(segments).map(([name, value]) => ({
    name,
    value,
    color: colors[name] || '#6b7280'
  }))
}

// Filter data based on search, region, and category
export const filterData = (data, searchTerm, region, category) => {
  return data.filter(item => {
    const matchesSearch = !searchTerm || 
      item.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesRegion = region === 'All Regions' || item.region === region
    const matchesCategory = category === 'All Categories' || item.category === category
    
    return matchesSearch && matchesRegion && matchesCategory
  })
}
