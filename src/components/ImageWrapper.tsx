import { HTMLProps } from 'react';
import { useImageModal } from './ImageModalProvider';

interface ImageWrapperProps extends HTMLProps<HTMLImageElement> {
  // any extra props if needed
}

export function ImageWrapper(props: ImageWrapperProps) {
  const { openModal } = useImageModal();

  return (
    <img 
      {...props} 
      className={`${props.className || ''} cursor-pointer hover:opacity-90 transition-opacity`}
      onClick={(e) => {
        if (props.onClick) props.onClick(e as any);
        openModal(props.src || '', props.alt);
      }}
    />
  );
}
