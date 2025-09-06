import { useState } from 'react';
import { Mail, Heart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export const HiddenLetter = () => {
  const [isRevealed, setIsRevealed] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const heartfeltMessage = `My Dear chammathu kutty,

On this special day, I want you to know how truly blessed I am to have you in my life. You've been my partner in crime, my shoulder to cry on, and my biggest cheerleader through every adventure life has thrown our way.

en chellaa thuku eludhura letter tha da idhu inniki enna nallu theriuma en chella thoda birthday da.Dada unakaga eppayum erupan da mahh . unna vitta enaku edhuvum may illa da thangoo unakeyy adhu nalla therium . evolo peroiya ponna analum indha dada va maradhuradha da thangoo seri ya da thangoo. unakaga eppayum
nan erupan da chellam seri ya da thangooo. don't fear about anything ok u r HERO is hear so don't worry da thangoo .

next enoda akkaa kaga...... en akkaa va pathii sollanum naa enoda uyirey nee dha ka summa lam solla la unaku therium allready therium dha da thangoo. inniki dha unoda birthday ama dha nu eppdi paruuu.... solluran eru namba rendu perum ora hospital la porandhom. ora mother toung dha ana ora stomach la porakula 
ippdi erudhalum ennala unna vitutu oru 1mins kuda eruka mudiyadhu ellarum solluvanga thopul kodai yoda erudha dha.kuda porandha dha akka , thangachii ellam nu appdi ellam erudhum unna vitutu yarukaga vum edhuku kaga vum vitut kuduka mattan enoda AMMA APPA AKKA  ellam nee dha nu ka especially enoda real frnd nee dha ka 
collage erukatum scl erukatum adhuku ellam nee dha mella en nalla pathukura . unkuda eruda dha ka naneyy sirikuran , unoda smile haa patha oru happiness varum paruu enaku evolo nalla erikum therium da thangoo APPDIERIKUM NDA THANGOO.aprom evolo voo sandai potu erikum analim namba oruthar oruthar vitu kudu tha dheyy 
illa ka enna analim seri nee dha enaku kedicha gift from the GOD ka. But GOd nu sonna laa ka adhu vum unna dha ka appo appooo papan nanu adhuvum unaku theriyum la thangoo. un mella avolo erikuuu . ka adhu enna nu neee kelu enna eriku nu appooo nanu enoda mouth la solluran appooo solluran thangoo ipppooo padii remaining.
 then finally I love you soo much da thangooo 
 I LOVE YOU SOO MUCH DA THANGAMAILUUU 
 I love you da chella kutty 
 I love u soo much AKKAA 
 I love you soo much mummy 

Thank you for being not just my sister, but my best friend. I love you more than words can express. Never ending LOVE Forever.until my last breath   I love you soo much da thangamailuu 

Happy Birthday da thangooo 🎂💖

With all my love always,
unoda aasai Thambi 
un kutty paiyan
aprom unoda doda✨`;

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cream/30 to-pink-soft/30">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            A Special Message 💌
          </h2>
          <p className="font-quicksand text-lg text-muted-foreground">
            Something special is waiting for you...
          </p>
        </div>

        {!isRevealed ? (
          <div className="flex justify-center">
            <div
              className={`relative transition-all duration-500 cursor-pointer ${
                isHovering ? 'scale-110' : 'scale-100'
              }`}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              onClick={() => setIsRevealed(true)}
            >
              {/* Envelope */}
              <div className={`relative bg-card rounded-lg p-8 magical-glow border-2 border-primary/20 ${
                isHovering ? 'shadow-magical' : 'shadow-soft'
              }`}>
                <div className="relative">
                  <Mail className={`w-24 h-24 sm:w-32 sm:h-32 text-primary mx-auto transition-all duration-300 ${
                    isHovering ? 'animate-bounce-gentle' : ''
                  }`} />
                  
                  {/* Glowing effect */}
                  {isHovering && (
                    <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl animate-pulse"></div>
                  )}
                  
                  {/* Sparkles */}
                  <div className="absolute -top-2 -right-2 text-accent animate-float">
                    <Heart className="w-6 h-6 fill-current" />
                  </div>
                  <div className="absolute -bottom-2 -left-2 text-primary animate-bounce-gentle" style={{animationDelay: '0.5s'}}>
                    ✨
                  </div>
                </div>
                
                <p className="font-quicksand text-lg text-muted-foreground mt-6">
                  Click to open your special letter
                </p>
              </div>
              
              {/* Hover glow */}
              {isHovering && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/10 to-primary-glow/5 rounded-lg blur-lg -z-10"></div>
              )}
            </div>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <Card className="relative bg-card/95 backdrop-blur-sm border-primary/20 p-8 sm:p-12 magical-glow max-w-3xl mx-auto">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
                onClick={() => setIsRevealed(false)}
              >
                <X className="w-5 h-5" />
              </Button>
              
              <div className="prose prose-lg max-w-none">
                <div className="whitespace-pre-line font-quicksand text-foreground leading-relaxed text-left">
                  {heartfeltMessage}
                </div>
              </div>
              
              {/* Decorative hearts */}
              <div className="flex justify-center mt-8 space-x-4">
                <Heart className="w-6 h-6 text-primary fill-current animate-float" />
                <Heart className="w-8 h-8 text-accent fill-current animate-bounce-gentle" style={{animationDelay: '0.3s'}} />
                <Heart className="w-6 h-6 text-primary-glow fill-current animate-float" style={{animationDelay: '0.6s'}} />
              </div>
            </Card>
          </div>
        )}
      </div>
    </section>
  );
};