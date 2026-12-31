import { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LegacySection from './components/LegacySection';
import PracticeAreas from './components/PracticeAreas';
import LegalProcess from './components/LegalProcess';
import Leadership from './components/Leadership';
import JudicialStanding from './components/JudicialStanding';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  const [selectedCaseType, setSelectedCaseType] = useState('Criminal Litigation');

  return (
    <div className="bg-[#0A0A0C] text-[#F5F2EB] min-h-screen">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <LegacySection />
        <PracticeAreas onSelectCaseType={setSelectedCaseType} />
        <LegalProcess />
        <Leadership />
        <JudicialStanding />
        <Contact selectedCaseType={selectedCaseType} />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;
