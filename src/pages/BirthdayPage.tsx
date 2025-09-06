import { useState, useEffect } from 'react';
import { WelcomeSection } from '@/components/WelcomeSection';
import { PhotoGallery } from '@/components/PhotoGallery';
import { HiddenLetter } from '@/components/HiddenLetter';
import { BirthdayCake } from '@/components/BirthdayCake';
import { FloatingAnimations } from '@/components/FloatingAnimations';
import { MusicPlayer } from '@/components/MusicPlayer';

const BirthdayPage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-white-soft via-pink-soft to-primary-glow relative overflow-hidden">
      {/* Floating animations background */}
      <FloatingAnimations />
      
      {/* Music player */}
      <MusicPlayer />
      
      {/* Main content */}
      <div className={`relative z-10 transition-all duration-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <WelcomeSection />
        <PhotoGallery />
        <HiddenLetter />
        <BirthdayCake />
      </div>
    </main>
  );
};

export default BirthdayPage;