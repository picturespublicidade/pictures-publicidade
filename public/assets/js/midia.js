// Vídeos do player, por ID (o mesmo do atributo data-video no HTML).
//   mp4        caminho do arquivo, ex.: "/assets/video/filme-dubom-1080p.mp4"
//   av1, hevc  opcionais, para filmes longos: o mesmo vídeo em formatos mais eficientes;
//              o navegador usa o primeiro que souber tocar e o mp4 fica de reserva
//   youtube    só o ID do vídeo; quando preenchido, vale no lugar dos arquivos
//   poster     imagem mostrada antes de o vídeo começar
//   formato    "16:9" ou "9:16"
// Com mp4 e youtube vazios, o player abre e mostra "vídeo em breve".
const MIDIA = {
  "showreel": {
    mp4: "/assets/video/showreel-2-1080p.mp4", youtube: "", poster: "/assets/img/showreel-2.webp",
    titulo: "Showreel", credito: "Pictures · 30 s", formato: "16:9",
  },

  // Comerciais e institucionais, na ordem da página Filmes
  "filme-prontovet-1": {
    mp4: "/assets/video/filme-prontovet-1-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-prontovet-1-hd-1920.webp",
    titulo: "25 anos de cuidado", credito: "Prontovet · institucional", formato: "16:9",
  },
  "filme-dubom": {
    av1: "/assets/video/filme-dubom-1080p.av1.mp4", hevc: "/assets/video/filme-dubom-1080p.hevc.mp4",
    mp4: "/assets/video/filme-dubom-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-dubom-hd-1920.webp",
    titulo: "Salada de frutas", credito: "Dubom Temperos · receita", formato: "16:9",
  },
  "filme-prontovet-2": {
    mp4: "/assets/video/filme-prontovet-2-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-prontovet-2-hd-1920.webp",
    titulo: "Dia do Médico Veterinário", credito: "Prontovet · comercial", formato: "16:9",
  },
  "filme-dubom-2": {
    av1: "/assets/video/filme-dubom-2-1080p.av1.mp4", hevc: "/assets/video/filme-dubom-2-900p.hevc.mp4",
    mp4: "/assets/video/filme-dubom-2-720p.mp4", youtube: "", poster: "/assets/img/filmes/filme-dubom-2-hd-1920.webp",
    titulo: "Bolo de chocolate", credito: "Dubom Temperos · receita", formato: "16:9",
  },
  "filme-dubom-3": {
    mp4: "/assets/video/filme-dubom-3-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-dubom-3-hd-1920.webp",
    titulo: "Temperando com amor", credito: "Dubom Temperos · institucional", formato: "16:9",
  },
  "filme-prontovet-3": {
    mp4: "/assets/video/filme-prontovet-3-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-prontovet-3-hd-1920.webp",
    titulo: "Amor e dedicação aos animais", credito: "Prontovet · institucional", formato: "16:9",
  },
  "filme-dubom-4": {
    av1: "/assets/video/filme-dubom-4-1080p.av1.mp4", hevc: "/assets/video/filme-dubom-4-1080p.hevc.mp4",
    mp4: "/assets/video/filme-dubom-4-720p.mp4", youtube: "", poster: "/assets/img/filmes/filme-dubom-4-hd-1920.webp",
    titulo: "Peru suculento", credito: "Dubom Temperos · receita", formato: "16:9",
  },
  "filme-prontovet-4": {
    mp4: "/assets/video/filme-prontovet-4-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-prontovet-4-hd-1920.webp",
    titulo: "Feliz Natal", credito: "Prontovet · campanha de Natal", formato: "16:9",
  },
  "filme-prontovet-5": {
    mp4: "/assets/video/filme-prontovet-5-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-prontovet-5-hd-1920.webp",
    titulo: "Boas festas", credito: "Prontovet · campanha de fim de ano", formato: "16:9",
  },
  "filme-prontovet-6": {
    mp4: "/assets/video/filme-prontovet-6-1080p.mp4", youtube: "", poster: "/assets/img/filmes/filme-prontovet-6-hd-1920.webp",
    titulo: "Um próspero ano novo", credito: "Prontovet · campanha de Natal", formato: "16:9",
  },
};
