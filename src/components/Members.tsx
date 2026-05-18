import { motion } from "motion/react";
import { ImageWrapper } from "./ImageWrapper";

const MEMBERS = [
  { 
    name: "Ale Passos", 
    instrument: "Guitarra", 
    desc: "A alma elétrica de Macapá, tecendo melodias entre o grunge e a psicodelia.",
    img: "/integrantes/ale.png",
    fallback: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    color: "orange"
  },
  { 
    name: "Edvagno", 
    instrument: "Vocal", 
    desc: "O front-man que conduz a energia do brega rock com intensidade única.",
    img: "/integrantes/edvagno.png",
    fallback: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&w=600&q=80",
    color: "green"
  },
  { 
    name: "Edmar", 
    instrument: "Bateria / Percussão", 
    desc: "A pulsação frenética que dita o ritmo da nossa jornada sonora.",
    img: "/integrantes/edmar.png",
    fallback: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80",
    color: "yellow"
  },
];

export function Members() {
  return (
    <section className="pt-16 pb-32 px-6 bg-brand-bg">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-6xl sm:text-7xl md:text-8xl mb-6 font-display text-brand-red uppercase drop-shadow-[4px_4px_0_rgba(17,17,17,1)] break-words">Os Integrantes</h2>
          <p className="font-mono text-sm md:text-base font-bold uppercase tracking-widest text-brand-ink/60 inline-block border-b-2 border-brand-red pb-2">Quem faz o barulho acontecer</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {MEMBERS.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, type: "spring" }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div 
                className={`relative aspect-[4/5] mb-8 overflow-hidden brutalist-border transition-all duration-500 group-hover:-translate-y-4 group-hover:rotate-2 brutalist-shadow ${
                  member.color === 'orange' ? 'bg-brand-red' : 
                  member.color === 'green' ? 'bg-brand-white' : 
                  'bg-brand-yellow'
                }`}
              >
                <ImageWrapper 
                  src={member.img} 
                  alt={member.name}
                  className="w-full h-full object-cover object-top contrast-125 transition-all duration-700"
                  referrerPolicy="no-referrer"
                  onError={(e: any) => {
                    (e.target as HTMLImageElement).src = member.fallback;
                  }}
                />
                <div className={`absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 border-t-[3px] border-brand-ink ${
                  member.color === 'orange' ? 'bg-brand-red text-brand-white' : 
                  member.color === 'green' ? 'bg-brand-white text-brand-ink' : 
                  'bg-brand-yellow text-brand-ink'
                }`}>
                   <p className="text-sm font-black italic uppercase leading-tight">{member.desc}</p>
                </div>
              </div>
              <div className="text-center">
                <h3 className="text-4xl font-display mb-2 text-brand-red uppercase">{member.name}</h3>
                <p className="text-xs uppercase font-black tracking-[0.3em] opacity-60 text-brand-ink">{member.instrument}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
