import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App'
// import Greetings from './Greetings'
import HeaderBanner from './HeaderBanner'
import CourseCard from './CourseCard'
import SkillList from './SkillList'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <Greetings /> */}
    <HeaderBanner />
    <CourseCard />
    <SkillList />
  </StrictMode>,
)
