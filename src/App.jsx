import Navbar from "./Component/Navbar";
import Hero from "./Sections/Hero";
import About from "./Sections/About";
import Skills from "./Sections/Skills";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";
import Footer from "./Component/Footer";
import ScrollReveal from "./Component/ScrollReveal";

function App() {


  return (
    <>

  <Navbar />
  <Hero />

  <ScrollReveal><About /></ScrollReveal>
  
  <Skills />

  <ScrollReveal> <Projects /></ScrollReveal>
  <ScrollReveal><Projects /></ScrollReveal>
  <Contact />
  <Footer />


    </>
  )
}

export default App
 