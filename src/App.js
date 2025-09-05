import './App.css';
import { Route, Routes} from 'react-router-dom';
import Email from './Components/Email/Email';
import Footer from './Components/Footer/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css'; // You can also use <link> for styles
import GallerySectionPage from './Components/Pages/GallerySectionPage';
import Gallery from '../src/Components/Pages/Gallery';
import Contactt from '../src/Components/Pages/Contactt';
import Home from '../src/Components/Pages/home'
import About from '../src/Components/Pages/About'
import ScrollToTop from './Components/ScrollToTop/ScrollToTop';
import Construction from './Components/Pages/Construction';
import ImageBed from './Components/Images/ImageBed/ImageBed'
import Preloader  from '../src/Components/Preloader/Preloader'
import React, { useState, useEffect } from 'react';
import MainContent from '../src/Components/MainContent/MainContent';
// ..
AOS.init();

function App() {
  const [loading, setLoading] = useState(true);

    useEffect(() => {
    // Simulate loading delay (e.g. fetching data or assets)
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds for example

    return () => clearTimeout(timer);
  }, []);


  return (
    <>
      <Email />
      <ScrollToTop />
     {loading ? <Preloader /> : <MainContent />}
      <Routes>
      <Route path="/" element={<Home />}/>
       <Route path="/about" element={<About />}/>
      <Route path="/gallery" element={<Gallery />}/>
      <Route path="/construction" element={<Construction />}/>
      <Route path="/gallery/section/:id" element={<GallerySectionPage />} />
      <Route path="/contact" element={<Contactt />}/>
      <Route path="/imageBed" element={<ImageBed />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
