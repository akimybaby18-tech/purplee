
import React, { useState, useEffect, useCallback } from 'react';
import FlowerScene from './components/FlowerScene';
import MessageOverlay from './components/MessageOverlay';
import EnvelopeView from './components/EnvelopeView';

type ViewState = 'garden' | 'gift';

const App: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [currentView, setCurrentView] = useState<ViewState>('garden');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoaded(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const prepareGift = useCallback(() => {
    setIsLoading(true);
    setTimeout(() => {
      setCurrentView('gift');
      setIsLoading(false);
    }, 800);
  }, []);

  return (
    <div className={`relative w-full h-screen overflow-hidden transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
      {/* Background Layer */}
      <div className="absolute inset-0 bg-night z-0" />
      
      {/* Stars/Lights */}
      <div className="absolute inset-0 pointer-events-none z-1">
        {Array.from({ length: 45 }).map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-purple-100 rounded-full blur-[1px] animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: Math.random()
            }}
          />
        ))}
      </div>

      {currentView === 'garden' ? (
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-end animate-in fade-in duration-700">
          <FlowerScene />
          
          <div className="absolute bottom-[75vh] w-full text-center pointer-events-none">
            <h1 className="text-6xl md:text-8xl text-purple-200 font-bold tracking-widest floating-letter drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]" style={{ fontFamily: "'Dancing Script', cursive" }}>
              To My Love
            </h1>
          </div>

          <div className="absolute bottom-16 z-50">
             <button 
              onClick={prepareGift}
              disabled={isLoading}
              className="group relative px-10 py-4 bg-purple-600/30 border border-purple-400/50 backdrop-blur-xl text-purple-100 rounded-full font-semibold overflow-hidden hover:bg-purple-600/50 transition-all shadow-[0_0_30px_rgba(168,85,247,0.3)] disabled:opacity-50"
            >
              <span className="relative z-10 uppercase tracking-widest text-sm">
                {isLoading ? 'Preparing...' : 'Open Your Gift'}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
          </div>
          <MessageOverlay isVisible={!isLoading} />
        </div>
      ) : (
        <div className="relative z-10 w-full h-full flex items-center justify-center animate-in zoom-in fade-in duration-1000">
           <div className="absolute top-8 left-8 z-[1000]">
             <button 
               onClick={() => setCurrentView('garden')}
               className="text-purple-300/60 hover:text-white uppercase tracking-widest text-xs flex items-center gap-2"
             >
               <span>← Garden</span>
             </button>
           </div>
           <EnvelopeView />
        </div>
      )}
    </div>
  );
};

export default App;
