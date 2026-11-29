const Footer = () => {
  return (
    <footer className="relative py-12 text-center overflow-hidden">
      <div className="relative z-10 bg-black/80 backdrop-blur-xl border border-white/20 rounded-3xl p-8 mx-6 md:mx-auto max-w-lg shadow-lg shadow-white/5">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-white via-gray-300 to-gray-500 bg-clip-text text-transparent animate-pulse font-mono">
          &gt; SYSTEM_READY
        </h2>
        <p className="text-gray-400 mb-4 font-mono">© 2026 Mayank Swaraj. ALL RIGHTS RESERVED.</p>
        <div className="flex justify-center gap-6 mt-4">
          <p className="text-gray-500 font-mono text-sm">
            [mayank@dev]~#
          </p>
        </div>
      </div>
    </footer>
  );
};
export default Footer;