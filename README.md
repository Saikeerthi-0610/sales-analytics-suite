# Sales Analytics Suite

Interactive sales analytics dashboard built with React, Recharts, and Framer Motion. Features real-time data filtering, revenue forecasting, customer segmentation, Power BI DAX measures, SQL query analysis, and comprehensive transaction data exploration.

## Features

- **Real-time Data Filtering**: Search and filter by products, regions, and categories
- **Dynamic Metrics**: Revenue, profit, orders, and margin calculations that update instantly
- **Revenue Forecasting**: Monthly performance tracking with 3-month predictive modeling
- **Customer Segmentation**: Visual breakdown by Consumer, Corporate, and Home Office segments
- **Data Explorer**: Comprehensive transaction table with sorting and pagination
- **SQL Analysis**: Power BI DAX measures and advanced SQL query templates
- **Python Logic**: Data preprocessing workflows (placeholder for future integration)
- **Business Insights**: Strategic analytics dashboard (placeholder for future integration)
- **Authentication**: Login system with session management
- **Smooth Animations**: Framer Motion powered transitions and interactions

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Recharts** - Data visualization library
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **CSS3** - Styling

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Saikeerthi-0610/sales-analytics-suite.git
cd sales-analytics-suite
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Login**: Enter any credentials to access the dashboard
2. **Welcome Page**: View feature overview on first login
3. **Dashboard**: 
   - View key metrics at the top
   - Analyze revenue trends and forecasts
   - Explore customer segment distribution
4. **Search & Filter**:
   - Use the search bar to find specific products or orders
   - Select regions from the dropdown
   - Filter by product categories
5. **Data Explorer**: Browse detailed transaction records
6. **SQL Queries**: View Power BI DAX measures and SQL analysis templates

## Project Structure

```
sales-analytics-suite/
├── src/
│   ├── components/         # React components
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── MetricsCards.jsx
│   │   ├── SalesProfitChart.jsx
│   │   ├── CategoryChart.jsx
│   │   ├── DataExplorer.jsx
│   │   ├── SQLAnalysis.jsx
│   │   ├── Login.jsx
│   │   └── Welcome.jsx
│   ├── data/              # Data management
│   │   └── salesData.js
│   ├── App.jsx            # Main app component
│   ├── App.css
│   ├── main.jsx           # Entry point
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Features in Detail

### Dynamic Filtering
All dashboard components respond to search queries and filter selections:
- Search by product name, customer name, or order ID
- Filter by region (North, South, East, West, Central)
- Filter by category (Electronics, Furniture, Office Supplies, Clothing)

### Metrics Cards
- **Revenue**: Total sales with percentage change
- **Net Profit**: Total profit with growth indicator
- **Orders**: Total order count
- **Avg. Margin**: Profit margin percentage

### Charts
- **Revenue Trend & Forecast**: Area chart showing actual sales and 3-month forecast
- **Customer Segments**: Donut chart displaying revenue by customer type

### Data Explorer
- Sortable transaction table
- Customer avatars with initials
- Color-coded profit values
- Status indicators
- Pagination support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Author

**Saikeerthi**
- GitHub: [@Saikeerthi-0610](https://github.com/Saikeerthi-0610)

## Acknowledgments

- Built with modern React best practices
- Inspired by professional business intelligence dashboards
- Data visualization powered by Recharts
