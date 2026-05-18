import { motion } from "motion/react";
import { Play } from "lucide-react";
import { ImageWrapper } from "./ImageWrapper";

const ORIGINALS = [
  { name: "Vou Ver Chicago", duration: "4:32", style: "Jomasan" },
  { name: "Palavras", duration: "3:50", style: "Marcelo Wall" },
  { name: "Por Não Ter o Seu Olhar", duration: "5:15", style: "Teddy Max" },
  { name: "Mil e Uma Noites de Amor", duration: "3:10", style: "Pepeu Gomes" },
  { name: "Minha Amiga", duration: "4:15", style: "Mauro Cotta" },
];

const COVERS = ["Jomasan", "Marcelo Wall", "Teddy Max", "Pepeu Gomes", "Mauro Cotta"];

export function Repertoire() {
  return (
    <section className="py-24 px-6 bg-brand-bg relative overflow-hidden" id="repertoire">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-0 brutalist-border brutalist-shadow">
        
        {/* Left: Tracks */}
        <div className="flex-1 p-12 bg-brand-white border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-brand-ink">
          <div className="flex justify-between items-start mb-8 md:mb-16 gap-4">
            <h2 className="text-6xl sm:text-[80px] md:text-[100px] text-brand-red leading-[0.8] md:leading-[0.7] drop-shadow-[4px_4px_0_rgba(17,17,17,1)] break-words">SETLIST</h2>
            <ImageWrapper 
               src="/setlist/New Project (5).png"
               alt="Setlist Avatar"
               className="w-24 h-24 sm:w-32 sm:h-32 object-cover brutalist-border brutalist-shadow-red rounded-full"
               onError={(e: any) => {
                 (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80"; // Temporary fallback
               }}
            />
          </div>
          
          <div className="divide-y-[3px] divide-brand-ink">
            {ORIGINALS.map((track, i) => (
              <motion.div 
                key={i} 
                whileHover={{ x: 10, paddingLeft: '1rem', backgroundColor: 'var(--color-brand-yellow)' }}
                className="py-8 flex items-center justify-between group cursor-default transition-all"
              >
                <div>
                  <h3 className="text-2xl sm:text-3xl md:text-5xl group-hover:text-brand-red transition-colors text-brand-ink break-words">{track.name}</h3>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-ink/60">{track.style}</span>
                </div>
                <div className="flex items-center gap-8 pr-4">
                  <span className="font-mono text-sm font-bold opacity-30 text-brand-ink">{track.duration}</span>
                  <button className="w-14 h-14 brutalist-border flex items-center justify-center bg-brand-white group-hover:bg-brand-red group-hover:text-white transition-all transform group-hover:scale-110">
                    <Play size={24} fill="currentColor" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: Info */}
        <div className="w-full lg:w-96 p-12 bg-brand-yellow space-y-12">
          <div>
            <h4 className="text-2xl mb-8 font-mono font-bold tracking-tighter uppercase text-brand-ink">INFLUÊNCIAS:</h4>
            <div className="flex flex-wrap gap-2">
              {COVERS.map(name => (
                <span key={name} className="px-3 py-2 brutalist-border font-mono text-[10px] font-bold bg-brand-white text-brand-ink hover:bg-brand-red hover:text-white transition-colors cursor-default">
                  {name}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-brand-red text-white p-8 brutalist-border brutalist-shadow-yellow transform -rotate-1">
             <h4 className="text-xl mb-6 font-mono font-black text-white">A ENERGIA DO NORTE</h4>
             <div className="font-mono text-sm leading-relaxed uppercase font-bold text-white/90">
                Um show vibrante feito para dançar junto, celebrar os clássicos e reviver a emoção do verdadeiro som que embala a nossa região.
             </div>
          </div>


        </div>

      </div>
    </section>
  );
}
