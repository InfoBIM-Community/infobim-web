/* Hero carousel. Edit INFOBIM_MEDIA to swap the owner's videos and images.

   Each item:
   - type     "image" | "video" | "youtube" | "vimeo"
              Optional. Guessed from src when omitted:
              .mp4 / .webm -> video, a YouTube URL -> youtube, a Vimeo URL -> vimeo, otherwise image.
   - src      Site path (for example "media/photo.jpg" or "media/clip.mp4")
              or a YouTube/Vimeo watch or embed URL.
   - poster   Optional image shown before a local video plays.
   - caption  Plain sentences in pt, en and es. No prices, and no technical
              acronyms in these lines.

   Local video is muted and plays inline. YouTube and Vimeo load only when
   that slide is shown. Image slides advance on their own; that pauses on
   hover or focus, while a video slide is open, and when the visitor prefers
   reduced motion.
*/
var INFOBIM_MEDIA = [
  {
    type: "image",
    src: "media/drawing-sheets-layers.png",
    caption: {
      pt: "Plantas e pranchas da obra abertas no mesmo projeto, com controle de camadas.",
      en: "Project drawings and sheets opened in the same workspace, with layer control.",
      es: "Planos y láminas de la obra abiertos en el mismo proyecto, con control de capas."
    }
  },
  {
    type: "youtube",
    src: "https://www.youtube.com/watch?v=ZN7RBcjkqV4",
    caption: {
      pt: "F.E.L.A. · openBIM Hackathon 2026 - Exemplo real: IA trabalhando com padrões abertos e verificação determinística num problema de engenharia.",
      en: "F.E.L.A. · openBIM Hackathon 2026 - Real example: AI working with open standards and deterministic checking on an engineering problem.",
      es: "F.E.L.A. · openBIM Hackathon 2026 - Ejemplo real: IA trabajando con estándares abiertos y verificación determinista en un problema de ingeniería."
    }
  }
];
