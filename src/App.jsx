import './app.scss';
import About from './components/About/About';
import Hero from './components/Hero/Hero';
import Navbar from './components/Navbar/Navbar';
import Parallax from './components/Parallax/Parallax';
import './index.css'
import Projects from './components/Projects/Projects';
import { TimelineDemo } from './TimelinePage';
 
import { BrowserRouter } from 'react-router-dom';
import GlobeDemo from './Globaldemo';
import Contact from './components/Contact/Contact';
import Cursor from './components/Cursor/Cursor';
import { MotionConfig } from 'framer-motion';
function App() {
  return (
     <BrowserRouter >
    <MotionConfig reducedMotion="user">
    <main>
    <Cursor />
      <section id="HOMEPAGE">
      
        <Navbar />

        <Hero />
      </section>
      <section id='parallax' >
        <Parallax />
      </section>
      <section id="SKILLS">
       <About />
      </section>
      <section className="section1" >
        <Projects />
      </section>
     
      <section className="section-project" id="PROJECTS">  <TimelineDemo />  </section>
     

      <section id="CONTACT" ><Contact/> </section>
    
    </main>
    </MotionConfig>
      </BrowserRouter>
    
  );
}

export default App;
