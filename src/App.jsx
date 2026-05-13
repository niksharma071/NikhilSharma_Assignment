import HeroPage from './components/Hero'
import Navbar from './components/Navbar'
import Companies from './components/Companies'
import About from './components/About'
import Advantages from './components/Advantages'
import Templates from './components/Templates'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import Demo from './components/Demo'

function App() {
  return <>
    <Navbar />
    <HeroPage />
    <Companies />
    <About />
    <Advantages />
    <Templates />
    <Testimonials />
    <Demo/>
    <Footer />
  </>
}

export default App