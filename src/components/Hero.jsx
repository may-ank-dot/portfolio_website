import { useState, useEffect } from 'react';

const roles = ['Full-Stack Developer', 'Spring Boot Backend Engineer', 'React Developer'];

const scrollToSection = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

const Hero = () => {
  const [typingText, setTypingText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing effect
  useEffect(() => {
    const full = roles[roleIdx];
    const delay = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting && typingText === full) return setTimeout(() => setDeleting(true), 1500);
      if (deleting && typingText === '') {
        setDeleting(false);
        return setRoleIdx((roleIdx + 1) % roles.length);
      }
      setTypingText(full.slice(0, typingText.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [typingText, deleting, roleIdx]);

  const stats = [
    { value: '3', label: 'Projects' },
    { value: '4', label: 'Months Internship' },
    { value: '2026', label: 'B.Tech Graduate' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center relative pt-32 md:pt-20 pb-12 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-8">
              <div className="text-blue-400 font-mono text-2xl md:text-3xl mb-2 animate-pulse">
                mayank@dev: ~$
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 font-mono">
                <span className="bg-gradient-to-r from-blue-500 to-emerald-600 bg-clip-text text-transparent">
                  Mayank Swaraj
                </span>
              </h1>
              <div className="text-2xl md:text-3xl text-blue-400 mb-6 font-mono min-h-[2.5rem]">
                <span className="text-blue-300">$ whoami:</span>{' '}
                <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
                  {typingText}
                </span>
                <span className="animate-pulse">_</span>
              </div>
              <p className="text-lg md:text-xl text-blue-300/80 leading-relaxed max-w-2xl font-mono">
                {'>'} Building secure, scalable web applications<br />
                {'>'} Spring Boot · React · PostgreSQL · MySQL<br />
                {'>'} Based in Noida, India
              </p>
            </div>

            <div className="flex justify-center lg:justify-start gap-8 mb-8">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-500 to-emerald-600 bg-clip-text text-transparent font-mono">
                    {s.value}
                  </div>
                  <div className="text-blue-400/70 text-sm font-mono tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-blue-600 to-emerald-700 text-white px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg shadow-md hover:shadow-blue-500/30 border border-blue-500/30 font-mono"
              >
                <span>VIEW PROJECTS</span>
                <i className="fas fa-terminal" />
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-3 bg-black/50 border border-blue-500/30 text-blue-400 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:bg-blue-500/10 shadow-md hover:border-blue-500/50 font-mono"
              >
                <span>CONTACT ME</span>
                <i className="fas fa-envelope" />
              </button>
            </div>
          </div>

          {/* Profile image: put your photo at /public/images/profile.jpg */}
          <div className="relative flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-emerald-600 rounded-full animate-pulse" />
              <div className="absolute inset-2 bg-black rounded-full overflow-hidden shadow-2xl border-4 border-blue-500/30">
                <img
                  src="/images/profile.jpg"
                  alt="Mayank Swaraj"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/384x384/000000/60a5fa?text=MS';
                  }}
                />
              </div>
              {[
                ['-top-4 -right-4', 'fa-code', '0s'],
                ['-bottom-4 -left-4', 'fa-database', '2s'],
                ['top-1/2 -right-8', 'fa-server', '4s'],
              ].map(([pos, icon, delay]) => (
                <div key={icon} style={{ animationDelay: delay }}
                  className={`absolute ${pos} w-16 h-16 bg-black/80 backdrop-blur-lg border border-blue-500/30 rounded-full flex items-center justify-center animate-float shadow-lg shadow-blue-500/20`}>
                  <i className={`fas ${icon} text-blue-400 text-xl`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Hero;