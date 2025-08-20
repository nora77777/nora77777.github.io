
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptForm } from './components/PromptForm';
import { ArtGallery } from './components/ArtGallery';
import { LoadingDisplay } from './components/LoadingDisplay';
import { generatePortrait } from './services/geminiService';
import type { ArtImage } from './types';

const App: React.FC = () => {
  const [images, setImages] = useState<ArtImage[]>([
    { id: '1', src: 'https://picsum.photos/id/1027/600/800', prompt: 'A contemplative woman in a forest.' },
    { id: '2', src: 'https://picsum.photos/id/1005/600/800', prompt: 'A rugged man on a journey.' },
    { id: '3', src: 'https://picsum.photos/id/433/600/800', prompt: 'A striking profile in black and white.' },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<ArtImage | null>(null);

  const handleGenerate = useCallback(async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const imageUrl = await generatePortrait(prompt);
      const newImage: ArtImage = {
        id: new Date().toISOString(),
        src: imageUrl,
        prompt: prompt,
      };
      setImages(prev => [newImage, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const openModal = (image: ArtImage) => setSelectedImage(image);
  const closeModal = () => setSelectedImage(null);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-slate-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto mb-12 text-center">
            <p className="text-lg text-slate-300 mb-8">
                Describe the portrait you want to create. Be as imaginative as you like!
            </p>
            <PromptForm onGenerate={handleGenerate} isLoading={isLoading} />
        </div>
        
        {error && (
            <div className="my-4 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg max-w-3xl mx-auto">
                <p><strong>Generation Failed:</strong> {error}</p>
            </div>
        )}

        {isLoading && <LoadingDisplay />}
        
        <ArtGallery images={images} onImageClick={openModal} />
      </main>

      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div 
            className="relative bg-gray-800 p-4 rounded-lg shadow-2xl max-w-4xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute -top-4 -right-4 bg-white text-gray-900 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold z-10 hover:scale-110 transition-transform"
              aria-label="Close"
            >
              &times;
            </button>
            <div className="overflow-auto max-h-[calc(90vh-2rem)]">
              <img 
                src={selectedImage.src} 
                alt={selectedImage.prompt} 
                className="w-full h-auto object-contain rounded-md"
              />
              <p className="text-center text-slate-300 mt-4 italic bg-black/20 p-2 rounded-md">"{selectedImage.prompt}"</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
