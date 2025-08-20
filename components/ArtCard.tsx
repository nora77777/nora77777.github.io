
import React from 'react';
import type { ArtImage } from '../types';

interface ArtCardProps {
  image: ArtImage;
  onClick: () => void;
}

export const ArtCard: React.FC<ArtCardProps> = ({ image, onClick }) => {
  return (
    <div 
      className="group relative aspect-[3/4] overflow-hidden rounded-lg shadow-lg cursor-pointer transition-all duration-300 ease-in-out hover:shadow-2xl hover:scale-105 hover:shadow-purple-500/20"
      onClick={onClick}
    >
      <img
        src={image.src}
        alt={image.prompt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <p className="text-white text-sm -mb-10 group-hover:mb-0 transition-all duration-300 ease-in-out">
          {image.prompt}
        </p>
      </div>
    </div>
  );
};
