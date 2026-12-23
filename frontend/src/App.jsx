import './App.css'
import AboutMe from './components/AboutMe.jsx'
import Education from './components/Education.jsx'
import Footer from './components/Footer.jsx'
import HallOfFame from './components/HallOfFame.jsx'
import Home from './components/Home.jsx'
import Navbar from './components/Navbar.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Home />

        <AboutMe />

        <Projects />

        <Education />

        <Skills />

        <HallOfFame />

      </main>
      <Footer />
    </>
  )
}

export default App