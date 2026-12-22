import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Gallery from './components/Gallery.jsx';
import Testimonials from './components/Testimonials.jsx';
import Appointment from './components/Appointment.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import BackToTop from './components/BackToTop.jsx';

export default function App() {
  const [service, setService] = useState('');
  const [viewing, setViewing] = useState(null);

  const book = (title) => {
    setService(title);
    setViewing(null);
    // Wait for the dialog to close and release the scroll lock.
    setTimeout(() => document.getElementById('appointment').scrollIntoView(), 0);
  };

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services selected={viewing} onView={setViewing} onClose={() => setViewing(null)} onBook={book} />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Appointment service={service} onServiceChange={setService} />
        <Contact />
      </main>
      <Footer onViewService={setViewing} />
      <BackToTop />
    </>
  );
}
