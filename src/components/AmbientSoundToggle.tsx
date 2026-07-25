import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

export function AmbientSoundToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isPlayingRef = useRef(false);
  const timerRef = useRef<number | null>(null);

  // Japanese Hirajoshi Pentatonic Scale frequencies (A3, Bb3, D4, E4, F4, A4, Bb4, D5)
  const kotoScale = [220.0, 233.08, 293.66, 329.63, 349.23, 440.0, 466.16, 587.33];

  const playKotoNote = (ctx: AudioContext) => {
    if (!isPlayingRef.current) return;

    try {
      const freq = kotoScale[Math.floor(Math.random() * kotoScale.length)];
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Koto timbre uses triangle/sawtooth mix with fast attack and exponential decay
      osc.type = Math.random() > 0.5 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Micro pitch bend for traditional string plucking feel
      osc.frequency.exponentialRampToValueAtTime(freq * 0.995, ctx.currentTime + 0.08);

      const now = ctx.currentTime;
      // Fast attack, natural decay
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.0);
    } catch {
      // AudioContext closed or inactive
    }

    // Schedule next randomized note interval (0.8s to 2.2s for slow relaxing rhythm)
    if (isPlayingRef.current) {
      const delay = Math.random() * 1400 + 800;
      timerRef.current = window.setTimeout(() => playKotoNote(ctx), delay);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      // Stop
      isPlayingRef.current = false;
      setIsPlaying(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.suspend();
      }
    } else {
      // Start
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      isPlayingRef.current = true;
      setIsPlaying(true);
      playKotoNote(audioCtxRef.current);
    }
  };

  useEffect(() => {
    return () => {
      isPlayingRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
      }
    };
  }, []);

  return (
    <button
      onClick={toggleSound}
      className={`group relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 border cursor-pointer ${
        isPlaying
          ? 'bg-red-950/80 text-amber-300 border-red-500/80 shadow-md shadow-red-950/50'
          : 'bg-zinc-900/90 text-zinc-300 border-zinc-700/80 hover:bg-zinc-800 hover:text-white hover:border-zinc-500'
      }`}
      title={isPlaying ? 'Mute Japanese Koto Ambient Music' : 'Play Japanese Koto Ambient Sound'}
    >
      <div className="relative flex items-center justify-center">
        {isPlaying ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
          </>
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-200" />
        )}
      </div>

      <span className="hidden md:inline-block font-medium">
        {isPlaying ? 'Koto Music: ON' : 'Ambient Music'}
      </span>

      <Music className={`w-3 h-3 ${isPlaying ? 'text-amber-300 animate-bounce' : 'text-zinc-500'}`} />
    </button>
  );
}
