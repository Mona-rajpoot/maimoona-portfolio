import {
  Code, Database, Table, Sigma, BrainCircuit, ChartColumn,
  Globe, GitBranch, Users,
} from 'lucide-react'

export const homeSkills = [
  { name: 'Python', icon: Code },
  { name: 'SQL', icon: Database },
  { name: 'Pandas', icon: Table },
  { name: 'NumPy', icon: Sigma },
  { name: 'Machine Learning', icon: BrainCircuit },
  { name: 'Data Visualization', icon: ChartColumn },
]
export const skillCategories = [
  {
    title: 'Programming',
    icon: Code,
    skills: ['Python', 'SQL'],
  },
  {
    title: 'Data Analysis',
    icon: Table,
    skills: ['Pandas', 'NumPy', 'Data Cleaning', 'Exploratory Data Analysis', 'MS Excel'],
  },
  {
    title: 'Machine Learning',
    icon: BrainCircuit,
    skills: ['Scikit-learn', 'Classification', 'Logistic Regression', 'Model Evaluation'],
  },
  {
    title: 'Visualization',
    icon: ChartColumn,
    skills: ['Matplotlib', 'Seaborn', 'Power BI (Basic)'],
  },
  {
    title: 'Web Development',
    icon: Globe,
    skills: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    title: 'Development Tools',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'VS Code', 'Google Colab'],
  },
  {
    title: 'Professional Skills',
    icon: Users,
    skills: ['Communication', 'Teamwork', 'Problem-solving', 'Adaptability', 'Time management'],
  },
]