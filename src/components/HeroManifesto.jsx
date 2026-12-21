import CopyCommandBox from "@/components/CopyCommandBox";
import { HERO_META, MANIFESTO_PARAGRAPHS } from "@/data/heroManifesto";

function renderSegment(segment, index) {
  switch (segment.type) {
    case "code":
      return (
        <code key={index} className="text-[#39ff88]">
          {segment.value}
        </code>
      );
    case "lead":
      return (
        <span key={index} className="font-semibold text-[#e6f2ea]">
          {segment.value}
        </span>
      );
    case "brand":
      return (
        <span key={index} className="text-[#39ff88]">
          {segment.value}
        </span>
      );
    default:
      return <span key={index}>{segment.value}</span>;
  }
}

export default function HeroManifesto() {
  return (
    <section className="border border-[#1f2e25] bg-[#0c100e] p-6 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#1f2e25] pb-3 text-xs text-[#ffb000]">
        <span>{HERO_META.eyebrow}</span>
        <span>{HERO_META.status}</span>
      </div>

      <h1 className="text-3xl font-bold tracking-tight text-[#f0f7f1] sm:text-5xl">
        {HERO_META.title}
        <span className="cursor-blink ml-2 inline-block text-[#39ff88]">_</span>
      </h1>

      {MANIFESTO_PARAGRAPHS.map((paragraph) => (
        <p
          key={paragraph.id}
          className={`${paragraph.spacing} max-w-3xl text-sm leading-relaxed text-[#a8bdb0] sm:text-base`}
        >
          {paragraph.segments.map((segment, index) => renderSegment(segment, index))}
        </p>
      ))}

      {/*<CopyCommandBox command={HERO_META.sampleCommand} />*/}
    </section>
  );
}