// src/components/AudioPlayer.jsx
import React, { useRef, useState, useEffect } from 'react';
import ProgressBar from './ProgressBar';
import Controls from './Controls';

const AudioPlayer = () => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.addEventListener('loadedmetadata', () => {
                setDuration(audioRef.current.duration);
            });
            audioRef.current.addEventListener('timeupdate', () => {
                setCurrentTime(audioRef.current.currentTime);
            });
        }
    }, []);

    const playAudio = () => {
        audioRef.current.play();
        setIsPlaying(true);
    };

    const pauseAudio = () => {
        audioRef.current.pause();
        setIsPlaying(false);
    };

    const stopAudio = () => {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        setIsPlaying(false);
        setCurrentTime(0);
    };

    const handleSeek = (newTime) => {
        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    };

    return (
        <div className="audio-player">
            <audio ref={audioRef} src="/path/to/your/audio/file.mp3" />
            <ProgressBar currentTime={currentTime} duration={duration} onSeek={handleSeek} />
            <Controls isPlaying={isPlaying} onPlay={playAudio} onPause={pauseAudio} onStop={stopAudio} />
        </div>
    );
};

export default AudioPlayer;
