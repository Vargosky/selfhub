export const HERO_META = {
    eyebrow: "REPOSITORIOS EN BLOQUES CIFRADOS",
    status: "ESTADO: FASE_CONCEPTUAL_MVP",
    title: "SELFHUB",
    sampleCommand: "npx selfhub-cli clone selfhub://demo-repo#key=BASE64_PUB_OR_TOKEN",
  };
  
  export const MANIFESTO_PARAGRAPHS = [
    {
      id: "summary",
      spacing: "mt-4",
      segments: [
        { type: "text", value: "Sistema comunitario y personal para empaquetar repositorios Git con " },
        { type: "code", value: "git bundle" },
        { type: "text", value: ", cifrarlos en local con " },
        { type: "code", value: "age" },
        {
          type: "text",
          value: " o AES-256, replicar bloques en Google Drive y reconstruirlos mediante manifiestos firmados sin depender de un servidor central.",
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