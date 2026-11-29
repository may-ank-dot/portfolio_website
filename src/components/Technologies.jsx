import { useState } from 'react';

const technologies = [
  { name: 'Java', category: 'backend', icon: 'fab fa-java' },
  { name: 'Spring Boot', category: 'backend', icon: 'fas fa-leaf' },
  { name: 'Spring Security', category: 'backend', icon: 'fas fa-shield-alt' },
  { name: 'Hibernate / JPA', category: 'backend', icon: 'fas fa-layer-group' },
  { name: 'Node.js', category: 'backend', icon: 'fab fa-node-js' },
  { name: 'React JS', category: 'frontend', icon: 'fab fa-react' },
  { name: 'JavaScript', category: 'frontend', icon: 'fab fa-js' },
  { name: 'HTML5', category: 'frontend', icon: 'fab fa-html5' },
  { name: 'CSS3 / Tailwind', category: 'frontend', icon: 'fab fa-css3-alt' },
  { name: 'PostgreSQL', category: 'db', icon: 'fas fa-database' },
  { name: 'MySQL', category: 'db', icon: 'fas fa-database' },
  { name: 'Git / GitHub', category: 'tools', icon: 'fab fa-git-alt' },
  { name: 'Docker', category: 'tools', icon: 'fab fa-docker' },
  { name: 'Postman', category: 'tools', icon: 'fas fa-paper-plane' },
  { name: 'JUnit 5', category: 'tools', icon: 'fas fa-vial' },
  { name: 'Linux CLI', category: 'tools', icon: 'fab fa-linux' },
];

const Technologies = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [techFilter, setTechFilter] = useState('all');

  const filtered = technologies.filter(
    (t) =>
      (techFilter === 'all' || t.category === techFilter) &&
      t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="technologies" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-8 tracking-wide font-mono">
            <span className="bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent">&gt; TOOLSET</span>
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-white to-gray-500 mx-auto rounded-full mb-8" />
          <p className="text-gray-300 text-xl max-w-3xl mx-auto font-mono">
            [mayank@dev]~# Technologies and tools I use for development
          </p>
        </div>

        <div className="mb-16">
          <div className="max-w-md mx-auto mb-12 relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="search technologies..."
              className="w-full px-6 py-4 pl-14 bg-black/60 border border-white/30 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white backdrop-blur-lg font-mono"
            />
            <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" />
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {['all', 'backend', 'frontend', 'db', 'tools'].map((f) => (
              <button
                key={f}
                onClick={() => setTechFilter(f)}
                className={`px-6 py-3 font-semibold rounded-2xl border backdrop-blur-xl transition-all duration-300 font-mono uppercase tracking-wider text-sm
                  ${techFilter === f
                    ? 'text-black border-white bg-white'
                    : 'text-gray-300 border-white/30 bg-black/40 hover:bg-white/10 hover:border-white/60'}`}
              >
                {f === 'all' ? 'All Tools' : f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {filtered.map((t) => (
            <div key={t.name} className="bg-black/60 rounded-2xl border-2 border-white/20 backdrop-blur-lg p-6 text-center hover:bg-white/10 hover:border-white/60 transition-all duration-300 hover:-translate-y-2">
              <div className="w-16 h-16 mx-auto mb-4 bg-white rounded-2xl flex items-center justify-center shadow-lg shadow-white/10">
                <i className={`${t.icon} text-black text-2xl`} />
              </div>
              <h4 className="text-gray-200 font-bold text-base font-mono">{t.name}</h4>
            </div>
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-gray-400 font-mono">No technologies match your search.</p>
          )}
        </div>
      </div>
    </section>
  );
};
export default Technologies;