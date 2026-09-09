'use client';

export default function Overlay() {
  return (
    <div
      suppressHydrationWarning
      className="fixed inset-0 w-full h-full pointer-events-none flex flex-col justify-between p-8 md:p-16 z-10 text-white select-none"
    >
      {/* Header / Navbar */}
      <header className="flex justify-between items-center w-full">
        <div className="pointer-events-auto">
          <h1 className="text-xl md:text-2xl font-bold tracking-wider bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent cursor-pointer">
            PORTFOLIO 3D
          </h1>
        </div>
        <nav className="flex gap-6 pointer-events-auto text-sm font-medium">
          <a href="#about" className="hover:text-indigo-400 transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-indigo-400 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-indigo-400 transition-colors">
            Contact
          </a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="max-w-xl my-auto">
        <div className="inline-block px-3 py-1 mb-4 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
          Interactive WebGL Experience
        </div>
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight mb-4">
          Creative Developer & 3D Designer
        </h2>
        <p className="text-slate-400 text-base md:text-lg mb-8 leading-relaxed">
          Crafting immersive web experiences with Next.js, React Three Fiber, and high-performance WebGL graphics. Drag anywhere on screen to orbit the 3D scene.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 pointer-events-auto">
          <button
            onClick={() => alert('Welcome! Interactive 3D Portfolio initialized.')}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-lg shadow-indigo-600/30 transition-all transform active:scale-95 cursor-pointer"
          >
            Explore Work
          </button>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-medium backdrop-blur-md transition-all transform active:scale-95 flex items-center gap-2 cursor-pointer"
          >
            Get In Touch
          </a>
        </div>
      </main>

      {/* Footer / Status indicator */}
      <footer className="flex justify-between items-center text-xs text-slate-500">
        <div>
          <span>Drag background to orbit canvas</span>
        </div>
        <div className="flex items-center gap-2 pointer-events-auto">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-slate-400 font-mono">Status: Active</span>
        </div>
      </footer>
    </div>
  );
}
