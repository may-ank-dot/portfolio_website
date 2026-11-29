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
          <span className="bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">&gt; SKILLS</span>
        </h2>
        <div className="w-32 h-1 bg-gradient-to-r from-white to-gray-500 mx-auto mb-4 rounded-full" />
        <p className="text-gray-300 max-w-2xl mx-auto font-mono">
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
            className="p-6 rounded-2xl bg-black/60 border border-white/20 hover:border-white/60 transition-colors"
          >
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 border-2 border-white/40 rounded-lg flex items-center justify-center mr-4 text-white">
                <i className={`fas ${c.icon} text-xl`} />
              </div>
              <h3 className="text-xl font-bold font-mono text-white">{c.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {c.skills.map((s) => (
                <span key={s} className="bg-white/10 text-gray-200 text-sm px-3 py-1 rounded-full border border-white/30 font-mono">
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