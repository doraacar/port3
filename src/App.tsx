import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import Partners from './components/Partners';
import Contact from './components/Contact';
import Footer from './components/Footer';
import VisionMission from './components/VisionMission';

function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <Partners />
        <Contact />
      </main>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vision-mission" element={<VisionMission />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
