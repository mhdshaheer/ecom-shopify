export const mockAnalytics = {
  summary: {
    profit: '$12,450',
    sales: '$34,200',
    returns: '3.2%',
    fulfilled: '98%'
  },
  chartData: [
    { name: 'Mon', sales: 4000, profit: 2400 },
    { name: 'Tue', sales: 3000, profit: 1398 },
    { name: 'Wed', sales: 2000, profit: 9800 },
    { name: 'Thu', sales: 2780, profit: 3908 },
    { name: 'Fri', sales: 1890, profit: 4800 },
    { name: 'Sat', sales: 2390, profit: 3800 },
    { name: 'Sun', sales: 3490, profit: 4300 },
  ],
  recentOrders: [
    { id: '1001', customer: 'John Doe', total: '$120.00', status: 'Paid', date: 'Today, 2:45pm' },
    { id: '1002', customer: 'Jane Smith', total: '$85.50', status: 'Pending', date: 'Today, 1:20pm' },
    { id: '1003', customer: 'Mike Johnson', total: '$210.00', status: 'Paid', date: 'Yesterday' },
    { id: '1004', customer: 'Sarah Wilson', total: '$45.00', status: 'Refunded', date: 'Yesterday' },
  ],
  topProducts: [
    { id: '1', title: 'Minimalist Leather Watch', sales: 124, price: '$129.00', inventory: 45 },
    { id: '3', title: 'Smart Home Assistant', sales: 98, price: '$89.00', inventory: 89 },
    { id: '2', title: 'Noise-Canceling Headphones', sales: 76, price: '$249.00', inventory: 12 },
  ]
};
