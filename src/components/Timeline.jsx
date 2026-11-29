const timeline = [
  { year: '2022', title: 'Started B.Tech in CSE', desc: 'Began Computer Science and Engineering at Noida Institute of Engineering and Technology (NIET), Greater Noida' },
  { year: 'July 2025', title: 'Backend Development Intern at VFXB', desc: 'Built REST APIs with Node.js and Express.js, integrated MySQL, and secured endpoints with JWT and RBAC' },
  { year: 'Sep 2025', title: 'Internship Completed', desc: 'Wrapped up four months of remote backend work at VFXB (an EVU Venture)' },
  { year: '2025–26', title: 'Full-Stack Projects', desc: 'Built JobHub, SafeHUT and ShopNest with Spring Boot, React and PostgreSQL/MySQL' },
  { year: '2026', title: 'Graduated', desc: 'Completed B.Tech in Computer Science and Engineering' },
];

const Timeline = () => (
  <section id="timeline" className="relative py-24 overflow-hidden">
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-8 font-mono">
        <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">&gt; TIMELINE</span>
      </h2>
      <div className="w-32 h-1 bg-gradient-to-r from-white to-gray-500 mx-auto rounded-full" />
    </div>

    <div className="container mx-auto px-6 relative z-10">
      {/* Vertical connecting line */}
      <div className="absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-white/20 via-white to-white/20 -translate-x-1/2 rounded-full" />

      <div className="space-y-24">
        {timeline.map((item, idx) => (
          <div key={item.title} className={`relative flex items-center flex-col md:flex-row ${idx % 2 === 0 ? '' : 'md:flex-row-reverse'} group`}>
            <div className={`w-full md:w-6/12 ${idx % 2 === 0 ? 'md:pr-8 text-center md:text-right' : 'md:pl-8 text-center md:text-left'} mt-20 md:mt-0`}>
              <div className="relative p-8 rounded-3xl border border-white/20 bg-black/70 backdrop-blur-sm hover:border-white/60 transition-all duration-500 hover:-translate-y-1 overflow-hidden">
                <div className="relative z-10">
                  <div className="inline-flex items-center px-6 py-3 mb-6 text-sm font-bold rounded-full border border-white/30 bg-white/10 font-mono">
                    <i className="fas fa-calendar-alt mr-3 text-white" />
                    <span className="text-gray-200">{item.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white font-mono">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed text-lg font-mono">{item.desc}</p>
                </div>
              </div>
            </div>

            {/* Timeline dot */}
            <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-black rounded-full border-4 border-white flex items-center justify-center z-10 shadow-2xl shadow-white/30">
              <i className="fas fa-terminal text-white text-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Timeline;