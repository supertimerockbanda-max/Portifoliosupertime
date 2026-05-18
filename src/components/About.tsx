import { motion } from "motion/react";
import { ImageWrapper } from "./ImageWrapper";

export function About() {
  return (
    <section className="py-32 px-6 bg-brand-bg relative overflow-hidden text-brand-ink" id="about">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        {/* Visual Content */}
        <div className="lg:w-5/12 w-full lg:sticky lg:top-32 relative">
          <div className="relative group">
            <div className="relative z-10 p-2 bg-brand-white brutalist-border overflow-hidden aspect-auto brutalist-shadow-red animate-brutal">
              <ImageWrapper 
                src="/banda.png" 
                alt="SuperTime Banda" 
                className="w-full h-auto object-contain transition-all duration-700"
                referrerPolicy="no-referrer"
                onError={(e: any) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1549410113-1cf098485203?auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-brand-red/10 mix-blend-multiply pointer-events-none group-hover:bg-transparent transition-all"></div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <div className="lg:w-7/12 w-full space-y-12">
          <div className="space-y-4">
             <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-brand-red drop-shadow-[4px_4px_0_rgba(17,17,17,1)] break-words">A BANDA</h2>
             <div className="h-2 w-24 bg-brand-ink"></div>
          </div>
          
          <div className="space-y-6 text-sm md:text-base font-mono leading-normal font-bold text-brand-ink">
            <p className="border-l-[6px] border-brand-red pl-6 bg-brand-white p-4 brutalist-border brutalist-shadow-yellow animate-color-shift uppercase text-lg">
              SOMOS O MANIFESTO DO MEIO DO MUNDO. UMA EXPERIÊNCIA SENSORIAL QUE DESAFIA OS GÊNEROS E CELEBRA A CULTURA MACAPAENSE.
            </p>
            <div className="space-y-4 opacity-90 p-4 bg-brand-white brutalist-border brutalist-shadow">
              <p>A Super Time é uma banda amapaense de rock alternativo formada em 2022, carregando em sua essência a força do underground do Norte do Brasil e a continuidade de uma trajetória construída através da música independente.</p>
              
              <p>Nascida da união de músicos remanescentes das bandas The End, Adios Amigos e também conectada à trajetória da Ocean Gate, a Super Time surgiu como uma nova fase após a perda de Kleber Duarte, figura marcante da cena alternativa amapaense. A banda transforma essa herança em identidade própria, misturando intensidade, emoção e experimentação sonora.</p>
              
              <p>Atualmente formada por Ale Passos, Edmar e Edivagno, a Super Time vive uma nova etapa criativa. Nessa formação, Ale Passos assume a guitarra, marcando uma transição importante em sua trajetória artística — saindo do baixo para explorar novas possibilidades sonoras e fortalecer ainda mais a identidade musical da banda.</p>
              
              <p>Misturando elementos do punk rock, rock alternativo e influências da música brega do Norte e Nordeste brasileiro, a Super Time constrói uma sonoridade autêntica, energética e carregada de personalidade.</p>
              
              <p>Com guitarras intensas, estética alternativa e letras marcantes sobre relações, cotidiano, sentimentos e vivências urbanas, a banda representa o espírito das bandas de garagem amazônicas através de uma linguagem moderna, emocional e visceral.</p>
              
              <p className="font-black text-brand-red uppercase pt-4 border-t-2 border-brand-ink/20">Mais do que uma banda, a Super Time é um reflexo da cena independente amapaense: crua, criativa e viva.</p>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
