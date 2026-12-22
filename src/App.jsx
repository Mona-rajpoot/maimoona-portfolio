import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import HomePage from './pages/HomePage'
import Footer from './components/layout/Footer'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import AboutPage from './pages/AboutPage'
import SkillsPage from './pages/SkillsPage'
import ContactPage from './pages/ContactPage'
import BlogPage from './pages/BlogPage'
import ErrorBoundary from './components/layout/ErrorBoundary'
import RobotAssistant from './components/robot/RobotAssistant'
import WhatsAppButton from './components/robot/WhatsAppButton'

function TestPage({ title }) {
  return (
    <main className="grid min-h-[80vh] place-content-center text-center">
      <h1 className="font-heading text-6xl text-lavender">{title}</h1>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ErrorBoundary>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="*" element={<TestPage title="Coming soon" />} />
      </Routes>
      </ErrorBoundary>
      <Footer />
      <RobotAssistant />
      <WhatsAppButton />
    </BrowserRouter>
    
  )
}