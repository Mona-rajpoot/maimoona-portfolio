export const datasets = [
  {
    id: 'loans',
    label: 'Loan Applications (sample)',
    trendName: 'Applications',
    trend: [
      { month: 'Jan', value: 82 },
      { month: 'Feb', value: 90 },
      { month: 'Mar', value: 86 },
      { month: 'Apr', value: 101 },
      { month: 'May', value: 108 },
      { month: 'Jun', value: 117 },
    ],
    share: [
      { name: 'Approved', value: 64 },
      { name: 'Rejected', value: 36 },
    ],
    categories: [
      { name: 'Salaried', value: 420 },
      { name: 'Self-employed', value: 180 },
      { name: 'Business', value: 130 },
      { name: 'Other', value: 60 },
    ],
    totalRecords: 790,
    insights: 4,
  },
  {
    id: 'churn',
    label: 'Customer Churn (sample)',
    trendName: 'Customers who left',
    trend: [
      { month: 'Jan', value: 48 },
      { month: 'Feb', value: 44 },
      { month: 'Mar', value: 51 },
      { month: 'Apr', value: 40 },
      { month: 'May', value: 38 },
      { month: 'Jun', value: 35 },
    ],
    share: [
      { name: 'Stayed', value: 73 },
      { name: 'Left', value: 27 },
    ],
    categories: [
      { name: 'Monthly', value: 210 },
      { name: 'One year', value: 90 },
      { name: 'Two year', value: 40 },
    ],
    totalRecords: 2400,
    insights: 5,
  },
]