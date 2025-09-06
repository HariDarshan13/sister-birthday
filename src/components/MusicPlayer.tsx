import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Create a simple birthday tune using Web Audio API
  useEffect(() => {
    const audioContext = new AudioContext();
    let currentNotes: OscillatorNode[] = [];

    const playNote = (frequency: number, duration: number, delay: number = 0) => {
      setTimeout(() => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
        
        currentNotes.push(oscillator);
      }, delay);
    };

    const playBirthdayTune = () => {
      if (isMuted) return;
      
      // Simple "Happy Birthday" melody
      const notes = [
        { freq: 264, duration: 0.5 }, // C4
        { freq: 264, duration: 0.3 }, // C4
        { freq: 297, duration: 0.7 }, // D4
        { freq: 264, duration: 0.7 }, // C4
        { freq: 352, duration: 0.7 }, // F4
        { freq: 330, duration: 1.2 }, // E4
      ];
      
      notes.forEach((note, index) => {
        playNote(note.freq, note.duration, index * 600);
      });
      
      // Loop the tune
      setTimeout(() => {
        if (isPlaying && !isMuted) {
          playBirthdayTune();
        }
      }, notes.length * 600 + 2000);
    };

    if (isPlaying && !isMuted) {
      audioContext.resume().then(() => {
        playBirthdayTune();
      });
    }

    return () => {
      currentNotes.forEach(note => {
        try {
          note.stop();
        } catch (e) {
          // Note already stopped
        }
      });
      audioContext.close();
    };
  }, [isPlaying, isMuted]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="bg-card/90 backdrop-blur-sm rounded-full p-2 shadow-soft border border-primary/20 flex items-center space-x-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={togglePlay}
          className="w-10 h-10 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" />
          )}
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleMute}
          className="w-10 h-10 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className="w-4 h-4" />
          )}
        </Button>

        {isPlaying && (
          <div className="flex items-center space-x-1 px-2">
            <div className="w-1 h-3 bg-primary animate-bounce rounded-full"></div>
            <div className="w-1 h-4 bg-accent animate-bounce rounded-full" style={{animationDelay: '0.1s'}}></div>
            <div className="w-1 h-2 bg-primary-glow animate-bounce rounded-full" style={{animationDelay: '0.2s'}}></div>
          </div>
        )}
      </div>
      
      {isPlaying && (
        <div className="absolute -bottom-8 right-0 text-xs font-quicksand text-muted-foreground whitespace-nowrap">
          🎵 Birthday melody
        </div>
      )}
    </div>
  );
};