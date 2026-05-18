import { motion } from "motion/react";
import { Music, Instagram, Youtube, Mail } from "lucide-react";

const LINKS = [
  { icon: Instagram, label: "INSTAGRAM", detail: "@supertimerock", url: "https://www.instagram.com/supertimerock/" },
  { icon: Youtube, label: "YOUTUBE", detail: "/yukimidiarte", url: "https://www.youtube.com/@yukimidiarte/videos" },
];

const RECENT_LINKS = [
  {
    title: "Evento Super Rock Idealizado Pela Banda Supertime",
    type: "Reels",
    url: "https://www.instagram.com/reel/DVtWvFvjAtW/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    date: "07 MAR 2026",
    thumbnail: "/thumbnails/1.png"
  },
  {
    title: "Feira Alterna da Ponto Cego",
    type: "Reels",
    url: "https://www.instagram.com/reel/DQ5JIAXDt4k/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    date: "09 NOV 2025",
    thumbnail: "/thumbnails/2.png"
  },
  {
    title: "Studio Adriano Odium Macapá",
    type: "Reels",
    url: "https://www.instagram.com/reel/DF0qwjRpmv6/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    date: "05 MAI 2026",
    thumbnail: "/thumbnails/3.png"
  },
  {
    title: "Forte Rock Festival - Live do evento",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=IAAp1AHy-JE&list=RDIAAp1AHy-JE&start_radio=1",
    date: "23 NOV 2025",
    thumbnail: "https://img.youtube.com/vi/IAAp1AHy-JE/hqdefault.jpg"
  },
  {
    title: "Show Mocambo do Norte Ensaio Aberto",
    type: "YouTube",
    url: "https://youtu.be/zIufkIjobwU?si=tPtSJeH15pEvGISd",
    date: "21 MAI 2026",
    thumbnail: "https://img.youtube.com/vi/zIufkIjobwU/hqdefault.jpg"
  },
  {
    title: "Evento Haule Bar com MC Doisdo e os 100 Noções",
    type: "YouTube",
    url: "https://www.youtube.com/shorts/PLQ9EkKN8iM",
    date: "20 ABR 2026",
    thumbnail: "https://img.youtube.com/vi/PLQ9EkKN8iM/hqdefault.jpg"
  }
];

export function TechSpecs() {
  return (
    <section className="py-24 px-6 bg-brand-bg relative overflow-hidden" id="tech">
      <div className="max-w-7xl mx-auto">
        <div className="bg-brand-yellow brutalist-border brutalist-shadow p-8 md:p-16 relative">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-6xl sm:text-[80px] md:text-[100px] text-brand-ink leading-[0.8] md:leading-[0.7] uppercase font-display drop-shadow-[4px_4px_0_rgba(255,0,51,1)] break-words">LINKS</h2>
            <div className="bg-brand-red text-white p-6 brutalist-border brutalist-shadow-yellow font-mono font-bold text-xs rotate-3 animate-brutal">
               DÊ O PLAY
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 brutalist-border bg-brand-ink">
            {LINKS.map((link, i) => (
              <motion.a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                whileHover={{ backgroundColor: 'var(--color-brand-red)', color: 'var(--color-brand-white)' }}
                className="p-8 bg-brand-white border-[3px] border-brand-ink transition-colors group cursor-pointer text-brand-ink block"
              >
                <div className="w-12 h-12 brutalist-border flex items-center justify-center mb-10 group-hover:bg-brand-yellow group-hover:text-brand-ink transition-colors bg-brand-bg brutalist-shadow">
                   <link.icon size={20} className="currentColor" />
                </div>
                <h3 className="text-3xl font-display mb-4 group-hover:text-brand-yellow transition-colors">{link.label}</h3>
                <p className="font-mono text-[10px] font-bold opacity-60 uppercase tracking-widest">{link.detail}</p>
              </motion.a>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
             {/* Main Featured Video */}
             <div className="p-8 bg-brand-ink text-brand-white brutalist-border brutalist-shadow flex flex-col min-h-[300px]">
                <div className="flex items-center gap-4 mb-6">
                   <Youtube size={32} className="text-brand-red" />
                   <h3 className="font-mono text-xl font-bold uppercase tracking-widest">EM DESTAQUE</h3>
                </div>
                <div className="w-full aspect-video brutalist-border bg-brand-bg relative">
                   <iframe 
                      width="100%" 
                      height="100%" 
                      src="https://www.youtube.com/embed/IAAp1AHy-JE" 
                      title="SuperTime - Vídeo em Destaque" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                   ></iframe>
                </div>
             </div>
             
             {/* Dynamic Links List */}
             <div className="p-8 bg-brand-red text-brand-white brutalist-border brutalist-shadow-yellow flex flex-col">
                <div className="mb-8">
                   <h3 className="text-4xl font-display uppercase tracking-tight mb-2 drop-shadow-[2px_2px_0_rgba(17,17,17,1)]">MAIS LINKS</h3>
                   <p className="font-mono text-sm tracking-widest text-brand-yellow uppercase">Nossos últimos lançamentos</p>
                </div>
                
                <div className="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[500px]" style={{ scrollbarWidth: 'thin' }}>
                   {RECENT_LINKS.map((link, i) => (
                      <a 
                         key={i} 
                         href={link.url} 
                         target="_blank" 
                         rel="noopener noreferrer" 
                         className="bg-brand-white text-brand-ink p-4 brutalist-border hover:translate-x-1 hover:translate-y-1 transition-all hover:bg-brand-yellow flex items-center gap-4 group flex-shrink-0"
                      >
                         <div className="w-20 h-20 brutalist-border flex-shrink-0 relative overflow-hidden bg-brand-ink">
                            <img src={link.thumbnail} alt={link.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                            <div className="absolute inset-0 bg-brand-red/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
                         </div>
                         <div className="flex-1 flex flex-col items-start text-left min-w-0">
                            <span className="font-mono text-[10px] font-bold text-brand-red uppercase mb-1">{link.date} • {link.type}</span>
                            <span className="font-bold text-sm tracking-widest uppercase truncate w-full">{link.title}</span>
                         </div>
                         <div className="w-10 h-10 flex items-center justify-center bg-brand-bg brutalist-border group-hover:bg-brand-red group-hover:text-brand-white transition-colors flex-shrink-0">
                            <span className="font-mono font-bold leading-none translate-y-[2px]">→</span>
                         </div>
                      </a>
                   ))}
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
