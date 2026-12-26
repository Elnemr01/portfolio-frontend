import { Route, Routes, useLocation } from 'react-router'
import { AnimatePresence, motion } from 'framer-motion'
import './App.css'
import Home from './pages/home/Home'
import AllProjects from './pages/projects/AllProjects'
import { Toaster } from 'react-hot-toast'
import ProjectDetails from './pages/projects/ProjectDetails'
import { pageTransition } from './lib/animations'

function App() {
  const location = useLocation()

  return (
    <div className="App bg-background pt-17.5">
      <Toaster/>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial="initial"
          animate="animate"
          exit="exit"
          variants={pageTransition}
        >
          <Routes location={location}>
            <Route path='/' element={<Home/>}/>
            <Route path='/projects' element={<AllProjects/>}/>
            <Route path='/project/:id' element={<ProjectDetails/>}/>
          </Routes>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
