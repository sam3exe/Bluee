
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Lessons from './pages/Lessons'
import Practice from './pages/Practice'
import Welcome from './pages/Welcome/Welcome'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Welcome" element={<Welcome />} />
        <Route path="/Courses" element={<Courses />} />
        <Route path="/Lessons" element={<Lessons />} />
        <Route path="/Practice" element={<Practice />} />
      </Routes>
    </BrowserRouter>
  )
}
