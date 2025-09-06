import { useState, useEffect } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const WelcomeSection = () => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative">
      {/* Confetti */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            >
              <div className="w-3 h-3 bg-primary rounded-full opacity-80"></div>
            </div>
          ))}
        </div>
      )}

      <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
        {/* Main headline */}
        <div className="relative mb-8">
          <h1 className="font-playfair text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-4 animate-bounce-gentle">
            <span className="block sparkle">Happy Birthday,</span>
            <span className="block text-primary magical-glow">My Dearest Sister</span>
          </h1>
          <div className="absolute -top-4 -right-4 text-primary animate-float">
            <Heart className="w-8 h-8 sm:w-12 sm:h-12 fill-current" />
          </div>
          <div className="absolute -bottom-4 -left-4 text-accent animate-bounce-gentle" style={{animationDelay: '0.5s'}}>
            <Sparkles className="w-6 h-6 sm:w-10 sm:h-10 fill-current" />
          </div>
        </div>

        {/* Subtext */}
        <p className="font-quicksand text-lg sm:text-xl lg:text-2xl text-muted-foreground mb-12 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
          Wishing you endless happiness, love, and surprises today & always! 💖
        </p>

        {/* Decorative elements */}
        <div className="flex justify-center items-center space-x-6 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
          <div className="w-16 h-0.5 bg-gradient-to-r from-transparent to-primary"></div>
          <div className="text-4xl animate-float">🎉</div>
          <div className="w-16 h-0.5 bg-gradient-to-l from-transparent to-primary"></div>
        </div>
      </div>

      {/* Balloons */}
      <div className="absolute top-20 left-10 animate-balloon text-8xl" style={{animationDelay: '1s'}}>🎈</div>
      <div className="absolute top-32 right-16 animate-balloon text-6xl" style={{animationDelay: '1.5s'}}>🎈</div>
      <div className="absolute bottom-40 left-20 animate-balloon text-7xl" style={{animationDelay: '2s'}}>🎈</div>
    </section>
  );
};