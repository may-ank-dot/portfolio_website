const timeline = [
  { year: '2022', title: 'Started B.Tech in CSE', desc: 'Began Computer Science and Engineering at Noida Institute of Engineering and Technology (NIET), Greater Noida' },
  { year: 'July 2025', title: 'Backend Development Intern at VFXB', desc: 'Built REST APIs with Node.js and Express.js, integrated MySQL, and secured endpoints with JWT and RBAC' },
  { year: 'Sep 2025', title: 'Internship Completed', desc: 'Wrapped up four months of remote backend work at VFXB (an EVU Venture)' },
  { year: '2025–26', title: 'Full-Stack Projects', desc: 'Built JobHub, SafeHUT and ShopNest with Spring Boot, React and PostgreSQL/MySQL' },
  { year: '2026', title: 'Graduating', desc: 'Completing B.Tech in Computer Science and Engineering' },
];

const Timeline = () => (
  <section id="timeline" className="relative py-24 overflow-hidden">
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-8 font-mono">
        <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-400 bg-clip-text text-transparent">&gt; TIMELINE</span>
      </h2>
      <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full" />
    </div>

    <div className="container mx-auto px-6 relative z-10">
      <div className="absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-blue-500 via-cyan-400 to-blue-600 -translate-x-1/2" />
      <div className="space-y-24">
        {timeline.map((item, idx) => (
          <div key={item.title} className={`relative flex items-center flex-col md:flex-row ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'} group`}>
            <div className={`w-full md:w-6/12 ${idx % 2 === 0 ? 'md:pr-8 text-center md:text-right' : 'md:pl-8 text-center md:text-left'} mt-20 md:mt-0`}>
              <div className="relative p-8 rounded-3xl border border-blue-500/30 bg-black/40 backdrop-blur-2xl shadow-2xl hover:border-blue-400/50 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                <div className="relative z-10">
                  <div className="inline-flex items-center px-6 py-3 mb-6 text-sm font-bold rounded-full border border-blue-500/30 bg-blue-500/10 font-mono">
                    <i className="fas fa-calendar-alt mr-3 text-blue-400" />
                    <span className="text-blue-300">{item.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-blue-400 font-mono">{item.title}</h3>
                  <p className="text-blue-300/80 leading-relaxed text-lg font-mono">{item.desc}</p>
                </div>
              </div>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-600 to-emerald-700 rounded-full border-4 border-black flex items-center justify-center z-10 shadow-2xl shadow-blue-500/30">
              <i className="fas fa-terminal text-white text-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Timeline;