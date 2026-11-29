import React, { useState, useEffect } from 'react';

const navItems = [
  { id: 'home', label: 'ROOT@HACKER:~$', icon: 'fa-terminal' },
  { id: 'about', label: 'WHO_AM_I', icon: 'fa-user-secret' },
  { id: 'technologies', label: 'TOOLSET', icon: 'fa-tools' },
  { id: 'skills', label: 'SKILLS.TXT', icon: 'fa-code' },
  { id: 'services', label: 'SERVICES', icon: 'fa-briefcase' },
  { id: 'projects', label: 'PROJECTS/', icon: 'fa-folder' },
  { id: 'contact', label: 'CONTACT.SH', icon: 'fa-envelope' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const { id } of navItems) {
        const element = document.getElementById(id);
        if (element) {
          // offsetTop is relative to the nearest positioned parent, not the page,
          // so measure from the top of the document instead
          const top = element.getBoundingClientRect().top + window.scrollY;
          const bottom = top + element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // set the correct section on first load
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-lg border-b-2 border-white/30 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a
            href="#home"
            className="text-2xl font-bold neon-glow animate-pulse-glow"
            onClick={(e) => goTo(e, 'home')}
          >
            <span className="text-white">MAY</span>
            <span className="text-gray-400">ANK</span>
            <span className="text-white">SWA</span>
            <span className="text-gray-400">RAJ</span>
            <span className="terminal-cursor ml-2"></span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => goTo(e, item.id)}
                className={`relative px-4 py-2 border-2 rounded-lg transition-all duration-300 group ${
                  activeSection === item.id
                    ? 'border-white bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.35)]'
                    : 'border-white/30 text-gray-400 hover:border-white hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <i className={`fa ${item.icon} text-sm`}></i>
                  <span className="font-mono text-sm tracking-wider">{item.label}</span>
                </div>
                <div
                  className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-1 bg-white ${
                    activeSection === item.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  } transition-opacity duration-300`}
                ></div>
              </a>
            ))}
          </nav>

          {/* System Status */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-white animate-pulse"></div>
              <span className="text-sm font-mono text-gray-300">SYSTEM_ACTIVE</span>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 w-10 h-10 border border-white/30 rounded-lg text-white hover:bg-white/10 transition"
            aria-label="Toggle menu"
          >
            <i className={`fa ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 border-2 border-white/30 bg-black rounded-lg p-4">
            <div className="space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => goTo(e, item.id)}
                  className={`block px-4 py-3 rounded border-2 transition-all ${
                    activeSection === item.id
                      ? 'border-white bg-white text-black'
                      : 'border-white/30 text-gray-300 hover:border-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <i className={`fa ${item.icon}`}></i>
                    <span className="font-mono">{item.label}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;