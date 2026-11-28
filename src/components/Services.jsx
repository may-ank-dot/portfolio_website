const services = [
  { title: 'REST API Development', icon: 'fas fa-plug', desc: 'Spring Boot and Node.js/Express APIs built from scratch, tested with Postman and JUnit 5' },
  { title: 'Authentication & Security', icon: 'fas fa-shield-alt', desc: 'Stateless JWT authentication and role-based access control with Spring Security' },
  { title: 'Full-Stack Web Apps', icon: 'fas fa-code', desc: 'Responsive React and Tailwind CSS frontends connected to secure backends' },
  { title: 'Database Design', icon: 'fas fa-database', desc: 'Relational schemas, Spring Data JPA/Hibernate and pagination on PostgreSQL and MySQL' },
  { title: 'Real-Time Features', icon: 'fas fa-bolt', desc: 'WebSocket-based messaging and live updates with Spring WebSockets' },
  { title: 'Debugging & Optimization', icon: 'fas fa-bug', desc: 'Tracing request-response flows and analyzing logs to fix backend issues' },
];

const Services = () => (
  <section id="services" className="py-24 relative overflow-hidden">
    <div className="max-w-screen-2xl mx-auto px-4 relative z-10">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-8 font-mono">
          <span className="bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-400 bg-clip-text text-transparent">&gt; WHAT_I_BUILD</span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded-full" />
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((s) => (
          <div key={s.title} className="group relative bg-black/40 backdrop-blur-2xl rounded-3xl p-8 border border-blue-500/20 shadow-2xl hover:border-green-400/50 transition-all duration-500 overflow-hidden hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
            <div className="relative z-10">
              <div className="w-20 h-20 mb-6 bg-gradient-to-br from-blue-600 to-emerald-700 rounded-3xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-lg shadow-green-500/20">
                <i className={`${s.icon} text-white text-3xl`} />
              </div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4 font-mono">{s.title}</h3>
              <p className="text-blue-300/80 leading-relaxed text-lg font-mono">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
export default Services;