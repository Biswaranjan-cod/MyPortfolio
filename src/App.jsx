import React from 'react';
import { usePageLoader } from './hooks/usePageLoader';
import PageLoader from './components/PageLoader';
import EnhancedBackground from './components/EnhancedBackground';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Internships from './components/Internships';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const { isLoading, showLoader } = usePageLoader();

  // Add click event listener to show loader on any click
  React.useEffect(() => {
    const handleClick = (e) => {
      // Only show loader for navigation links and buttons
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
        showLoader(1200);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [showLoader]);

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      <PageLoader isLoading={isLoading} />
      <EnhancedBackground />
      <Header />
      <Hero />
      <About />
      <Internships />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;