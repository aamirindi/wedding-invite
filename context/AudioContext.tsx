"use client";

import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
} from "react";

interface AudioContextType {
  isMuted: boolean;
  isPlaying: boolean;
  toggleSound: () => void;
  playAudio: () => void;
}

const AudioContext = createContext<AudioContextType>({
  isMuted: false,
  isPlaying: false,
  toggleSound: () => {},
  playAudio: () => {},
});

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const isMutedRef = useRef(false);

  // Helper to ensure audio starts playing on user gesture
  const playAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMutedRef.current) {
      audio.muted = true;
    } else {
      audio.muted = false;
    }

    const promise = audio.play();
    if (promise !== undefined) {
      promise
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("Audio playback postponed until user gesture:", err);
        });
    }
  }, []);

  const toggleSound = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted || audio.paused) {
      // Unmute & Play
      audio.muted = false;
      setIsMuted(false);
      isMutedRef.current = false;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(console.error);
    } else {
      // Mute
      audio.muted = true;
      setIsMuted(true);
      isMutedRef.current = true;
    }
  }, [isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.loop = true;
    audio.volume = 0.65;

    // Attempt autoplay upon landing
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Autoplay restricted until first interaction
          const onFirstGesture = () => {
            if (audio && !isMutedRef.current) {
              audio
                .play()
                .then(() => setIsPlaying(true))
                .catch(() => {});
            }
            cleanup();
          };

          const cleanup = () => {
            window.removeEventListener("click", onFirstGesture);
            window.removeEventListener("touchstart", onFirstGesture);
            window.removeEventListener("scroll", onFirstGesture);
            window.removeEventListener("pointerdown", onFirstGesture);
          };

          window.addEventListener("click", onFirstGesture, { passive: true, once: true });
          window.addEventListener("touchstart", onFirstGesture, { passive: true, once: true });
          window.addEventListener("scroll", onFirstGesture, { passive: true, once: true });
          window.addEventListener("pointerdown", onFirstGesture, { passive: true, once: true });
        });
    }

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <AudioContext.Provider value={{ isMuted, isPlaying, toggleSound, playAudio }}>
      {/* Central Audio Element that persists across Page 1 & Page 2 */}
      <audio
        ref={audioRef}
        src="/audio/wedding-song.m4a"
        preload="auto"
        loop
      />
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
