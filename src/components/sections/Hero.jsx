import React, { useState, useEffect } from 'react';
import Button from '../ui/Button';

const Hero = () => {
  const [isDark, setIsDark] = useState(true); // Default to dark theme

  useEffect(() => {
    // Check if user has a saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      const isDarkTheme = savedTheme === 'dark';
      setIsDark(isDarkTheme);
    } else {
      // Default to dark theme if no preference saved
      setIsDark(true);
    }

    // Listen for theme changes
    const handleThemeChange = () => {
      const isDarkTheme = document.documentElement.classList.contains('dark');
      setIsDark(isDarkTheme);
    };

    // Create a mutation observer to watch for theme class changes
    const observer = new MutationObserver(handleThemeChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Enhanced Background with Multiple Gradient Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Primary Gradient Overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(14,165,233,0.25),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(217,70,239,0.25),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.15),transparent_50%)]"></div>
        
        {/* Additional Gradient Layers */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.1),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(239,68,68,0.1),transparent_40%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-transparent to-purple-900/10"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 px-4 sm:px-6 lg:px-2 w-full">
        <div className="flex flex-col items-start justify-start min-h-[calc(100vh-6rem)] py-6">
          {/* Top Section - Full width logo centered */}
          <div className="flex flex-row items-start justify-center w-full mb-2">
            {/* Logo Section - Full width */}
            <div className="flex items-start justify-center w-full">
              <div className="relative">
                <img 
                  src="/logo2.png" 
                  alt="NeuroZone Logo" 
                  className="h-[22.4rem] w-auto relative z-10"
                />
              </div>
            </div>
          </div>

          {/* Bottom Section - Centered Content */}
          <div className="flex-1 flex items-start justify-center w-full pt-4">
            <div className="text-center space-y-3 max-w-3xl">
              {/* Enhanced Main Heading with Gradient Text */}
              <div className="space-y-2">
                <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight">
                  <span className="block mb-1 drop-shadow-lg">Your Mental Health</span>
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 drop-shadow-lg">
                    Matters
                  </span>
                </h1>
              </div>

              {/* Enhanced CTA Buttons with Glowing Effects */}
              <div className="flex flex-col sm:flex-row gap-2 justify-center items-center">
                <Button
                  variant="primary"
                  size="sm"
                  className="group backdrop-blur-sm w-full sm:w-auto px-3 py-1.5 text-xs shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40"
                >
                  Start Free Assessment
                  <svg
                    className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="backdrop-blur-sm w-full sm:w-auto px-3 py-1.5 text-xs shadow-xl shadow-purple-500/25 hover:shadow-purple-500/40"
                >
                  Watch Demo
                </Button>
              </div>

              {/* Enhanced Trust Indicators with Gradient Icons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-slate-300 text-xs">
                <div className="flex items-center space-x-1 p-1 rounded-lg bg-slate-800/30 backdrop-blur-sm border border-slate-700/30">
                  <svg className="w-2.5 h-2.5 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-1 p-1 rounded-lg bg-slate-800/30 backdrop-blur-sm border border-slate-700/30">
                  <svg className="w-2.5 h-2.5 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>24/7 Support</span>
                </div>
                <div className="flex items-center space-x-1 p-1 rounded-lg bg-slate-800/30 backdrop-blur-sm border border-slate-700/30">
                  <svg className="w-2.5 h-2.5 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Secure & Confidential</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator with Glowing Effect */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-lg animate-pulse"></div>
          <svg className="relative w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero; 