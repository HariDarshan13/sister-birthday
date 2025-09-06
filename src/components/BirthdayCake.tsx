import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Mic, Wind } from "lucide-react";
import birthdayCakeImage from "@/assets/birthday-cake.jpg";

export const BirthdayCake = () => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [celebrating, setCelebrating] = useState(false);
  const [micActive, setMicActive] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);

  const rafId = useRef<number | null>(null);

  const blowCandles = () => {
    if (!candlesLit) return;

    setCandlesLit(false);
    setCelebrating(true);

    // stop celebration after 4s
    setTimeout(() => setCelebrating(false), 4000);

    // relight after 8s
    setTimeout(() => setCandlesLit(true), 8000);
  };

  const startMicrophoneDetection = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const audioContext = new (window.AudioContext ||
        (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);
      analyser.fftSize = 256;

      const dataArray = new Uint8Array(analyser.fftSize);
      microphone.connect(analyser);

      setMicActive(true);

      const detectBlow = () => {
        analyser.getByteTimeDomainData(dataArray);

        let sumSquares = 0;
        for (let i = 0; i < dataArray.length; i++) {
          const normalized = (dataArray[i] - 128) / 128.0;
          sumSquares += normalized * normalized;
        }
        const rms = Math.sqrt(sumSquares / dataArray.length);
        const volume = rms * 1000;

        setAudioLevel(volume);

        if (volume > 30 && candlesLit) {
          blowCandles();
          stream.getTracks().forEach((t) => t.stop());
          audioContext.close();
          setMicActive(false);
          if (rafId.current) cancelAnimationFrame(rafId.current);
          return;
        }

        rafId.current = requestAnimationFrame(detectBlow);
      };

      detectBlow();

      // stop mic after 10s if nothing detected
      setTimeout(() => {
        if (micActive) {
          stream.getTracks().forEach((t) => t.stop());
          audioContext.close();
          setMicActive(false);
          if (rafId.current) cancelAnimationFrame(rafId.current);
        }
      }, 10000);
    } catch (e) {
      console.error("Microphone error", e);
      blowCandles();
    }
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-pink-50">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-pink-700">
          Make a Wish, Dear Sister 🎂✨
        </h2>
        <p className="font-quicksand text-lg text-gray-600">
          {candlesLit
            ? "Blow out the candles and make your birthday wish!"
            : "Your wish has been made! ✨"}
        </p>

        {/* Cake */}
        <div className="relative max-w-xl mx-auto mt-10">
          <div className="relative bg-white rounded-3xl p-8 shadow-xl">
            <img
              src={birthdayCakeImage}
              alt="Birthday Cake"
              className="w-full h-auto rounded-2xl shadow-lg transform rotate-1"
            />

            {/* Flames */}
            {candlesLit && (
              <div className="absolute inset-0">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute flame"
                    style={{ left: `${25 + i * 12}%`, top: "15%" }}
                  />
                ))}
              </div>
            )}

            {/* Smoke */}
            {!candlesLit && !celebrating && (
              <div className="absolute inset-0">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute smoke"
                    style={{ left: `${25 + i * 12}%`, top: "15%" }}
                  />
                ))}
              </div>
            )}

            {/* Confetti */}
            {celebrating && (
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute confetti"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 20}%`,
                      animationDelay: `${Math.random()}s`,
                    }}
                  >
                    {["🎉", "✨", "🎆", "💖"][i % 4]}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
            <Button
              onClick={blowCandles}
              disabled={!candlesLit}
              className="bg-pink-500 hover:bg-pink-600 text-white"
            >
              <Wind className="w-5 h-5 mr-2" /> Blow Candles
            </Button>
            <Button
              onClick={startMicrophoneDetection}
              disabled={!candlesLit || micActive}
              variant="outline"
              className="border-pink-500 text-pink-600 hover:bg-pink-50"
            >
              <Mic className={`w-5 h-5 mr-2 ${micActive ? "animate-pulse" : ""}`} />
              {micActive ? "Listening..." : "Use Microphone"}
            </Button>
          </div>

          {/* Mic Level */}
          {micActive && (
            <div className="mt-4 flex justify-center">
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-pink-500 transition-all"
                  style={{
                    transform: `scaleX(${Math.min(audioLevel / 50, 1)})`,
                    transformOrigin: "left",
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
