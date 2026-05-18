/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Members } from "./components/Members";
import { Identity } from "./components/Identity";
import { Repertoire } from "./components/Repertoire";
import { TechSpecs } from "./components/TechSpecs";
import { VisualProposal } from "./components/VisualProposal";
import { Gallery } from "./components/Gallery";
import { PortfolioFooter } from "./components/PortfolioFooter";
import { ImageModalProvider } from "./components/ImageModalProvider";
import { motion } from "motion/react";
import { ImageWrapper } from "./components/ImageWrapper";

export default function App() {
  return (
    <ImageModalProvider>
      <div className="overflow-x-hidden grain min-h-screen bg-brand-bg text-brand-ink selection:bg-brand-white selection:text-brand-red">
        {/* Cyber-Brega Navigation */}
        <nav className="fixed top-0 w-full z-50 px-6 py-6 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between items-center bg-brand-white brutalist-border brutalist-shadow px-8 py-4">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 brutalist-border rounded-full overflow-hidden bg-brand-yellow">
                 <ImageWrapper 
                   src="/avatar.png" 
                   alt="Mascote" 
                   className="w-full h-full object-cover"
                   onError={(e: any) => {
                     (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=100&q=80";
                   }}
                 />
               </div>
               <div className="text-3xl font-display font-black tracking-tighter text-brand-red uppercase">
                 SUPERTIME
               </div>
             </div>
             <div className="flex gap-10 font-mono text-xs font-bold uppercase tracking-widest text-brand-ink">
                <a href="#about" className="hover:text-brand-red animate-brutal inline-block transition-all hover:bg-brand-yellow px-2">SOBRE</a>
                <a href="#repertoire" className="hover:text-brand-red animate-brutal inline-block transition-all hover:bg-brand-yellow px-2" style={{animationDelay: '0.2s'}}>SETLIST</a>
                <a href="#live" className="hover:text-brand-red animate-brutal inline-block transition-all hover:bg-brand-yellow px-2" style={{animationDelay: '0.4s'}}>GALERIA</a>
                <a href="#tech" className="hover:text-brand-red animate-brutal inline-block transition-all hover:bg-brand-yellow px-2" style={{animationDelay: '0.6s'}}>LINKS</a>
                <a href="#contato" className="hover:text-brand-red animate-brutal inline-block transition-all hover:bg-brand-yellow px-2" style={{animationDelay: '0.8s'}}>CONTATOS</a>
             </div>
          </div>
        </nav>

        <main className="relative">
          <Hero />
          
          <div id="about">
            <About />
            <Members />
          </div>
          
          <Identity />
          
          <div id="repertoire">
            <Repertoire />
          </div>

          <VisualProposal />

          <div id="live">
            <Gallery />
          </div>

          <div id="tech">
            <TechSpecs />
          </div>
        </main>

        <PortfolioFooter />
        
        {/* Side Label */}
        <div className="fixed bottom-10 left-10 z-50 pointer-events-none hidden lg:block">
           <div className="flex items-center gap-6 origin-left -rotate-90">
              <div className="w-16 h-1 bg-brand-red"></div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-brand-red">Descer</span>
           </div>
        </div>
      </div>
    </ImageModalProvider>
  );
}

