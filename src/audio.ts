import { samples, initStrudel, evaluate } from '@strudel/web';


// Ensure Strudel is initialized only once
let isInitialized = false;

export const initAudio = async () => {
    if (isInitialized) return;

    try {
        // Initialize Strudel with default samples
        initStrudel({
            prebake: () => samples('github:tidalcycles/dirt-samples'),
        });
        isInitialized = true;
        console.log("Audio Engine Initialized");
    } catch (e) {
        console.error("Audio Initialization Failed", e);
    }
};

export const playNote = (instrument: string, n: string) => {
    if (!isInitialized) {
        console.warn("Audio not initialized yet!");
        return;
    }

    try {
        // Construct code string for evaluation
        // This avoids scheduling issues by treating each hit as a unique mini-pattern
        // Use s() for sound bank, note() for pitch
        let code = '';
        if (instrument === 'bd' || instrument === 'gm_kit') {
            // For drums, we just play the sound directly if n is the sound name
            // e.g. s("bd")
            code = `s("${n}").play()`;
        } else {
            // For melodic instruments
            code = `note("${n}").s("${instrument}").play()`;
        }

        evaluate(code);
    } catch (e) {
        console.error("Play Note Error", e);
    }
};

let currentLoopScheduler: any = null;

export const toggleLoop = (instrument: string) => {
    if (currentLoopScheduler) {
        currentLoopScheduler.stop();
        currentLoopScheduler = null;
        return false;
    }

    // Example loop pattern code
    const patternCode = `note("c3 [e3, g3] g3 c4").s("${instrument}").play()`;

    try {
        const result = evaluate(patternCode);
        currentLoopScheduler = result; // evaluate returns the scheduler/cyclist
        return true;
    } catch (e) {
        console.error("Loop Error", e);
        return false;
    }
};
