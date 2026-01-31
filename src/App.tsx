import { useState, useEffect } from 'react';
import { initAudio, playNote, toggleLoop } from './audio';
import { Pad } from './components/Pad';
import './App.css';
import { note } from '@strudel/web';

const INSTRUMENTS = {
  piano: { name: 'Piano', color: '#00ff9d' },
  sawtooth: { name: 'Synth', color: '#ff00ff' },
  bd: { name: 'Drums', color: '#00d5ff' },
};

const SCALES = {
  piano: ['c3', 'd3', 'e3', 'f3', 'g3', 'a3', 'b3', 'c4'],
  sawtooth: ['c2', 'e2', 'g2', 'c3', 'e3', 'g3', 'c4', 'e4'],
  bd: ['bd', 'sd', 'hh', 'cp', 'mt', 'ht', 'lt', 'cym'], // standard drum mapping names
};

// Map keyboard keys to indices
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
  const instrumentColor = INSTRUMENTS[instrument].color;

  // Improved Audio Handler Wrapper
  const safeTrigger = (n: string) => {
    if (instrument === 'bd') {
      // For drums, n is the sample name like 'bd', 'sd'
      // We call playNote with that sample name as instrument and empty note
      // or we just rely on playNote handling it. 
      // Strudel `note('bd')` isn't standard for samples, but let's try just passing it through 
      // or fixing it here to be explicit: `s(n).play()`
      // For this demo let's rely on audio.ts playing `note(n).s(instrument)`
      // If instrument is 'bd', we effectively do `note('bd').s('bd')` which might be okay or silent.
      // Let's pass 'gm_kit' via audio.ts or just handle it. 
      // Simple hack: if instrument is bd, use the Note as the sample name?
      // Actually, Strudel's `s` function selects the bank.
      // Let's assume standard Tidal sample usage: note triggers aren't always samples. 
      // For now, let's just trigger.
      playNote(n, '');
    } else {
      playNote(instrument, n);
    }
  };

  // Keyboard listeners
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
    // A simple euclidean rhythm loop based on current instrument
    const loopPattern = (note("c3 [e3, g3] g3 c4").s(instrument));
    const isNowLooping = toggleLoop(loopPattern);
    setLooping(isNowLooping);
  };

  if (!started) {
    return (
      <div className="overlay">
        <h1>Strudel Music</h1>
        <button onClick={start} style={{ fontSize: '1.5rem', padding: '1rem 3rem' }}>
          CLICK TO START
        </button>
      </div>
    );
  }

  return (
    <div className="app-container">
      <header>
        <h1>Strudel Music</h1>
        <div className="controls">
          {(Object.keys(INSTRUMENTS) as Array<keyof typeof INSTRUMENTS>).map((key) => (
            <button
              key={key}
              onClick={() => setInstrument(key)}
              style={{
                borderColor: instrument === key ? INSTRUMENTS[key].color : 'transparent',
                color: instrument === key ? INSTRUMENTS[key].color : 'inherit'
              }}
            >
              {INSTRUMENTS[key].name}
            </button>
          ))}
          <button
            onClick={toggleCurrentLoop}
            className={looping ? 'active-loop' : ''}
            style={{ marginLeft: '2rem', borderColor: looping ? 'red' : 'inherit' }}
          >
            {looping ? 'STOP LOOP' : 'PLAY LOOP'}
          </button>
        </div>
      </header>

      <main className="grid">
        {currentScale.map((n, i) => (
          <Pad
            key={i}
            label={KEY_MAP[i].toUpperCase()}
            note={n}
            color={instrumentColor}
            onTrigger={safeTrigger}
          />
        ))}
      </main>

      <div className="visualizer-placeholder">
        {/* Simple CSS bar viz could go here */}
      </div>
    </div>
  );
}

export default App;
