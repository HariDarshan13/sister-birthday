import { useState } from 'react';
import { ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';

// ✅ Import your own photos from src/assets/photos/
import photo1 from '@/assets/photos/photo1.jpg';
import photo2 from '@/assets/photos/photo2.jpg';
import photo3 from '@/assets/photos/photo3.jpg';
import photo4 from '@/assets/photos/photo4.jpg';
import photo5 from '@/assets/photos/photo5.jpg';

// ✅ Replace the samplePhotos array with your own
const samplePhotos = [
  { id: 1, url: photo1, caption: 'Our first memory together 💕' },
  { id: 2, url: photo2, caption: 'Your happiest smile ✨' },
  { id: 3, url: photo3, caption: 'Unforgettable day 👭' },
  { id: 4, url: photo4, caption: 'Celebrating you! 🎊' },
  { id: 5, url: photo5, caption: 'My amazing sister 💖' }
];

export const PhotoGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextPhoto = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % samplePhotos.length);
      setIsTransitioning(false);
    }, 300);
  };

  const prevPhoto = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + samplePhotos.length) % samplePhotos.length);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4">
            <Camera className="w-8 h-8 text-primary mr-3" />
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              Beautiful Memories
            </h2>
          </div>
          <p className="font-quicksand text-lg text-muted-foreground">
            Every photo tells our story of love and laughter 📸
          </p>
        </div>

        {/* 3D Carousel */}
        <div className="relative h-96 sm:h-[500px] perspective-1000">
          <div className="relative w-full h-full flex items-center justify-center">
            {samplePhotos.map((photo, index) => {
              const offset = index - currentIndex;
              const absOffset = Math.abs(offset);
              const isActive = offset === 0;

              return (
                <div
                  key={photo.id}
                  className={`absolute transition-all duration-700 ease-out transform-gpu ${
                    isTransitioning ? 'duration-300' : ''
                  }`}
                  style={{
                    transform: `
                      translateX(${offset * 120}px) 
                      translateZ(${-absOffset * 100}px) 
                      rotateY(${offset * 45}deg)
                      scale(${isActive ? 1 : 0.8 - absOffset * 0.1})
                    `,
                    opacity: absOffset > 2 ? 0 : 1 - absOffset * 0.3,
                    zIndex: 10 - absOffset
                  }}
                >
                  <div className={`relative bg-card rounded-2xl shadow-lg overflow-hidden magical-glow ${
                    isActive ? 'ring-4 ring-primary' : ''
                  }`}>
                    <img
                      src={photo.url}
                      alt={photo.caption}
                      className="w-64 sm:w-80 h-64 sm:h-80 object-cover"
                    />
                    {isActive && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <p className="text-white font-quicksand text-sm sm:text-base font-medium">
                          {photo.caption}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm border-primary/20 hover:bg-primary hover:text-primary-foreground magical-glow"
            onClick={prevPhoto}
            disabled={isTransitioning}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm border-primary/20 hover:bg-primary hover:text-primary-foreground magical-glow"
            onClick={nextPhoto}
            disabled={isTransitioning}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center mt-8 space-x-2">
          {samplePhotos.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex ? 'bg-primary scale-125' : 'bg-primary/30'
              }`}
              onClick={() => {
                if (!isTransitioning) {
                  setIsTransitioning(true);
                  setTimeout(() => {
                    setCurrentIndex(index);
                    setIsTransitioning(false);
                  }, 300);
                }
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
