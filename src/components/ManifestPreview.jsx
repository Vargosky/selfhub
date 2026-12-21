const SAMPLE_MANIFEST = `{
    "project_id": "demo-repo",
    "version": 1,
    "updated_at": "2026-12-18T20:55:00Z",
    "signing_key_id": "ed25519:SELFHUB_MAIN_PUB",
    "bundles": [
      {
        "seq": 1,
        "type": "base",
        "head_ref": "refs/heads/main",
        "file_hash_sha256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
        "size_bytes": 1048576,
        "mirrors": ["drive://mirror-a/9f86...bin", "drive://mirror-b/9f86...bin"],
        "timestamp_proof": "ots:pending"
      }
    ],
    "signature": "SIG_PLACEHOLDER"
  }`;
  
  export default function ManifestPreview() {
    return (
      <section id="manifest" className="border border-[#1f2e25] bg-[#0c100e] p-6">
        <div className="mb-3 flex items-center justify-between border-b border-[#1f2e25] pb-3">
          <div>
            <div className="text-xs text-[#ffb000]">03 // ESQUEMA DE ÍNDICE</div>
            <h2 className="text-lg font-bold text-[#f0f7f1]">manifest.json (Borrador)</h2>
          </div>
          <span className="text-xs text-[#7c9182]">UTF-8 / SIGNED</span>
        </div>
  
        <pre className="overflow-x-auto border border-[#1f2e25] bg-[#070908] p-4 text-xs leading-relaxed text-[#39ff88]">
          <code>{SAMPLE_MANIFEST}</code>
        </pre>
      </section>
    );
  }