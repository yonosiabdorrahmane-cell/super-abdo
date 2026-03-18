const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

/**
 * Plays a synthesized sound effect using oscillators.
 * @param {number} startFreq - Starting frequency in Hz.
 * @param {number} endFreq - Ending frequency in Hz.
 * @param {number} duration - Duration in seconds.
 * @param {string} type - Oscillator type ('square', 'sine', 'triangle', 'sawtooth').
 */
function playSynthSound(startFreq, endFreq, duration, type = 'square', volume = 0.1) {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(startFreq, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(endFreq, audioCtx.currentTime + duration);

    gainNode.gain.setValueAtTime(volume, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration);
}

const sounds = {
    jump: () => playSynthSound(150, 600, 0.1, 'square', 0.05),
    coin: () => {
        playSynthSound(800, 1200, 0.05, 'sine', 0.1);
        setTimeout(() => playSynthSound(1200, 1600, 0.1, 'sine', 0.1), 50);
    },
    death: () => playSynthSound(300, 50, 0.3, 'sawtooth', 0.1),
    checkpoint: () => {
        playSynthSound(400, 800, 0.2, 'triangle', 0.1);
        playSynthSound(600, 1000, 0.2, 'triangle', 0.05);
    },
    portal: () => {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => playSynthSound(100 + (i * 200), 1000 - (i * 100), 0.2, 'sine', 0.05), i * 50);
        }
    },
    attack: () => playSynthSound(400, 100, 0.1, 'sawtooth', 0.05),
    enemyKill: () => playSynthSound(200, 800, 0.1, 'square', 0.1)
};
