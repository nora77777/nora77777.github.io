
import React from 'react';
import type { ArtImage } from '../types';
import { ArtCard } from './ArtCard';

interface ArtGalleryProps {
  images: ArtImage[];
  onImageClick: (image: ArtImage) => void;
}

export const ArtGallery: React.FC<ArtGalleryProps> = ({ images, onImageClick }) => {
  if (images.length === 0) {
    return (
        <div className="text-center py-16">
            <h2 className="text-2xl font-semibold text-slate-400">Your gallery is empty.</h2>
            <p className="text-slate-500 mt-2">Use the form above to generate your first portrait!</p>
        </div>
    );
  }
    
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
      {images.map((image) => (
        <ArtCard key={image.id} image={image} onClick={() => onImageClick(image)} />
      ))}
    </div>
  );
};
