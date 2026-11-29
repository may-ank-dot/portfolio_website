import { useState, useEffect, useRef } from 'react';
import './App.css';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Technologies from './components/Technologies.jsx';
import Services from './components/Services.jsx';
import Timeline from './components/Timeline.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';
import Skills from './components/Skills.jsx';

const SECTIONS = ['home', 'about', 'technologies', 'skills', 'services', 'projects', 'contact'];

const SECTION_ICONS = {
  home: 'home',
  about: 'user',
  technologies: 'tools',
  skills: 'code',
  services: 'briefcase',
  projects: 'project-diagram',
  contact: 'envelope',
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [typingText, setTypingText] = useState('');
  const [counters, setCounters] = useState({ projects: 0, years: 0, satisfaction: 0 });
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [techFilter, setTechFilter] = useState('all');
  const canvasRef = useRef(null);
  const floatingBallsRef = useRef([]);

  // Binary animation effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Binary characters
    const binaryChars = ['0', '1'];
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(0);

    // Draw function
    const draw = () => {
      // Semi-transparent black background for trailing effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // white text
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.font = `${fontSize}px monospace`;

      // Draw characters
      for (let i = 0; i < drops.length; i++) {
        const char = binaryChars[Math.floor(Math.random() * binaryChars.length)];
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        // Reset drop when it reaches bottom
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Move drop down
        drops[i]++;
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  // Typing animation
  useEffect(() => {
    const roles = [
      'Java Developer',
      'React Developer',
      'Full-Stack Developer',
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        setTypingText(currentRole.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setTypingText(currentRole.substring(0, charIndex + 1));
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }

      timeoutId = setTimeout(type, typeSpeed);
    };

    type();

    return () => clearTimeout(timeoutId);
  }, []);

  // Counter animation
  useEffect(() => {
    const targetValues = { projects: 7, years: 3, satisfaction: 100 };
    const speed = 200;
    const timeouts = [];

    Object.keys(targetValues).forEach((key) => {
      const target = targetValues[key];
      const increment = target / speed;
      let current = 0;

      const updateCount = () => {
        current += increment;
        if (current < target) {
          setCounters((prev) => ({ ...prev, [key]: Math.ceil(current) }));
          timeouts.push(setTimeout(updateCount, 1));
        } else {
          setCounters((prev) => ({ ...prev, [key]: target }));
        }
      };

      updateCount();
    });

    return () => timeouts.forEach(clearTimeout);
  }, []);

  // Floating particles
  useEffect(() => {
    const container = document.querySelector('.particles-container');
    if (!container) return;

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle absolute w-1 h-1 bg-white/30 rounded-full';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animation = `float ${6 + Math.random() * 4}s ease-in-out infinite`;
      particle.style.animationDelay = `${Math.random() * 5}s`;
      container.appendChild(particle);
    }

    return () => {
      const particles = container.querySelectorAll('.particle');
      particles.forEach((p) => p.remove());
    };
  }, []);

  // Floating balls
  useEffect(() => {
    const container = document.querySelector('.floating-balls-container');
    if (!container) return;

    const colors = [
      'bg-gradient-to-br from-white/10 to-gray-400/10',
      'bg-gradient-to-br from-gray-300/10 to-gray-500/10',
      'bg-gradient-to-br from-gray-500/10 to-white/10',
    ];

    const balls = [];
    const count = window.innerWidth < 768 ? 4 : 6;

    for (let i = 0; i < count; i++) {
      const ball = document.createElement('div');
      const size = Math.floor(Math.random() * 100) + 80;
      const color = colors[i % colors.length];

      ball.className = `absolute rounded-full ${color} animate-float`;
      ball.style.width = `${size}px`;
      ball.style.height = `${size}px`;
      ball.style.filter = 'blur(25px)';
      ball.style.opacity = '0.6';
      ball.style.left = `${Math.random() * (window.innerWidth - 150)}px`;
      ball.style.top = `${Math.random() * (window.innerHeight - 150)}px`;
      ball.style.animationDelay = `${Math.random() * 5}s`;
      ball.style.animationDuration = `${Math.random() * 10 + 18}s`;

      container.appendChild(ball);
      balls.push(ball);
    }

    floatingBallsRef.current = balls;

    return () => {
      balls.forEach((ball) => ball.remove());
    };
  }, []);

  // Scroll progress
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      const progressBar = document.querySelector('.scroll-progress');
      if (progressBar) {
        progressBar.style.width = `${scrollPercent}%`;
      }
    };

    window.addEventListener('scroll', updateProgress);
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  // Active section detection
  useEffect(() => {
    const handleScroll = () => {
      let current = '';

      SECTIONS.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          // offsetTop is relative to the nearest positioned parent (<main>), not the page,
          // so use the real distance from the top of the document instead
          const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
          const sectionHeight = section.offsetHeight;
          const scrollPosition = window.pageYOffset + 100;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = sectionId;
          }
        }
      });

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white transition-colors duration-300">

      {/* Floating Background Elements */}
      <div className="floating-balls-container fixed inset-0 -z-10 overflow-hidden pointer-events-none" />
      <div className="particles-container fixed inset-0 pointer-events-none z-0" />

      {/* Scroll Progress Bar */}
      <div className="scroll-progress fixed top-0 left-0 h-1 bg-gradient-to-r from-white to-gray-400 z-50 transition-all duration-100" />

      {/* Floating Navigation */}
      <div className="hidden lg:flex fixed right-8 top-1/2 transform -translate-y-1/2 flex-col gap-4 z-40">
        {SECTIONS.map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className={`nav-item w-12 h-12 backdrop-blur-lg border rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 shadow-lg
              ${activeSection === section
                ? 'bg-white text-black border-white'
                : 'bg-black/60 border-white/30 text-white/70 hover:border-white hover:text-white'
              }`}
            title={section.charAt(0).toUpperCase() + section.slice(1)}
          >
            <i className={`fas fa-${SECTION_ICONS[section]}`} />
          </button>
        ))}
      </div>

      {/* Header */}
      <header className="glass-header fixed top-4 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] max-w-6xl bg-black/80 backdrop-blur-xl border border-white/20 rounded-2xl z-40 shadow-lg shadow-white/5">
        <div className="mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <button onClick={() => scrollToSection('home')} className="logo relative group">
              <span className="logo-text text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent transition-all duration-500 group-hover:scale-110">
                Mayank Swaraj
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`relative transition-all duration-500 py-3 px-6 rounded-xl hover:scale-105 group
                    ${activeSection === section
                      ? 'text-white bg-white/10 border border-white/30'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                >
                  <span className="relative z-10 uppercase tracking-wider text-sm font-mono">
                    {section}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-gray-400/10 rounded-xl scale-0 group-hover:scale-100 transition-transform duration-500" />
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="hamburger-btn flex flex-col justify-center items-center w-12 h-12 rounded-xl bg-white/10 hover:bg-white/20 transition-all duration-500 group border border-white/30"
              >
                <span className={`block w-6 h-0.5 bg-white mb-1.5 transition-all duration-500 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block w-6 h-0.5 bg-white mb-1.5 transition-all duration-500 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`block w-6 h-0.5 bg-white transition-all duration-500 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className={`mobile-nav absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-t border-white/20 mt-2 rounded-2xl transition-all duration-300 ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
            <div className="flex flex-col p-6 space-y-4">
              {SECTIONS.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="flex items-center text-white/70 hover:text-white transition-all duration-300 py-3 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/40"
                >
                  <i className={`fas fa-${SECTION_ICONS[section]} w-6 mr-3`} />
                  <span className="uppercase tracking-wider font-mono">{section}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <Hero />
      <main className="relative z-10 lg:pr-24">
        <About />
        <Technologies />
        <Skills />
        <Services />
        <Timeline />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;