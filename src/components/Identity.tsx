import { motion } from "motion/react";
import { Zap, AudioWaveform as Wave, Radio, Music, Flame } from "lucide-react";

const ATTRIBUTES = [
  { icon: Zap, label: "Arrocha Rock" },
  { icon: Wave, label: "Psicodelia" },
  { icon: Music, label: "Indie-Brega" },
  { icon: Radio, label: "Música Amapaense" },
  { icon: Flame, label: "Experimental" },
];

export function Identity() {
  return (
    <section className="py-24 px-6 bg-brand-bg relative overflow-hidden border-y-[3px] border-brand-ink">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-0 brutalist-border brutalist-shadow bg-brand-white">
          {/* Identity Info */}
          <div className="lg:w-1/2 p-12 flex flex-col justify-between border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-brand-ink">
            <div>
              <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-brand-red mb-8 md:mb-12 drop-shadow-[4px_4px_0_rgba(17,17,17,1)] break-words">O SOM</h2>
              <p className="font-mono text-xl font-bold uppercase leading-tight max-w-sm mb-12 text-brand-ink">
                A CONEXÃO ENTRE <span className="bg-brand-red text-white px-2">GUITARRAS</span>, <span className="bg-brand-yellow px-2">BATERIA</span> E O BALANÇO DO <span className="underline">BREGA</span>.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 mt-12">
              {ATTRIBUTES.map((attr, i) => (
                <div key={i} className="flex items-center gap-2 font-mono text-[10px] font-bold brutalist-border px-4 py-2 bg-brand-yellow text-brand-ink hover:bg-brand-red hover:text-white transition-colors cursor-default">
                  <attr.icon size={14} className="currentColor" />
                  <span>{attr.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Influences */}
          <div className="lg:w-1/2 p-12 bg-brand-white">
            <h4 className="text-3xl mb-12 font-mono font-bold tracking-tighter uppercase text-brand-red">GENÉTICA SONORA:</h4>
            <div className="divide-y-[3px] divide-brand-ink border-y-[3px] border-brand-ink">
              {['Wanderley Andrade', 'Teddy Max', 'Reginaldo Rossi', 'Mauro Cotta', 'JOMASAN'].map((ref, i) => (
                <motion.div 
                  key={ref} 
                  whileHover={{ x: 10, backgroundColor: 'var(--color-brand-yellow)' }}
                  className="py-6 flex items-center justify-between transition-colors px-4 group cursor-default text-brand-ink"
                >
                  <span className="font-display text-2xl font-bold uppercase">{ref}</span>
                  <span className="font-mono text-sm opacity-50">0{i+1}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
