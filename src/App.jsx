import { Routes, Route } from 'react-router-dom'
import Navbar from "./components/Navbar/Navbar";
import Footer from './components/Footer/Footer'
import Home from './pages/Home'
import ServiceDetail from './pages/ServiceDetail'
import ProjectDetail from './pages/ProjectDetail'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/:serviceId" element={<ServiceDetail />} />
        <Route path="/work/:projectId" element={<ProjectDetail />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App