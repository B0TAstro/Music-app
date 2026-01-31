import { useState, useEffect } from 'react';
import { initAudio, playNote, toggleLoop } from './audio';
import { Pad } from './components/Pad';

const INSTRUMENTS = {
  piano: { name: 'Piano', type: 'melodic' },
  sawtooth: { name: 'Synth', type: 'melodic' },
  bd: { name: 'Drums', type: 'percussion' },
};

const SCALES = {
  piano: ['c3', 'd3', 'e3', 'f3', 'g3', 'a3', 'b3', 'c4'],
  sawtooth: ['c2', 'e2', 'g2', 'c3', 'e3', 'g3', 'c4', 'e4'],
  bd: ['bd', 'sd', 'hh', 'cp', 'mt', 'ht', 'lt', 'cym'],
};

const KEY_MAP = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k'];

function App() {
  const [started, setStarted] = useState(false);
  const [instrument, setInstrument] = useState<keyof typeof INSTRUMENTS>('piano');
  const [looping, setLooping] = useState(false);

  const start = async () => {
    await initAudio();
    setStarted(true);
  };

  const currentScale = SCALES[instrument];

  const safeTrigger = (n: string) => {
    playNote(instrument, n);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const idx = KEY_MAP.indexOf(e.key.toLowerCase());
      if (idx !== -1 && idx < currentScale.length) {
        safeTrigger(currentScale[idx]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [instrument, currentScale]); // eslint-disable-line react-hooks/exhaustive-deps

  const toggleCurrentLoop = () => {
    const isNowLooping = toggleLoop(instrument);
    setLooping(isNowLooping);
  };

  if (!started) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center p-4 bg-slate-950 text-white z-50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black z-0"></div>

        <div className="z-10 text-center space-y-8 animate-in fade-in zoom-in duration-500">
          <h1 className="text-5xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">
            STRUDEL STUDIO
          </h1>
          <button
            onClick={start}
            className="group relative px-8 py-4 bg-transparent border border-cyan-500/30 text-cyan-400 font-bold rounded-full overflow-hidden transition-all hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"
          >
            <span className="relative z-10 uppercase tracking-widest text-sm">Initialize System</span>
            <div className="absolute inset-0 bg-cyan-500/10 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 text-slate-200">

      {/* Main Interface Container */}
      <div className="w-full max-w-4xl bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative">

        {/* Top light glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50 blur-sm"></div>

        {/* Header */}
        <header className="p-8 border-b border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
            <h1 className="text-xl font-bold tracking-tight text-slate-100">STRUDEL<span className="text-cyan-400 font-light">.OS</span></h1>
          </div>

          {/* Instrument Tabs */}
          <div className="flex bg-black/40 p-1.5 rounded-full border border-white/5">
            {(Object.keys(INSTRUMENTS) as Array<keyof typeof INSTRUMENTS>).map((key) => (
              <button
                key={key}
                onClick={() => setInstrument(key)}
                className={`
                        px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wide transition-all
                        ${instrument === key
                    ? 'bg-slate-800 text-cyan-300 shadow-md border border-white/5'
                    : 'text-slate-500 hover:text-slate-300'
                  }
                      `}
              >
                {INSTRUMENTS[key].name}
              </button>
            ))}
          </div>

          {/* Loop Control */}
          <button
            onClick={toggleCurrentLoop}
            className={`
                    w-12 h-12 rounded-full flex items-center justify-center border transition-all
                    ${looping
                ? 'border-red-500/50 bg-red-500/10 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.2)]'
                : 'border-white/10 bg-white/5 text-slate-400 hover:bg-white/10'
              }
                `}
            title="Toggle Loop"
          >
            {/* Simple icon for loop/play */}
            <div className={`w-3 h-3 rounded-[1px] ${looping ? 'bg-red-500 animate-pulse' : 'border-2 border-current rounded-full'}`}></div>
          </button>
        </header>

        {/* Grid Area */}
        <main className="p-12 bg-gradient-to-b from-transparent to-black/20">
          <div className="grid grid-cols-4 gap-6 place-items-center">
            {currentScale.map((n, i) => (
              <div key={i} className="relative w-full aspect-square max-w-[120px]">
                <Pad
                  label={KEY_MAP[i].toUpperCase()}
                  note={n}
                  onTrigger={safeTrigger}
                />
                {/* Connecting lines or decor could go here */}
              </div>
            ))}
          </div>
        </main>

        {/* Footer Status */}
        <footer className="px-8 py-4 bg-black/30 text-[10px] text-slate-600 font-mono uppercase flex justify-between tracking-widest border-t border-white/5">
          <span>System Ready</span>
          <span>44.1 kHz • 16 bit</span>
        </footer>
      </div>

    </div>
  );
}

export default App;
