import { Landmark, UserMinus, Globe } from 'lucide-react'

export const projects = [
  {
    slug: 'loan-approval-prediction',
    category: 'Machine Learning',
    title: 'Loan Approval Prediction',
    description: 'Predicts loan approval using Logistic Regression.',
    tags: ['Python', 'Scikit-learn', 'Logistic Regression'],
    icon: Landmark,
    repo: '',
details: {
  overview: 'A classification project that predicts whether a loan application will be approved, built with Python and Scikit-learn.',
  problem: 'Decide whether a loan application should be approved or not, based on applicant information.',
  objectives: [
    'Apply data preprocessing to the loan dataset',
    'Split the data into training and testing sets',
    'Train and evaluate a Logistic Regression model',
  ],
  methodology: [
    'Missing values handled with SimpleImputer',
    'Categorical columns converted with One-Hot Encoding',
    'Numeric columns scaled with StandardScaler',
    'Train-test split, then Logistic Regression training',
  ],
  results: 'Model accuracy: 86.18%',
  technologies: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn'],
},
  },
  {
    slug: 'customer-churn-prediction',
    category: 'Machine Learning',
    title: 'Customer Churn Prediction',
    description: 'Classification model to predict customer churn.',
    tags: ['Python', 'Classification', 'Evaluation'],
    icon: UserMinus,
    repo: '',
details: {
  overview: 'A classification model built on a structured customer dataset to predict customer churn.',
  methodology: [
    'Data cleaning',
    'Feature preparation',
    'Model training',
    'Model evaluation',
  ],
  technologies: ['Python', 'Classification'],
},
  },
  {
    slug: 'data-science-portfolio',
    category: 'Web Development',
    title: 'Data Science Portfolio',
    description: 'This portfolio website, built with React and Vite.',
    tags: ['React', 'Vite', 'Tailwind'],
    icon: Globe,
    repo: '',
details: {
  overview: 'This portfolio website, built to present my data science work.',
  technologies: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Three Fiber', 'Recharts'],
},
  },
]