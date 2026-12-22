import React, { useState, useCallback, useMemo } from 'react'
import Hero from './sections/Hero'
import ShowcaseSection from './sections/ShowcaseSection'
import NavBar from './components/NavBar'
import LogoSection from './sections/LogoSection'
import FeatureCards from './sections/FeatureCards'
import ExperienceSection from './sections/ExperienceSection'
import TechStack from './sections/TechStack'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'
import Footer from './sections/Footer'
import Loader from './components/Loader'
import { useMediaQuery } from 'react-responsive'
import { LoadingContext } from './context/LoadingContext'

const App = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  // Phones skip the loader: content shows at once and the 3D fades in when ready
  const [isLoading, setIsLoading] = useState(!isMobile);
  const [modelReady, setModelReady] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);
  const onModelReady = useCallback(() => setModelReady(true), []);

  // Memoize context value to prevent unnecessary re-renders
  const loadingContextValue = useMemo(() => ({
    isLoaded: !isLoading && modelReady,
    onModelReady,
  }), [isLoading, modelReady, onModelReady]);

  return (
    <LoadingContext.Provider value={loadingContextValue}>
      {/* Loader - shows on top while loading */}
      {isLoading && (
        <Loader 
          isReady={modelReady}
          onLoadComplete={handleLoadComplete} 
          minimumLoadTime={1000} // Reduced for better LCP
        />
      )}
      
      {/* Main Content - rendered underneath loader for LCP paint */}
      <div 
        style={{ 
          opacity: isLoading ? 0 : 1,
          transition: 'opacity 0.3s ease-in-out'
        }}
      >        <NavBar />
        <Hero />
        <ShowcaseSection />
        <LogoSection />
        <FeatureCards />
        <ExperienceSection />
        <TechStack />
        {/* <Testimonials/> */}
        <Contact />
        <Footer />
      </div>
    </LoadingContext.Provider>
  )
}

export default App