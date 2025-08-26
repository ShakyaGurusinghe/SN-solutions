import Header from './components/Header';
import Hero from './components/Hero';
import Packages from './components/Packages';
import DemoProjects from './components/DemoProjects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Packages />
      <DemoProjects />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;