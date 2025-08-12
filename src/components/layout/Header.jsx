import React, { useState } from 'react';
import Button from '../ui/Button';
import ThemeToggle from '../ui/ThemeToggle';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/20 via-slate-800/20 to-slate-900/20 backdrop-blur-xl border-b border-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 transition-all duration-300 hover:from-slate-900/30 hover:via-slate-800/30 hover:to-slate-900/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 lg:h-14">
            {/* Enhanced Logo with Glowing Effect */}
            <div className="flex items-center relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg blur-lg animate-pulse"></div>
              <img 
                src="/logo2.png" 
                alt="NeuroZone Logo" 
                className="h-28 w-auto relative z-10"
              />
            </div>

            {/* Enhanced Desktop Navigation with Gradient Hover Effects */}
            <nav className="hidden lg:flex items-center space-x-6">
              <a href="#home" className="text-slate-200 hover:text-white transition-all duration-200 font-medium text-sm hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 px-3 py-1.5 rounded-lg border border-transparent hover:border-blue-500/30">
                Home
              </a>
              <a href="#features" className="text-slate-200 hover:text-white transition-all duration-200 font-medium text-sm hover:bg-gradient-to-r hover:from-purple-500/10 hover:to-pink-500/10 px-3 py-1.5 rounded-lg border border-transparent hover:border-purple-500/30">
                Features
              </a>
              <a href="#about" className="text-slate-200 hover:text-white transition-all duration-200 font-medium text-sm hover:bg-gradient-to-r hover:from-cyan-500/10 hover:to-blue-500/10 px-3 py-1.5 rounded-lg border border-transparent hover:border-cyan-500/30">
                About
              </a>
              <a href="#services" className="text-slate-200 hover:text-white transition-all duration-200 font-medium text-sm hover:bg-gradient-to-r hover:from-green-500/10 hover:to-emerald-500/10 px-3 py-1.5 rounded-lg border border-transparent hover:border-green-500/30">
                Services
              </a>
              <a href="#contact" className="text-slate-200 hover:text-white transition-all duration-200 font-medium text-sm hover:bg-gradient-to-r hover:from-orange-500/10 hover:to-red-500/10 px-3 py-1.5 rounded-lg border border-transparent hover:border-orange-500/30">
                Contact
              </a>
            </nav>

            {/* Enhanced Desktop CTA and Theme Toggle */}
            <div className="hidden lg:flex items-center space-x-3">
              <ThemeToggle />
              <Button variant="primary" size="sm" className="text-sm px-4 py-2 backdrop-blur-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40">
                Get Started
              </Button>
            </div>

            {/* Enhanced Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-2">
              <ThemeToggle />
              <button
                onClick={toggleMobileMenu}
                className="p-1.5 rounded-md text-slate-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-500/10 hover:to-purple-500/10 transition-all duration-200 border border-transparent hover:border-blue-500/30"
                aria-label="Toggle mobile menu"
              >
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${isMobileMenuOpen ? 'rotate-90' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {isMobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
        isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/30 backdrop-blur-sm"
          onClick={closeMobileMenu}
        />
        
        {/* Sidebar */}
        <div className={`absolute right-0 top-0 h-full w-64 bg-slate-900/30 backdrop-blur-xl border-l border-slate-700/20 transform transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-700/20">
              <div className="flex items-center">
                <img 
                  src="/logo2.png" 
                  alt="NeuroZone Logo" 
                  className="h-28 w-auto"
                />
              </div>
              <button
                onClick={closeMobileMenu}
                className="p-1 rounded-md text-slate-200 hover:text-white hover:bg-white/10 transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Sidebar Navigation */}
            <nav className="flex-1 p-4 space-y-2">
              <a 
                href="#home" 
                className="block px-3 py-2.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm"
                onClick={closeMobileMenu}
              >
                Home
              </a>
              <a 
                href="#features" 
                className="block px-3 py-2.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm"
                onClick={closeMobileMenu}
              >
                Features
              </a>
              <a 
                href="#about" 
                className="block px-3 py-2.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm"
                onClick={closeMobileMenu}
              >
                About
              </a>
              <a 
                href="#services" 
                className="block px-3 py-2.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm"
                onClick={closeMobileMenu}
              >
                Services
              </a>
              <a 
                href="#contact" 
                className="block px-3 py-2.5 text-slate-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200 font-medium text-sm"
                onClick={closeMobileMenu}
              >
                Contact
              </a>
            </nav>

            {/* Sidebar Footer */}
            <div className="p-4 border-t border-slate-700/20">
              <Button variant="primary" size="sm" className="w-full text-sm px-4 py-2 backdrop-blur-sm">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header; 