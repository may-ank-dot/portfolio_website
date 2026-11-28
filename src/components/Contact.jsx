import { useState } from 'react';

const socials = [
  { icon: 'fab fa-linkedin-in', url: 'https://linkedin.com/in/mayank-s-25b294178', label: 'LinkedIn' },
  { icon: 'fab fa-github', url: 'https://github.com/may-ank-dot', label: 'GitHub' },
];

const inputCls =
  'bg-black/50 border border-blue-500/30 w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-blue-300 font-mono placeholder-blue-500/50';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:mayankswaraj1998@gmail.com?subject=${subject}&body=${body}`;
  };

  const info = [
    { icon: 'fa-envelope', label: 'EMAIL', value: 'mayankswaraj1998@gmail.com' },
    { icon: 'fa-phone', label: 'PHONE', value: '+91 9576724028' },
    { icon: 'fa-map-marker-alt', label: 'LOCATION', value: 'Noida, India' },
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-mono">
          <span className="bg-gradient-to-r from-blue-500 to-emerald-600 bg-clip-text text-transparent">&gt; CONTACT</span>
        </h2>
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <div className="rounded-2xl p-8 shadow-2xl bg-black/50 border border-blue-500/20">
            <h3 className="text-2xl font-bold mb-6 text-blue-400 font-mono">&gt; CONTACT_INFO</h3>
            <div className="space-y-6">
              {info.map((i) => (
                <div key={i.label} className="flex items-center">
                  <div className="bg-blue-500/10 rounded-full p-3 mr-4 border border-blue-500/30 w-12 h-12 flex items-center justify-center shrink-0">
                    <i className={`fas ${i.icon} text-blue-400`} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-blue-400 font-mono">{i.label}</h4>
                    <p className="text-blue-300/80 font-mono break-all">{i.value}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex space-x-4">
              {socials.map((s) => (
                <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  className="bg-blue-500/10 w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-500/20 transition border border-blue-500/30 hover:border-blue-500/50">
                  <i className={`${s.icon} text-blue-400`} />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl p-8 shadow-2xl bg-black/50 border border-blue-500/20">
            <h3 className="text-2xl font-bold mb-6 text-blue-400 font-mono">&gt; SEND_MESSAGE</h3>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name" className="block text-blue-400/70 mb-2 font-mono">NAME</label>
                <input id="name" required type="text" value={form.name} onChange={set('name')} className={inputCls} placeholder="Enter your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-blue-400/70 mb-2 font-mono">EMAIL</label>
                <input id="email" required type="email" value={form.email} onChange={set('email')} className={inputCls} placeholder="Enter your email" />
              </div>
              <div>
                <label htmlFor="message" className="block text-blue-400/70 mb-2 font-mono">MESSAGE</label>
                <textarea id="message" required rows="4" value={form.message} onChange={set('message')} className={inputCls} placeholder="Type your message..." />
              </div>
              <button type="submit" className="bg-gradient-to-r from-blue-600 to-emerald-700 border border-blue-500/30 w-full py-3 rounded-lg font-medium hover:scale-105 transition text-white font-mono uppercase tracking-wider">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;