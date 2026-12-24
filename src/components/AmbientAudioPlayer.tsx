import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

const TARGET_VOLUME = 0.28;
const STORAGE_KEY = 'urbrand360_audio_muted';

export const AmbientAudioPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const userMutedRef = useRef<boolean>(false);
  const hasInteractedRef = useRef<boolean>(false);

  const [isPlaying, setIsPlaying] = useState(false);

  const stopFade = () => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  };

  const fadeTo = useCallback((target: number, durationMs: number, onComplete?: () => void) => {
    const audio = audioRef.current;
    if (!audio) return;
    stopFade();

    const startVol = audio.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - progress, 3);
      audio.volume = Math.max(0, Math.min(1, startVol + (target - startVol) * eased));

      if (progress < 1) {
        fadeRafRef.current = requestAnimationFrame(step);
      } else {
        fadeRafRef.current = null;
        if (onComplete) onComplete();
      }
    };

    fadeRafRef.current = requestAnimationFrame(step);
  }, []);

  const startPlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || userMutedRef.current) return;

    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeTo(TARGET_VOLUME, 1500);
        })
        .catch(() => {
          // Autoplay blocked by browser until user interacts
          setIsPlaying(false);
        });
    }
  }, [fadeTo]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') {
        userMutedRef.current = true;
      }
    } catch {
      // Ignore storage access errors
    }

    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0;

    // Gentle autoplay attempt (works on repeat/whitelisted sessions)
    if (!userMutedRef.current) {
      startPlayback();
    }

    // Unlock audio on first user gesture anywhere on the page
    const handleFirstInteraction = (e: Event) => {
      if (hasInteractedRef.current) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-audio-toggle="true"]')) {
        hasInteractedRef.current = true;
        return;
      }
      hasInteractedRef.current = true;
      if (!userMutedRef.current && audio.paused) {
        startPlayback();
      }
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
    window.addEventListener('keydown', handleFirstInteraction, { passive: true });

    // Pause gently if tab goes hidden, resume cleanly when tab becomes visible again
    const handleVisibilityChange = () => {
      if (!audio) return;
      if (document.hidden && !audio.paused) {
        fadeTo(0, 300, () => {
          audio.pause();
        });
      } else if (!document.hidden && !userMutedRef.current && isPlaying) {
        startPlayback();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopFade();
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    hasInteractedRef.current = true;

    if (audio.paused || !isPlaying) {
      userMutedRef.current = false;
      try {
        sessionStorage.setItem(STORAGE_KEY, '0');
      } catch {
        // Ignore
      }
      audio.volume = 0;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          fadeTo(TARGET_VOLUME, 700);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      userMutedRef.current = true;
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        // Ignore
      }
      fadeTo(0, 350, () => {
        audio.pause();
        setIsPlaying(false);
      });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/urbrand360-signature.mp3"
        loop
        preload="none"
        playsInline
      />

      <button
        type="button"
        data-audio-toggle="true"
        onClick={toggleAudio}
        aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Mute URBrand 360 ambient audio' : 'Play URBrand 360 ambient audio'}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[8980] inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-[#0A0A0A]/92 text-white border border-white/20 hover:border-[#FF3B47] backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B47]"
      >
        {/* Animated 4-bar Equalizer Indicator */}
        <span className="flex items-end gap-[2.5px] h-3.5 w-4 justify-center" aria-hidden="true">
          {[0.45, 1.0, 0.65, 0.85].map((scale, i) => (
            <span
              key={i}
              className={`w-[2.5px] rounded-full transition-all duration-300 ${
                isPlaying ? 'bg-[#FF3B47]' : 'bg-white/45'
              }`}
              style={{
                height: isPlaying ? `${Math.round(scale * 14)}px` : '4px',
                animation: isPlaying
                  ? `urbrandEq ${0.85 + i * 0.18}s ease-in-out ${i * 0.12}s infinite alternate`
                  : 'none',
              }}
            />
          ))}
        </span>

        <span className="font-mono text-[10px] uppercase tracking-[0.18em] font-semibold text-white/95 hidden sm:inline">
          {isPlaying ? 'SOUND ON' : 'SOUND'}
        </span>

        {isPlaying ? (
          <Volume2 className="w-3.5 h-3.5 text-[#FF3B47] flex-shrink-0" />
        ) : (
          <VolumeX className="w-3.5 h-3.5 text-white/75 flex-shrink-0" />
        )}
      </button>
    </>
  );
};
