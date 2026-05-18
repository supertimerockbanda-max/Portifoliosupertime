import { motion } from "motion/react";
import { ImageWrapper } from "./ImageWrapper";

export function Hero() {
  return (
    <section className="min-h-[100vh] flex items-center justify-center pt-24 pb-12 px-6 relative overflow-hidden bg-brand-bg">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0 brutalist-border brutalist-shadow-red relative z-10 bg-brand-white">
        
        {/* Visual Content: Band Photo */}
        <div className="lg:col-span-7 brutalist-border bg-brand-ink relative group overflow-hidden h-[50vh] lg:h-[75vh]">
          <ImageWrapper 
            src="https://images.unsplash.com/photo-1543722530-d2c3201371e7?auto=format&fit=crop&w=1200&q=80" 
            alt="SuperTime Band"
            className="w-full h-full object-cover transition-all duration-1000"
          />
          <div className="absolute top-8 left-8 bg-brand-red text-white p-4 brutalist-border brutalist-shadow-yellow rotate-[-5deg] z-20 animate-brutal pointer-events-none">
             <span className="font-mono text-xs font-bold tracking-widest uppercase">BREGA ROCK</span>
          </div>

          {/* Seta e texto Estamos Aqui */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-30 pointer-events-none group-hover:scale-110 transition-transform duration-500">
             <div className="bg-brand-yellow text-brand-ink px-4 py-2 brutalist-border brutalist-shadow font-mono text-sm md:text-base font-black uppercase rotate-3 mb-2 animate-brutal">
                ESTAMOS AQUI
             </div>
             <svg width="40" height="60" viewBox="0 0 40 60" fill="none" className="text-brand-red drop-shadow-[2px_2px_0_rgba(17,17,17,1)] animate-bounce mt-2">
                <path d="M20 10L20 50M20 50L5 35M20 50L35 35" stroke="currentColor" strokeWidth="6" strokeLinecap="square" strokeLinejoin="miter" />
             </svg>
          </div>

          <div className="absolute inset-0 bg-brand-red/20 group-hover:bg-transparent transition-colors mix-blend-color pointer-events-none"></div>
        </div>

        {/* Textual Content */}
        <div className="lg:col-span-5 flex flex-col justify-between items-start bg-brand-yellow">
          {/* Marquee Banner */}
          <div className="w-full overflow-hidden bg-brand-red text-brand-white py-3 brutalist-border border-x-0 border-t-0 font-mono text-xs font-bold uppercase tracking-widest">
            <div className="animate-marquee">
              SUPERTIME • MACAPÁ - AMAPÁ • SUPERTIME • BREGA ROCK • SUPERTIME •
              SUPERTIME • MACAPÁ - AMAPÁ • SUPERTIME • BREGA ROCK • SUPERTIME •
            </div>
          </div>
          
          <div className="p-8 md:p-12 w-full h-full flex flex-col justify-center relative">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: -10 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="absolute top-4 right-8 w-28 h-28 md:w-36 md:h-36 z-20 brutalist-border rounded-full overflow-hidden bg-brand-white brutalist-shadow-red animate-brutal"
            >
              {/* Fallback image incase the user doesn't upload the file. We use /avatar.png assuming the user uploads it to the public folder */}
              <ImageWrapper 
                src="/avatar.png" 
                alt="SuperTime Mascote" 
                className="w-full h-full object-cover"
                onError={(e: any) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=200&q=80";
                }}
              />
            </motion.div>

            <motion.h1 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-6xl md:text-8xl lg:text-[140px] leading-[0.8] md:leading-[0.7] text-brand-red mb-8 md:mb-12 drop-shadow-[4px_4px_0_rgba(17,17,17,1)] relative z-10 mt-8 break-words"
            >
              SUPER<br />TIME
            </motion.h1>
            
            <div className="space-y-8 w-full">
              <p className="text-xl md:text-2xl font-mono font-bold leading-tight uppercase animate-color-shift px-4 py-2 inline-block brutalist-border">
                A FUSÃO MARCANTE DO <br />
                <span className="">BREGA ROCK</span> MACAPAENSE
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full pt-4">
                <button className="flex-1 bg-brand-ink text-white px-8 py-5 brutalist-border brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none font-bold uppercase tracking-widest text-sm text-center">
                  Ouvir Agora
                </button>
                <button className="flex-1 bg-brand-white text-brand-ink px-8 py-5 brutalist-border brutalist-shadow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none font-bold uppercase tracking-widest text-sm text-center hover:bg-brand-red hover:text-white">
                  Booking 2026
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
