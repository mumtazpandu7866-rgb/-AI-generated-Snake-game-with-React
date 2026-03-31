import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#00FFFF] font-digital selection:bg-[#FF00FF] selection:text-[#00FFFF] overflow-hidden relative screen-tear">
      <div className="bg-static" />
      <div className="scanlines" />

      <main className="relative z-10 container mx-auto px-4 py-8 h-screen flex flex-col items-center justify-center gap-8">
        <header className="text-center mb-4">
          <h1 className="text-6xl md:text-8xl font-black uppercase glitch-intense" data-text="SYSTEM.OVERRIDE">
            SYSTEM.OVERRIDE
          </h1>
          <p className="text-[#FF00FF] font-mono text-xl mt-2 tracking-widest uppercase animate-pulse">
            [ INITIALIZING AUDIO-VISUAL PROTOCOL... ]
          </p>
        </header>

        <div className="flex flex-col lg:flex-row items-center gap-12 w-full justify-center">
          {/* Left Side - Info/Music */}
          <div className="flex flex-col gap-6 order-2 lg:order-1 w-full max-w-md">
            <div className="flex items-center gap-3 text-[#FF00FF] mb-2 border-b-4 border-[#FF00FF] pb-2">
              <h2 className="text-3xl font-bold uppercase tracking-widest glitch-intense" data-text="AUDIO.STREAM_ACTIVE">AUDIO.STREAM_ACTIVE</h2>
            </div>
            <MusicPlayer />
            
            <div className="jarring-border bg-black p-4 text-xl text-[#00FFFF] font-mono leading-relaxed mt-4">
              <div className="text-[#FF00FF] mb-2 uppercase border-b-2 border-[#00FFFF] pb-1">
                <span className="font-bold">&gt;&gt; INPUT_PARAMETERS</span>
              </div>
              <p>&gt; NAVIGATE: ARROW_KEYS</p>
              <p>&gt; HALT_EXECUTION: SPACEBAR</p>
              <p>&gt; CONSUME: MAGENTA_DATA_PACKETS</p>
              <p>&gt; AVOID: SELF_INTERSECTION</p>
            </div>
          </div>

          {/* Center - Game */}
          <div className="order-1 lg:order-2">
            <SnakeGame />
          </div>
        </div>

        <footer className="absolute bottom-4 left-0 right-0 text-center text-[#FF00FF] text-lg uppercase tracking-[0.5em] pointer-events-none">
          TERMINAL_ID: 0x8F9A • STATUS: UNSTABLE
        </footer>
      </main>
    </div>
  );
}
