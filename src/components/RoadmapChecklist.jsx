"use client";

import { useState } from "react";

const INITIAL_GOALS = [
  { id: "m1", phase: "F1", text: "Core CLI local: init, pack (base/inc), verify y restore", done: false },
  { id: "m2", phase: "F1", text: "Esquema manifest.json firmado + validación SHA-256", done: false },
  { id: "m3", phase: "F2", text: "Adaptador de espejos Drive con fallback N=2+", done: false },
  { id: "m4", phase: "F2", text: "Comando selfhub clone/pull reconstruyendo en temp", done: false },
  { id: "m5", phase: "F3", text: "Registro comunitario por PR + pruebas OpenTimestamps", done: false },
];

export default function RoadmapChecklist() {
  const [goals, setGoals] = useState(INITIAL_GOALS);

  function toggleGoal(id) {
    setGoals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }

  const completed = goals.filter((g) => g.done).length;

  return (
    <section id="roadmap" className="border border-[#1f2e25] bg-[#0c100e] p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1f2e25] pb-3">
        <div>
          <div className="text-xs text-[#ffb000]">02 // HOJA DE RUTA INTERACTIVA</div>
          <h2 className="text-lg font-bold text-[#f0f7f1]">Metas de Construcción</h2>
        </div>
        <div className="border border-[#1f2e25] bg-[#070908] px-3 py-1 text-xs text-[#39ff88]">
          PROGRESO: {completed}/{goals.length}
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {goals.map((goal) => (
          <li key={goal.id}>
            <button
              type="button"
              onClick={() => toggleGoal(goal.id)}
              className="flex w-full items-start gap-3 border border-[#1f2e25]/80 bg-[#070908] px-3 py-2.5 text-left text-xs transition hover:border-[#39ff88]/60 sm:text-sm"
            >
              <span className={goal.done ? "text-[#39ff88]" : "text-[#ffb000]"}>
                [{goal.done ? "X" : " "}]
              </span>
              <span className="text-[#7c9182]">{goal.phase}</span>
              <span className={goal.done ? "text-[#7c9182] line-through" : "text-[#dce8df]"}>
                {goal.text}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}