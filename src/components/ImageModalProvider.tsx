import React, { createContext, useContext, useState } from 'react';
import { createPortal } from 'react-dom';

interface ImageModalContextType {
  openModal: (src: string, alt?: string) => void;
  closeModal: () => void;
}

const ImageModalContext = createContext<ImageModalContextType | undefined>(undefined);

export function ImageModalProvider({ children }: { children: React.ReactNode }) {
  const [modalImage, setModalImage] = useState<{ src: string; alt?: string } | null>(null);

  const openModal = (src: string, alt?: string) => {
    setModalImage({ src, alt });
  };

  const closeModal = () => {
    setModalImage(null);
  };

  return (
    <ImageModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      {modalImage && typeof document !== 'undefined' && createPortal(
        <div 
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-brand-ink/95 cursor-pointer backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <img 
            src={modalImage.src}
            alt={modalImage.alt || 'Full screen image'}
            className="max-w-full max-h-full object-contain brutalist-border brutalist-shadow-red"
          />
          <button className="absolute top-6 right-6 text-brand-white hover:text-brand-ink font-mono font-bold text-xl uppercase brutalist-border px-4 py-2 bg-brand-red hover:bg-brand-yellow transition-colors z-50">
            FECHAR (X)
          </button>
        </div>,
        document.body
      )}
    </ImageModalContext.Provider>
  );
}

export function useImageModal() {
  const context = useContext(ImageModalContext);
  if (context === undefined) {
    throw new Error('useImageModal must be used within an ImageModalProvider');
  }
  return context;
}
