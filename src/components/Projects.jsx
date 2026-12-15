// TODO: add a `demo` URL to Bookiss and SnapPaste once their live links are ready.
const projects = [
  {
    name: 'Bookiss',
    icon: 'fa-book',
    desc: 'Hyperlocal book marketplace where readers buy and sell second-hand books and local bookstores list new inventory in their city. Stateless JWT auth with separate CLIENT and COMPANY roles, real-time JPQL search filtered by city, PIN code, category, condition and title, and a privacy-first buy-request flow that hides seller phone numbers until approval. Backed by JUnit 5 and MockMvc tests running in a GitHub Actions CI pipeline.',
    tags: ['Java', 'Spring Boot 3', 'Spring Security', 'MySQL', 'React Native'],
    source: 'https://github.com/may-ank-dot/bookish-full-stack',
  },
  {
    name: 'SnapPaste',
    icon: 'fa-lock',
    desc: 'Self-destructing snippet and confidential note vault. Notes are protected with PBKDF2 key derivation, AES-256-GCM encryption at rest and BCrypt passwords. Single-view links use pessimistic row locking for atomic burn-on-read, public endpoints are rate limited with Bucket4j, and expired records are purged by a scheduled worker. Concurrency-tested, built in CI with GitHub Actions and shipped as a non-root Docker image.',
    tags: ['Java 21', 'Spring Boot 3', 'Spring Security', 'MySQL', 'Docker'],
    source: 'https://github.com/may-ank-dot/snappaste',
  },
  {
    name: 'JobHub',
    icon: 'fa-briefcase',
    desc: 'Job portal with candidate and recruiter workflows, stateless JWT auth with role-based access control, and an AI-powered recommendation engine (NLP skill extraction, Jaccard similarity, weighted scoring) that matches candidates to jobs. Includes multi-criteria search with sorting and pagination, application tracking and recruiter dashboards.',
    tags: ['Java 21', 'Spring Boot', 'Spring Security', 'React', 'MySQL'],
    demo: 'https://jobhub-livid.vercel.app/',
    source: 'https://github.com/may-ank-dot/job_hub',
  },
];

const Projects = () => (
  <section id="projects" className="py-20">
    <div className="container mx-auto px-4 md:px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-mono">
        <span className="bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">&gt; PROJECTS</span>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p) => (
          <div key={p.name} className="flex flex-col rounded-2xl overflow-hidden shadow-2xl bg-black/60 border border-white/20 hover:border-white/60 transition-all duration-300 hover:-translate-y-2">
            <div className="h-40 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-white/15 to-gray-500/10" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <i className={`fas ${p.icon} text-6xl text-white/80`} />
              </div>
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-2 text-white font-mono">{p.name}</h3>
              <p className="text-gray-300 mb-4 font-mono text-sm leading-relaxed flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tags.map((t) => (
                  <span key={t} className="bg-white/10 text-gray-200 text-xs px-3 py-1 rounded-full border border-white/30 font-mono">{t}</span>
                ))}
              </div>
              <div className="flex gap-4 font-mono text-sm">
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="text-white hover:text-gray-300 transition">
                    <i className="fas fa-external-link-alt mr-2" />Live Demo
                  </a>
                )}
                <a href={p.source} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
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
