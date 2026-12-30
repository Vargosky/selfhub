export const HERO_META = {
  eyebrow: "REPOSITORIOS EN BLOQUES CIFRADOS",
  status: "ESTADO: SANDBOX_DEMO_V0_0_1",
  title: "SELFHUB",
  sampleCommand:
    "openssl enc -d -aes-256-cbc -pbkdf2 -in ./demo/d20e7dcff236bc880420909acf427369dd3785e1e94ac5588963bcc523e9b1ed.bin -out ./out/check.bundle && git bundle verify ./out/check.bundle",
};

export const DEMO_SANDBOX = {
  mode: "DEMO / PUBLIC",
  ref: "origin/main",
  commit: "fbc3986a4d389ac85fca3bd5bd587ae657d689db",
  cipher: "aes-256-cbc-pbkdf2",
  artifact: "demo/d20e7dcff236bc880420909acf427369dd3785e1e94ac5588963bcc523e9b1ed.bin",
  sha256: "d20e7dcff236bc880420909acf427369dd3785e1e94ac5588963bcc523e9b1ed",
  sizeBytes: 66720,
  demoPassphrase: "1+2-3*4/5",
  warning:
    "Clave exclusiva de demostración pública. Para respaldos reales usa una frase larga y única fuera del repositorio.",
};

export const MANIFESTO_PARAGRAPHS = [
  {
    id: "summary",
    spacing: "mt-4",
    segments: [
      { type: "text", value: "Sistema comunitario y personal para empaquetar repositorios Git con " },
      { type: "code", value: "git bundle" },
      { type: "text", value: ", cifrarlos en local con OpenSSL (" },
      { type: "code", value: "AES-256-CBC" },
      { type: "text", value: " + " },
      { type: "code", value: "PBKDF2" },
      { type: "text", value: ") o " },
      { type: "code", value: "age" },
      {
        type: "text",
        value: ", renombrar cada bloque por su huella SHA-256, replicarlo en Google Drive y verificar su historial sin depender de un servidor central.",
      },
    ],
  },
  {
    id: "tl-dr",
    spacing: "mt-3",
    segments: [
      { type: "lead", value: "Es decir: " },
      {
        type: "text",
        value: "te haces tus propias copias de seguridad de tus repositorios de Git, cifradas en tu máquina y repartidas entre múltiples Drives, de forma que solo tú puedes recuperarlas. Sin servidores de por medio, sin depender de nadie.",
      },
    ],
  },
  {
    id: "demo-status",
    spacing: "mt-3",
    segments: [
      { type: "lead", value: "Avance actual: " },
      { type: "text", value: "el flujo local ya está validado con el bloque público " },
      { type: "code", value: "d20e7dcff...e9b1ed.bin" },
      { type: "text", value: " (66.720 bytes, commit " },
      { type: "code", value: "fbc3986" },
      { type: "text", value: ", clave demo " },
      { type: "code", value: "1+2-3*4/5" },
      { type: "text", value: ") y comprobado con " },
      { type: "code", value: "git bundle verify" },
      { type: "text", value: ". El siguiente hito es el manifiesto firmado y la automatización de espejos." },
    ],
  },
  {
    id: "centralization",
    spacing: "mt-6",
    segments: [
      {
        type: "text",
        value: "La centralización del software libre crea vínculos difíciles de romper y empuja todo hacia plataformas de pago. Nada es gratis, lo sabemos; pero podemos usar lo que nos dan a cambio de nuestros datos en nuestro propio beneficio. Este proyecto nace como un aporte al software libre, para liberarlo de la censura que trae consigo la suma de gobierno más IA.",
      },
    ],
  },
  {
    id: "resilience",
    spacing: "mt-3",
    segments: [
      {
        type: "text",
        value: "Poseer nuestros propios repositorios hace inviable la denegación de servicio a todos de una sola vez. No es la solución: solo la hace más lenta y más costosa. Pero depende de cada uno tener respaldos en distintas cuentas.",
      },
    ],
  },
  {
    id: "disclaimer",
    spacing: "mt-6",
    segments: [
      { type: "lead", value: "Aclaración: " },
      {
        type: "text",
        value: "esto no está hecho para infringir propiedad intelectual, sino para dificultar la censura de los gobiernos. Por la libertad de expresión y de periodismo se crea ",
      },
      { type: "brand", value: "SelfHub" },
      { type: "text", value: "." },
    ],
  },
];