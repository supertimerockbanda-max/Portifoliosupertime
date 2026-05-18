import { motion } from "motion/react";
import { ImageWrapper } from "./ImageWrapper";

export function VisualProposal() {
  return (
    <section className="py-24 px-6 bg-brand-bg relative overflow-hidden text-brand-ink">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 brutalist-border brutalist-shadow bg-brand-white">
          
          {/* Label side */}
          <div className="lg:col-span-2 bg-brand-red p-6 flex lg:flex-col justify-between items-center text-white border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-brand-ink">
             <span className="font-mono text-[10px] font-bold tracking-[0.5em] uppercase hidden lg:block" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>VISUAL QUE CHAMA ATENÇÃO</span>
             <span className="font-mono text-[10px] font-bold uppercase lg:hidden">VISUAL QUE CHAMA ATENÇÃO</span>
             <div className="w-16 h-16 rounded-full brutalist-border overflow-hidden bg-brand-yellow flex-shrink-0 animate-brutal">
               <ImageWrapper 
                 src="/setlist/New Project (5).png" 
                 alt="Avatar" 
                 className="w-full h-full object-cover"
               />
             </div>
          </div>

          {/* Content side */}
          <div className="lg:col-span-6 p-12 space-y-12 border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-brand-ink">
            <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-brand-red drop-shadow-[4px_4px_0_rgba(17,17,17,1)] break-words">ESTÉTICA</h2>
            
            <p className="font-mono text-xl md:text-2xl font-bold uppercase leading-tight text-brand-ink">
              "A ENERGIA DO <span className="bg-brand-red text-white">BREGA</span> EM UM DESIGN <span className="bg-brand-yellow">FUTURISTA</span> E POPULAR."
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t-[3px] border-brand-ink">
               <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-brand-red">Vibe Color</h4>
                  <div className="flex gap-2">
                     <div className="w-8 h-8 bg-brand-red brutalist-border"></div>
                     <div className="w-8 h-8 bg-brand-yellow brutalist-border"></div>
                     <div className="w-8 h-8 bg-brand-white brutalist-border"></div>
                     <div className="w-8 h-8 bg-brand-ink brutalist-border"></div>
                  </div>
               </div>
               <div className="space-y-4">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-brand-red">Type</h4>
                  <p className="text-2xl font-display font-black text-brand-ink">INTER BLACK</p>
               </div>
            </div>
          </div>

          {/* Image side */}
          <div className="lg:col-span-4 p-8 relative flex items-center justify-center min-h-[400px] bg-brand-yellow">
             <div className="w-full h-full relative brutalist-border overflow-hidden group">
                <ImageWrapper 
                  src="/integrantes/bandatodos.png" 
                  alt="A banda completa" 
                  className="w-full h-full object-cover transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/20 mix-blend-multiply transition-all group-hover:bg-transparent pointer-events-none"></div>
             </div>
             <div className="absolute top-4 -left-4 bg-brand-ink text-white px-6 py-2 rotate-[-5deg] font-mono text-[10px] font-bold uppercase tracking-widest brutalist-border brutalist-shadow-yellow animate-color-shift">
                2026 MOCAMBO DO NORTE
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
