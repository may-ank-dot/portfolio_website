const About = () => {
  const stats = [
    { value: '3', label: 'Full-Stack Projects', color: 'text-white' },
    { value: '3 months', label: 'Backend Internship', color: 'text-white' },
    { value: 'B.Tech', label: 'CSE, NIET', color: 'text-gray-300' },
    { value: '2026', label: 'Graduating', color: 'text-gray-300' },
  ];
  const skills = [
    { icon: 'fas fa-leaf', label: 'Spring Boot APIs' },
    { icon: 'fas fa-lock', label: 'JWT & RBAC' },
    { icon: 'fab fa-react', label: 'React Frontends' },
    { icon: 'fas fa-database', label: 'PostgreSQL & MySQL' },
  ];
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono">
            <span className="bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">&gt; ABOUT</span>
          </h2>
          <div className="w-28 h-1 bg-gradient-to-r from-white to-gray-500 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-auto group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white via-gray-400 to-gray-600 opacity-20 blur-3xl animate-pulse" />
              <div className="absolute inset-2 bg-black rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-700 border-4 border-white/20">
                <img
                  src="/images/p2.png"
                  alt="Mayank Swaraj"
                  className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full object-cover border-4 border-white/30 shadow-lg"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://via.placeholder.com/288x288/000000/ffffff?text=MS';
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="text-center p-6 bg-black/60 rounded-xl border border-white/20 backdrop-blur-sm hover:scale-105 hover:border-white/50 transition-all duration-300 shadow-lg hover:shadow-white/10">
                  <div className={`text-3xl font-extrabold mb-2 font-mono ${s.color}`}>{s.value}</div>
                  <div className="text-gray-400 font-mono text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h3 className="text-3xl font-extrabold text-white mb-6 font-mono">&gt; WHOAMI</h3>
              <p className="text-gray-300 text-lg leading-loose mb-6 font-mono">
                [mayank@dev]~# I'm a <span className="text-white font-bold">Full-Stack Developer</span> who builds
                secure, scalable web applications with <span className="text-white font-bold">React</span> on the frontend and
                <span className="text-white font-bold"> Spring Boot</span> on the backend.
              </p>
              <p className="text-gray-300 text-lg leading-loose font-mono">
                [mayank@dev]~# I've implemented JWT authentication, role-based access control and paginated REST APIs
                on PostgreSQL and MySQL, and I interned as a Backend Developer at VFXB (an EVU Venture).<br />I have completed my
                B.Tech in Computer Science and Engineering at NIET, Greater Noida in 2026.
              </p>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-white mb-6 font-mono">&gt; CORE_COMPETENCIES</h4>
              <div className="grid grid-cols-2 gap-4">
                {skills.map((s) => (
                  <div key={s.label} className="flex items-center space-x-3 p-3 bg-black/60 rounded-lg border border-white/20 hover:bg-white/10 hover:border-white/50 transition-all duration-300">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0">
                      <i className={`${s.icon} text-black text-sm`} />
                    </div>
                    <span className="text-gray-200 font-mono text-sm">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default About; 