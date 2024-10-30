// src/components/Controls.jsx
import React from 'react';

const Controls = ({ isPlaying, onPlay, onPause, onStop }) => {
    return (
        <div className="controls">
            {isPlaying ? (
                <button onClick={onPause} aria-label="Pause">Pause</button>
            ) : (
                <button onClick={onPlay} aria-label="Play">Play</button>
            )}
            <button onClick={onStop} aria-label="Stop">Stop</button>
        </div>
    );
};

export default Controls;
