const STEPS = [
    {
      code: "PASO 1",
      title: "BUNDLE + CIFRADO",
      detail: "git bundle (base/incremental) -> age / AES-256 -> <sha256>.bin con padding opcional.",
      estado: "Implementando",
    },
    {
      code: "PASO 2",
      title: "ALMACENAMIENTO FRÍO",
      detail: "Replicación en N espejos (Google Drive) sin nombres legibles.",
      estado: "Conceptual",
    },
    {
      code: "PASO 3",
      title: "BITÁCORA POR CORREO",
      detail: "Cuenta madre aislada + buzones espejo como índice cronológico de hashes.",
      estado: "Conceptual",
    },
    {
      code: "PASO 4",
      title: "PRUEBA DE EXISTENCIA",
      detail: "Anclaje de raíces/hashes vía OpenTimestamps o cadena económica.",
      estado: "Conceptual",
    },
    {
      code: "PASO 5",
      title: "CAPA COMUNITARIA",
      detail: "Catálogo estático + punteros con #fragmento en cliente y firmas de autoría.",
      estado: "Conceptual",
    },
  ];
  
  export default function PipelineBoard() {
    return (
      <section id="pipeline" className="space-y-3">
        <div className="flex items-center justify-between text-xs text-[#7c9182]">
          <span>01 // PIPELINE DE DISTRIBUCIÓN</span>
          <span>[5 ETAPAS]</span>
        </div>
  
        <div className="grid gap-3 md:grid-cols-5">
          {STEPS.map((step) => (
            <article
              key={step.code}
              className="flex flex-col justify-between border border-[#1f2e25] bg-[#0c100e] p-4"
            >
              <div>
                <div className="text-[11px] text-[#ffb000]">{step.code}</div>
                <h2 className="mt-1 text-sm font-bold text-[#f0f7f1]">{step.title}</h2>
                <p className="mt-2 text-xs leading-relaxed text-[#9cb0a2]">{step.detail}</p>
              </div>
              <div className="mt-4 border-t border-[#1f2e25] pt-2 text-[10px] text-[#39ff88]">
                {step.estado}
              </div>
            </article>
          ))}
        </div>
      </section>
    );
  }