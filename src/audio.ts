import { superdough, samples } from '@strudel/web';
import { controls } from '@strudel/core';

const { note } = controls;

let isStarted = false;

export const initAudio = async () => {
    if (isStarted) return;
    try {
        await superdough(samples('github:tidalcycles/dirt-samples'));
        isStarted = true;
        console.log("Audio initialized");
    } catch (e) {
        console.error("Failed to initialize audio", e);
    }
};

export const playNote = (instrument: string, n: string) => {
    // Triggers a single immediate note
    note(n).s(instrument).play();
};

// Simple loop toggle example (placeholder for more complex scheduling)
let scheduler: any = null;

export const toggleLoop = (pattern: any) => {
    if (scheduler) {
        scheduler.stop();
        scheduler = null;
        return false;
    } else {
        scheduler = pattern.play();
        return true;
    }
};
