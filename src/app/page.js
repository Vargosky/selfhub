import TopBar from "@/components/TopBar";
import HeroManifesto from "@/components/HeroManifesto";
import PipelineBoard from "@/components/PipelineBoard";
import RoadmapChecklist from "@/components/RoadmapChecklist";
import ManifestPreview from "@/components/ManifestPreview";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-10" />

      <TopBar />

      <main className="relative z-20 mx-auto max-w-6xl space-y-6 px-4 py-8">
        <HeroManifesto />
        <PipelineBoard />
        <div className="grid gap-6 lg:grid-cols-2">
          <RoadmapChecklist />
          <ManifestPreview />
        </div>
      </main>
    </div>
  );
}