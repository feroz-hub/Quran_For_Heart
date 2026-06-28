import AboutBook from './components/AboutBook';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import PdfReader from './components/PdfReader';
import ProgressTimeline from './components/ProgressTimeline';
import SpiritualHighlights from './components/SpiritualHighlights';

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-sacred-gradient text-pearl">
      <div className="site-ambient" aria-hidden="true" />
      <Navbar />
      <Hero />
      <AboutBook />
      <ProgressTimeline />
      <SpiritualHighlights />
      <PdfReader />
      <Footer />
    </main>
  );
}
