import Contact from './components/Contact'
import Footer from './components/Footer'
import Services from './components/Services'
import About from './components/About'
import Header from './components/Header'
import Navbar from './components/Navbar'
import LenisScroll from './components/LenisScroll'
import { motion, useScroll } from "framer-motion";


// ✅ Scroll Progress Bar Component
function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 to-orange-400 origin-left z-50"
    />
  );
}


export default function App() {
  return (
    <>
      <LenisScroll />

      {/* 🔥 Scroll Indicator */}
      <ScrollProgress />

      <Navbar />
      <Header />
      <About />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}
