import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Aos from 'aos'
import 'aos/dist/aos.css'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Project from './components/Project'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    Aos.init({
      duration: 2000,
      once: false,
      offset: 100,
    })

    // apply initial mode
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, []);
   useEffect(()=> {
    Aos.refresh()
   },[darkMode])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)

    if (newMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div
      className={darkMode
        ? 'bg-linear-to-br from-gray-900 via-[#0d182e] to-gray-900 min-h-screen'
        : 'bg-linear-to-br from-gray-300 to-gray-300 min-h-screen'}
    >
      <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Hero darkMode={darkMode}/>
      <About darkMode={darkMode}/>
       <Skills darkMode={darkMode}  />
       <Project  darkMode={darkMode}  />
       <Contact darkMode={darkMode}/>
       <Footer darkMode={darkMode}/>
    </div>
    
  )
}

export default App