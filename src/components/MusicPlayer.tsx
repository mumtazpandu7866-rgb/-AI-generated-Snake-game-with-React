import React, { useState, useRef, useEffect } from 'react';

const PLAYLIST = [
  {
    id: 1,
    title: "ERR_0x1: CORRUPTION",
    artist: "UNKNOWN_ENTITY",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/glitch1/200/200"
  },
  {
    id: 2,
    title: "MEM_LEAK_DETECTED",
    artist: "SYS_ADMIN",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/glitch2/200/200"
  },
  {
    id: 3,
    title: "KERNEL_PANIC",
    artist: "VOID_PROCESS",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/glitch3/200/200"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="w-full bg-black jarring-border p-6 relative">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-6">
        <div className="relative w-28 h-28 border-4 border-[#FF00FF] overflow-hidden">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className="w-full h-full object-cover filter grayscale contrast-200"
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 bg-[#00FFFF]/30 mix-blend-overlay flex items-center justify-center">
              <div className="w-full h-1 bg-[#FF00FF] animate-pulse" />
            </div>
          )}
        </div>

        <div className="flex-1 font-mono">
          <h3 className="text-[#00FFFF] font-bold text-2xl truncate uppercase">{currentTrack.title}</h3>
          <p className="text-[#FF00FF] text-lg uppercase">&gt;&gt; {currentTrack.artist}</p>
          
          <div className="mt-4 flex items-center gap-4">
            <button onClick={prevTrack} className="text-[#00FFFF] hover:text-[#FF00FF] text-2xl font-bold">
              [{"<<"}]
            </button>
            <button 
              onClick={togglePlay}
              className="px-6 py-2 border-2 border-[#00FFFF] text-[#00FFFF] hover:bg-[#00FFFF] hover:text-black font-bold uppercase text-xl"
            >
              {isPlaying ? 'HALT' : 'EXEC'}
            </button>
            <button onClick={nextTrack} className="text-[#00FFFF] hover:text-[#FF00FF] text-2xl font-bold">
              [{">>"}]
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="h-4 w-full bg-[#111] border-2 border-[#FF00FF] relative">
          <div 
            className="h-full bg-[#00FFFF]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
};
