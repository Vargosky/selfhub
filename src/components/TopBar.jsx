export default function TopBar() {
    return (
      <header className="border-b border-[#1f2e25] bg-[#0c100e]/95">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-[#39ff88]" />
            <span className="font-bold tracking-widest text-[#39ff88]">
              SELFHUB.CL
            </span>
            
          </div>
  
          <nav className="flex items-center gap-8 text-[#7c9182]">
            <a href="#pipeline" className="hover:text-[#39ff88]">FLUJO</a>
            <a href="#roadmap" className="hover:text-[#39ff88]">METAS</a>
            <a href="#manifest" className="hover:text-[#39ff88]">MANIFIESTO</a>
          </nav>
        </div>
      </header>
    );
  }