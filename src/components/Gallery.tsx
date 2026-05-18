import { useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { ChevronRight, ChevronLeft } from "lucide-react";

const IMAGES = [
  { images: ["/integrantes/galeria/3 anos de ponto cego 08 de abril 2023.png"], title: "3 ANOS DE PONTO CEGO", date: "08.04.2023", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/feirinha infernal 30 junho 2023.png"], title: "FEIRINHA INFERNAL", date: "30.06.2023", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/inferninho/inferninho no dia 30.06.png"], title: "INFERNINHO", date: "30.06.2023", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/rock_dia_dos_pais/ROCKDIA DOS PAIS FEST - Abutre's Moto Clube Raça em Extinção .jpg"], title: "ROCKDIA DOS PAIS FEST", date: "13.08.2023", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/HORROR CHRISTMAS NECROFEST 2 DIA 23 DE DEzZ 2023.png"], title: "HORROR CHRISTMAS NECROFEST 2", date: "23.12.2023", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/15 anos fita k7 em santana 29 de dez 2023.png"], title: "15 ANOS FITA K7 EM SANTANA", date: "29.12.2023", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/ensaio aberto mocambo do norte 2024.png"], title: "ENSAIO ABERTO MOCAMBO DO NORTE", date: "2024", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/underground_rock/underground  rock 24 de maio  .jpg"], title: "UNDERGROUND ROCK", date: "24.05.2024", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/esquenta rcok 08 de junho de 2024.png"], title: "ESQUENTA ROCK", date: "08.06.2024", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/ramones_fest/RAMONES FEST 9 20 DE JULHO.png"], title: "RAMONES FEST 9 - VENUS BAR", date: "20.07.2024", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/feira_alterna/feira alterna Dia 09 de novembro, .png", "/integrantes/galeria/feira_alterna/feira alterna 2026 .png", "/integrantes/galeria/feira_alterna/FB_IMG_1764049637205.png", "/integrantes/galeria/feira_alterna/FB_IMG_1764049682681.png", "/integrantes/galeria/feira_alterna/FB_IMG_1764049695070.png", "/integrantes/galeria/feira_alterna/FB_IMG_1764049640555.png"], title: "FEIRA ALTERNA", date: "09.11.2024", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/ensaio_aberto/ENSAIO ABERTO HAULE  25 DE JANEIRO.png"], title: "ENSAIO ABERTO HAULE", date: "25.01.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/carnavrau/carnavrau .png", "/integrantes/galeria/carnavrau/carnavrau1.png", "/integrantes/galeria/carnavrau/_MG_3961.png"], title: "CARNAVRAU PONTO CEGO", date: "08.02.2025", photographer: "Yukimidiarte" },
  { images: ["/integrantes/galeria/woodstock/woodstock - fitak7 - 02 de marco 2025-1.png"], title: "WOODSTOCK - FITAK7", date: "02.03.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/haule bar 18 de abril.png"], title: "HAULE BAR", date: "18.04.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/the_tone/the tone  19 de julho 2025.jpg"], title: "THE TONE", date: "19.07.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/mocamboo festival 25 de out  2025 - no vale verde.png", "/integrantes/galeria/mocambo fest.png"], title: "MOCAMBO FESTIVAL", date: "25.10.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/mocambo_do_norte/mocambo do norte 1 de novembro 2025.png"], title: "MOCAMBO DO NORTE", date: "01.11.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/forte_rock/forte rock festival  23 de nov 2025 .jpg", "/integrantes/galeria/forte_rock/IMG-20251124-WA0133.png", "/integrantes/galeria/forte_rock/IMG-20251124-WA0146.png"], title: "FORTE ROCK FESTIVAL", date: "23.11.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/ultimo_show/ultino show do ano de 2025 - mocambo do norte.png"], title: "ÚLTIMO SHOW 2025 - MOCAMBO", date: "31.12.2025", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/super_rock/super rock 07de marco 2026.png", "/integrantes/galeria/super_rock/super rock evento .png", "/integrantes/galeria/super_rock/ban2da .png", "/integrantes/galeria/super_rock/edvagno 3.png"], title: "SUPER ROCK", date: "07.03.2026", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/aniversario_ph/aniversario ph 4 de abril 2026.png"], title: "ANIVERSÁRIO PH", date: "04.04.2026", photographer: "Divulgação" },
  { images: ["/integrantes/galeria/bote_um_som/bote um som - haule bar 21 de abril 2026.png"], title: "BOTE UM SOM - HAULE BAR", date: "21.04.2026", photographer: "Divulgação" }
];

function GalleryCard({ item, index }: { item: any, index: number }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev + 1) % item.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIdx((prev) => (prev - 1 + item.images.length) % item.images.length);
  };

  return (
    <>
      {isFullScreen && typeof document !== 'undefined' && createPortal(
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-ink/95 cursor-pointer backdrop-blur-sm p-4"
          onClick={() => setIsFullScreen(false)}
        >
          {item.images[currentIdx].endsWith('.mp4') ? (
            <video 
               src={item.images[currentIdx]}
               className="max-w-full max-h-full object-contain brutalist-border brutalist-shadow-red"
               controls
               autoPlay
            />
          ) : (
            <img 
               src={item.images[currentIdx]}
               alt={item.title}
               className="max-w-full max-h-full object-contain brutalist-border brutalist-shadow-red"
            />
          )}
          <button className="absolute top-6 right-6 text-brand-white hover:text-brand-ink font-mono font-bold text-xl uppercase brutalist-border px-4 py-2 bg-brand-red hover:bg-brand-yellow transition-colors">FECHAR (X)</button>
        </div>,
        document.body
      )}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="break-inside-avoid relative group brutalist-border bg-brand-white p-4 transition-all mb-8 brutalist-shadow flex flex-col"
      >
        <div className="overflow-hidden brutalist-border bg-brand-ink mb-4 relative cursor-pointer" onClick={() => setIsFullScreen(true)}>
          {item.images[currentIdx].endsWith('.mp4') ? (
            <video 
              src={item.images[currentIdx]} 
              className="w-full h-auto object-cover max-h-[80vh] transition-transform duration-500 group-hover:scale-105"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img 
              src={item.images[currentIdx]} 
              alt={item.title} 
              className="w-full h-auto object-cover max-h-[80vh] transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          )}
        </div>
        {item.images.length > 1 && (
          <div className="flex justify-between items-center mb-4">
            <button 
                onClick={prevImage} 
                className="bg-brand-white text-brand-ink brutalist-border w-10 h-10 flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
                <ChevronLeft size={20} />
            </button>

            <div className="flex space-x-2 flex-wrap justify-center mx-2 gap-y-2">
              {item.images.map((_: any, i: number) => (
                <div 
                  key={i} 
                  className={`w-3 h-3 rounded-full border border-brand-ink cursor-pointer transition-colors ${i === currentIdx ? 'bg-brand-red' : 'bg-brand-white hover:bg-brand-yellow'}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentIdx(i);
                  }}
                />
              ))}
            </div>

            <button 
                onClick={nextImage} 
                className="bg-brand-white text-brand-ink brutalist-border w-10 h-10 flex items-center justify-center hover:bg-brand-yellow transition-colors"
            >
                <ChevronRight size={20} />
            </button>
          </div>
        )}
        <div className="flex justify-between items-start pt-2 border-t-[3px] border-brand-ink">
           <div>
             <span className="block text-2xl md:text-3xl font-display text-brand-ink uppercase leading-tight mb-1">{item.title}</span>
             <span className="block font-mono text-[10px] font-bold uppercase text-brand-red max-w-[200px]">
               DATA: {item.date} <br/> 
               FOTO POR: {item.photographer}
             </span>
           </div>
        </div>
      </motion.div>
    </>
  );
}

export function Gallery() {
  return (
    <section className="py-32 px-6 bg-brand-bg relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto relative z-10">
        <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-[100px] mb-24 font-display text-center text-brand-red uppercase drop-shadow-[4px_4px_0_rgba(17,17,17,1)] leading-none break-words">
          GALERIA<br /><span className="text-brand-ink">DE FOTOS</span>
        </h2>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
           {IMAGES.map((img, i) => (
             <GalleryCard key={i} item={img} index={i} />
           ))}
        </div>
      </div>
      
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] bg-brand-red py-4 rotate-12 z-0 font-mono text-xs font-bold uppercase tracking-widest text-brand-white marquee-container overflow-hidden brutalist-border">
          <div className="animate-marquee whitespace-nowrap">
             MACAPÁ - AMAPÁ • SUPERTIME • REGISTROS OFICIAIS • MACAPÁ - AMAPÁ • SUPERTIME • REGISTROS OFICIAIS • MACAPÁ - AMAPÁ • SUPERTIME • REGISTROS OFICIAIS • 
          </div>
      </div>
    </section>
  );
}
