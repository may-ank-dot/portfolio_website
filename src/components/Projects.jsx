// TODO: replace each demo/source URL with your real links from the resume.
const projects = [
  {
    name: 'JobHub',
    icon: 'fa-briefcase',
    desc: 'Job portal with candidate and recruiter workflows, stateless JWT auth with role-based access control, and an AI-powered recommendation engine (NLP skill extraction, Jaccard similarity, weighted scoring) that matches candidates to jobs. Includes multi-criteria search with sorting and pagination, application tracking and recruiter dashboards.',
    tags: ['Java 21', 'Spring Boot', 'Spring Security', 'React', 'MySQL'],
    demo: 'https://jobhub-livid.vercel.app/',
    source: 'https://github.com/may-ank-dot/job_hub',
  },
  {
    name: 'SafeHUT',
    icon: 'fa-comments',
    desc: 'Cross-platform anonymous chat app where users create and join rooms without registration. Real-time messaging over Spring WebSockets, PostgreSQL schemas with paginated message retrieval, and a privacy-focused in-app browser with incognito on by default.',
    tags: ['Java', 'Spring Boot', 'WebSockets', 'PostgreSQL', 'Flutter'],
    source: '#',
  },
  {
    name: 'ShopNest',
    icon: 'fa-shopping-cart',
    desc: 'E-commerce platform with Spring Boot REST APIs for product catalogs, shopping carts and order processing, plus authentication and relational PostgreSQL schemas for inventory and order management.',
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    source: 'https://github.com/may-ank-dot/ShopNest',
  },
];

const Projects = () => (
  <section id="projects" className="py-20">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-mono">
        <span className="bg-gradient-to-r from-blue-500 to-emerald-600 bg-clip-text text-transparent">&gt; PROJECTS</span>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <div key={p.name} className="flex flex-col rounded-2xl overflow-hidden shadow-2xl bg-black/50 border border-blue-500/20 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2">
            <div className="h-40 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 to-emerald-700/40" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <i className={`fas ${p.icon} text-6xl text-blue-400/80`} />
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-2 text-blue-400 font-mono">{p.name}</h3>
              <p className="text-blue-300/80 mb-4 font-mono text-sm leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((t) => (
                  <span key={t} className="bg-blue-500/10 text-blue-400 text-xs px-3 py-1 rounded-full border border-blue-500/30 font-mono">{t}</span>
                ))}
              </div>
              <div className="flex gap-4 font-mono text-sm">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:text-emerald-300">
                    <i className="fas fa-external-link-alt mr-2" />Live Demo
                  </a>
                )}
                <a href={p.source} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300">
                  <i className="fab fa-github mr-2" />Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Projects;