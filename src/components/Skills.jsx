import { motion } from 'framer-motion';

const categories = [
  { title: 'LANGUAGES', icon: 'fa-code', skills: ['Java', 'JavaScript', 'SQL'] },
  { title: 'FRONTEND', icon: 'fa-laptop-code', skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'] },
  { title: 'BACKEND', icon: 'fa-server', skills: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'RESTful APIs', 'JWT Authentication', 'Node.js', 'Express.js'] },
  { title: 'DATABASES', icon: 'fa-database', skills: ['PostgreSQL', 'MySQL'] },
  { title: 'DEV TOOLS', icon: 'fa-tools', skills: ['Git', 'GitHub', 'Docker', 'Postman', 'JUnit 5', 'Linux CLI'] },
  { title: 'CORE CS', icon: 'fa-microchip', skills: ['OOP', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems', 'Computer Networks'] },
];

const Skills = () => (
  <section id="skills" className="py-20 relative overflow-hidden">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 font-mono">
          <span className="bg-gradient-to-r from-blue-500 to-emerald-600 bg-clip-text text-transparent">&gt; SKILLS</span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-emerald-600 mx-auto mb-4 rounded-full" />
        <p className="text-blue-300/80 max-w-2xl mx-auto font-mono">
          Java and Spring Boot on the backend, React on the frontend.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-black/50 border border-blue-500/20 hover:border-blue-500/50 transition-colors"
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 border-2 border-blue-500/40 rounded-lg flex items-center justify-center mr-4 text-blue-400">
                <i className={`fas ${c.icon} text-xl`} />
              </div>
              <h3 className="text-xl font-bold font-mono text-blue-400">{c.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <span key={s} className="bg-blue-500/10 text-blue-300 text-sm px-3 py-1 rounded-full border border-blue-500/30 font-mono">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
export default Skills;