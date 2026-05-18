import { Instagram, Youtube, ExternalLink } from "lucide-react";
import { ImageWrapper } from "./ImageWrapper";

export function PortfolioFooter() {
  return (
    <footer id="contato" className="py-24 px-6 bg-brand-white border-t-[3px] border-brand-ink">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center gap-16">
          <div className="flex flex-col items-center">
             <div className="flex flex-col sm:flex-row sm:items-center justify-center gap-8 mb-12">
               <h2 className="text-6xl md:text-8xl lg:text-[180px] leading-[0.8] md:leading-[0.7] text-brand-red font-display drop-shadow-[4px_4px_0_rgba(17,17,17,1)] break-words m-0 text-center">SUPER<br />TIME</h2>
               <ImageWrapper src="/avatar.png" alt="Avatar Supertime" className="w-48 mx-auto h-auto sm:w-auto sm:h-[140px] md:h-[180px] lg:h-[240px] xl:h-[280px] object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)] transform hover:scale-105 transition-transform duration-300" />
             </div>
             <p className="font-mono text-xl font-bold uppercase max-w-sm leading-tight text-brand-ink text-center mx-auto">Levando a alma do brega para o mundo.</p>
          </div>
          
          <div className="flex flex-col items-center space-y-8 w-full">
             <div className="flex justify-center gap-4">
                {[
                  { icon: Instagram, label: 'INSTA' },
                  { icon: Youtube, label: 'YT' },
                  { icon: ExternalLink, label: 'SPOTIFY' }
                ].map(social => (
                   <div key={social.label} className="w-20 h-20 brutalist-border bg-brand-yellow flex flex-col items-center justify-center font-mono font-bold text-[8px] hover:bg-brand-red hover:text-white transition-all cursor-pointer group brutalist-shadow animate-brutal text-brand-ink">
                      <social.icon size={24} className="mb-1" />
                      {social.label}
                   </div>
                ))}
             </div>
             
             <div className="text-center space-y-2 brutalist-border p-6 bg-brand-ink text-brand-white brutalist-shadow-red w-full max-w-2xl">
                <p className="font-mono text-sm font-bold opacity-50 uppercase text-brand-yellow">Contato Direto:</p>
                <p className="text-2xl md:text-3xl lg:text-4xl font-display font-black tracking-tighter uppercase text-brand-white break-all">supertimerockbanda@gmail.com</p>
                <p className="text-xl font-mono font-bold text-brand-red">+55 (96) 98112-3152</p>
                <p className="text-lg font-mono font-bold text-brand-white uppercase">ALEJANDRO PASSOS</p>
             </div>
          </div>
        </div>

        <div className="mt-24 pt-12 border-t-[3px] border-brand-ink flex flex-col md:flex-row justify-between items-center gap-6">
           <p className="font-mono text-[10px] uppercase font-bold opacity-50 tracking-widest text-brand-ink">© 2026 SUPERTIME BAND. MACAPÁ-AMAPÁ-BRASIL.</p>
           <div className="flex gap-8 font-mono text-[10px] uppercase font-bold opacity-60 text-brand-ink items-center">
              <a href="https://www.youtube.com/@yukimidiarte/videos" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red transition-opacity tracking-widest underline">ARTE: YUKIMIDIARTE ALEJANDRO PASSOS</a>
              <a href="#" className="hover:text-brand-red transition-opacity tracking-widest underline">Booking</a>
           </div>
        </div>
      </div>
    </footer>
  );
}
