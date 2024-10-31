// src/components/AudioPlayerControls.jsx
import React, { useRef, useState, useEffect } from 'react';
import ZigZagProgressBar from './ZigZagProgressBar';
import '../styles/AudioPlayer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlay, faPause, faBookmark, faPlus, faTrash } from '@fortawesome/free-solid-svg-icons';

const AudioPlayerControls = ({ audioSrc, file }) => {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [bookmarks, setBookmarks] = useState([]);
    const [lastPosition, setLastPosition] = useState(0);

    const fileIdentifier = file ? `${file.name}_${file.size}` : null;

    useEffect(() => {
        if (!fileIdentifier) return;

        const savedData = JSON.parse(localStorage.getItem('audioBookmarks')) || {};
        const fileData = savedData[fileIdentifier] || { bookmarks: [], lastPosition: 0 };
        setBookmarks(fileData.bookmarks);
        setLastPosition(fileData.lastPosition);
        setCurrentTime(fileData.lastPosition);

        if (audioRef.current) {
            audioRef.current.currentTime = fileData.lastPosition;
        }
    }, [fileIdentifier]);

    const updateProgress = () => {
        if (!fileIdentifier) return;

        const currentPos = audioRef.current.currentTime;
        setCurrentTime(currentPos);

        const savedData = JSON.parse(localStorage.getItem('audioBookmarks')) || {};
        savedData[fileIdentifier] = {
            ...savedData[fileIdentifier],
            lastPosition: currentPos,
        };
        localStorage.setItem('audioBookmarks', JSON.stringify(savedData));
    };

    const addBookmark = () => {
        const newBookmark = currentTime;
        const updatedBookmarks = [...bookmarks, newBookmark];
        setBookmarks(updatedBookmarks);

        let savedData = JSON.parse(localStorage.getItem('audioBookmarks')) || {};
        savedData[fileIdentifier] = {
            ...savedData[fileIdentifier],
            bookmarks: updatedBookmarks,
        };
        localStorage.setItem('audioBookmarks', JSON.stringify(savedData));
    };

    const handlePlayPause = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    // Seek function for dragging/clicking on ZigZagProgressBar
    const handleSeek = (newTime) => {
        audioRef.current.currentTime = newTime;
        setCurrentTime(newTime);
    };

    // Handle drag start by setting the data for deletion
    const handleDragStart = (event, time) => {
        event.dataTransfer.setData('text/plain', time.toString());
    };

    // Handle dropping to delete bookmark
    const handleDrop = (event) => {
        event.preventDefault();
        const timeToDelete = parseFloat(event.dataTransfer.getData('text/plain'));
        if (!isNaN(timeToDelete)) {
            const updatedBookmarks = bookmarks.filter(time => time !== timeToDelete);
            setBookmarks(updatedBookmarks);

            const savedData = JSON.parse(localStorage.getItem('audioBookmarks')) || {};
            savedData[fileIdentifier] = {
                ...savedData[fileIdentifier],
                bookmarks: updatedBookmarks,
            };
            localStorage.setItem('audioBookmarks', JSON.stringify(savedData));
        }
    };

    const handleDragOver = (event) => {
        event.preventDefault(); // Necessary to allow a drop
    };

    return (
        <div className="audio-player-controls">
            <audio
                ref={audioRef}
                src={audioSrc}
                onTimeUpdate={updateProgress}
                onLoadedMetadata={() => setDuration(audioRef.current.duration)}
            />

            {/* ZigZag Progress Bar */}
            <div className="progress-bar-section">
                <ZigZagProgressBar
                    currentTime={currentTime}
                    duration={duration}
                    bookmarks={bookmarks}
                    lastPosition={lastPosition}
                    onSeek={handleSeek}
                />
            </div>
            <div className="time-insights">
                <span>{formatTime(currentTime)}</span> / <span>{formatTime(duration)}</span>
            </div>

            {/* Controls */}
            <div className="controls">
                <button onClick={handlePlayPause} className="icon-button">
                    <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
                </button>
                <button onClick={addBookmark} className="icon-button">
                    <FontAwesomeIcon icon={faPlus} /> <FontAwesomeIcon icon={faBookmark} />
                </button>

                <input
                    type="range"
                    min="0"
                    max="100"
                    value={duration ? (currentTime / duration) * 100 : 0}
                    onChange={(e) => {
                        const seekTime = (e.target.value / 100) * duration;
                        audioRef.current.currentTime = seekTime;
                        setCurrentTime(seekTime);
                    }}
                />
            </div>

            {/* Bookmarks */}
            <div className="bookmarks">
                <h3>Bookmarks for {file ? file.name : "Unknown File"}</h3>
                <div className="bookmark-grid">
                    {bookmarks.map((time, index) => (
                        <button
                            key={index}
                            onClick={() => (audioRef.current.currentTime = time)}
                            draggable
                            onDragStart={(event) => handleDragStart(event, time)}
                        >
                            Go to {formatTime(time)}
                        </button>
                    ))}
                </div>
            </div>
            {/* Trash Bin for Drag-to-Delete */}
            <div
                className="trash-bin"
                onDrop={handleDrop}
                onDragOver={handleDragOver}
            >
                <FontAwesomeIcon icon={faTrash} size="2x" />
            </div>
        </div>
    );
};

export default AudioPlayerControls;
