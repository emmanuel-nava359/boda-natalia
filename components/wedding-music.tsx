'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

/**
 * «Inspiring Romantic Piano», PaulYudin.
 * Fuente: https://pixabay.com/music/wedding-inspiring-romantic-piano-155906/
 * Licencia: Pixabay Content License.
 * Coloca la pista descargada legítimamente en public/audio/inspiring-romantic-piano.mp3.
 * La variable NEXT_PUBLIC_WEDDING_MUSIC_URL puede sobrescribir esta ruta.
 */
const MUSIC_SRC =
  process.env.NEXT_PUBLIC_WEDDING_MUSIC_URL?.trim() ||
  '/audio/inspiring-romantic-piano.mp3';

const START_VOLUME = 0.38;

type MusicContextValue = {
  isPlaying: boolean;
  wasActivated: boolean;
  error: string | null;
  volume: number;
  start: () => void;
  toggle: () => void;
  setVolume: (volume: number) => void;
};
const MusicContext = createContext<MusicContextValue | null>(null);

export function useWeddingMusic() {
  const context = useContext(MusicContext);
  if (!context) throw new Error('useWeddingMusic requiere WeddingMusicProvider');
  return context;
}

export function WeddingMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wasActivated, setWasActivated] = useState(false);
  const [volume, setVolumeState] = useState(START_VOLUME);
  const [error, setError] = useState<string | null>(null);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    // Inicia directamente desde el clic del invitado, como requieren los navegadores.
    audio.volume = volume;
    setWasActivated(true);
    setError(null);
    const playPromise = audio.play();
    if (playPromise) {
      void playPromise.then(() => {
        setIsPlaying(true);
        setError(null);
      }).catch(() => {
        setIsPlaying(false);
        setError('No se pudo iniciar la música. Toca reproducir para reintentarlo.');
      });
    }
  }, [volume]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      setIsPlaying(false);
    } else {
      start();
    }
  }, [start]);

  const setVolume = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(1, next));
    setVolumeState(clamped);
    if (audioRef.current) audioRef.current.volume = clamped;
  }, []);

  useEffect(() => {
    // Mantiene la pista durante la navegación interna; pausa al salir del sitio.
    return () => { if (audioRef.current) audioRef.current.pause(); };
  }, []);

  return (
    <MusicContext.Provider value={{ isPlaying, wasActivated, error, volume, start, toggle, setVolume }}>
      {children}
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        preload="none"
        loop
        onPlay={() => { setIsPlaying(true); setError(null); }}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setError('La pista no está disponible. Verifica que el MP3 esté en public/audio.');
        }}
        aria-label="Inspiring Romantic Piano, de PaulYudin"
      />
    </MusicContext.Provider>
  );
}

/** Control de música, preservando la apariencia y funciones actuales. */
export function WeddingMusicControl() {
  const { isPlaying, toggle, error, volume, setVolume } = useWeddingMusic();
  return (
    <aside className="wedding-music-control" aria-label="Control de música">
      <button
        type="button"
        className="music-toggle"
        onClick={toggle}
        aria-label={isPlaying ? 'Pausar música' : 'Reproducir música'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Pausar música' : 'Reproducir Inspiring Romantic Piano'}
      >
        {isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
      </button>
      <div className="music-meta">
        <span className="music-meta-title">Nuestra melodía</span>
        <span className="music-meta-track">Inspiring Romantic Piano · PaulYudin</span>
      </div>
      <label className="music-volume-wrap" title="Volumen de la música">
        {volume === 0 ? <VolumeX size={16}/> : <Volume2 size={16}/>}
        <input
          type="range" min="0" max="100" step="1"
          value={Math.round(volume * 100)}
          onChange={event => setVolume(Number(event.currentTarget.value) / 100)}
          aria-label="Volumen de la música"
        />
      </label>
      {error && <p className="music-error" role="status">{error}</p>}
    </aside>
  );
}
