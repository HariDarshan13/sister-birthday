import { useEffect, useState } from 'react';

export const FloatingAnimations = () => {
  const [particles, setParticles] = useState<Array<{id: number, type: string, x: number, y: number, delay: number}>>([]);

  useEffect(() => {
    const createParticles = () => {
      const newParticles = [];
      const particleTypes = ['✨', '🦋', '💕', '🌸', '⭐', '💫', '🎈', '🌟'];
      
      for (let i = 0; i < 15; i++) {
        newParticles.push({
          id: i,
          type: particleTypes[Math.floor(Math.random() * particleTypes.length)],
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 5
        });
      }
      
      setParticles(newParticles);
    };

    createParticles();
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Sparkles and floating elements */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute text-2xl sm:text-3xl animate-float opacity-30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${4 + Math.random() * 2}s`
          }}
        >
          {particle.type}
        </div>
      ))}

      {/* Gradient overlays for magical atmosphere */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-primary-glow/5 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-accent/5 to-transparent"></div>
      
      {/* Soft light beams */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-radial from-primary/10 to-transparent rounded-full blur-3xl animate-float"></div>
      <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-gradient-radial from-accent/10 to-transparent rounded-full blur-3xl animate-bounce-gentle" style={{animationDelay: '1s'}}></div>
      
      {/* Twinkling stars */}
      {[...Array(8)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random()}s`
          }}
        >
          <div className="w-2 h-2 bg-primary-glow rounded-full shadow-glow"></div>
        </div>
      ))}
    </div>
  );
};