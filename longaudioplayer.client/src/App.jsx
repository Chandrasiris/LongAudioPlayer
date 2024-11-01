// src/App.jsx
import React, { useState, useRef } from 'react';
import './App.css';
import AudioPlayerControls from './components/AudioPlayerControls';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';

function App() {
    const [file, setFile] = useState(null);
    const [audioSrc, setAudioSrc] = useState("");
    const [playlist, setPlaylist] = useState([]);
    const fileInputRef = useRef(null);

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        const audioFiles = files.filter(file => file.type.startsWith("audio/"));

        if (!audioFiles.length < files.length) {
            setPlaylist((prevPlaylist) => [...prevPlaylist, ...files]);
        }
        else {
            alert("Only audio files are allowed!");
        }
    };

    const handleAddFileClick = () => {
        fileInputRef.current.click();  // Trigger file input on button click
    };

    const selectFile = (fileItem) => {
        setFile(fileItem);
        setAudioSrc(URL.createObjectURL(fileItem));
    };

    return (
        <div className="audio-player-container">
            <h1>Long Audio Player</h1>

            {/* Playlist Section */}
            <div className="playlist">
                <h3>Playlist</h3>
                <button className="add-file-button" onClick={handleAddFileClick}>
                    <FontAwesomeIcon icon={faPlus} /> Add Item
                </button>
                <input
                    type="file"
                    accept="audio/*"
                    multiple
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />
                <div className="playlist-items">
                    {playlist.map((fileItem, index) => (
                        <button
                            key={index}
                            onClick={() => selectFile(fileItem)}
                            className={`playlist-item ${file === fileItem ? 'active' : ''}`}
                        >
                            {fileItem.name}
                        </button>
                    ))}
                </div>
            </div>

            {/* Audio Player Controls */}
            {audioSrc && <AudioPlayerControls audioSrc={audioSrc} file={file} />}

            {/* README Link */}
            <div className="readme-link">
                <a href="/README.html" target="_blank" rel="noopener noreferrer">
                    View README Documentation
                </a>
            </div>
        </div>
    );
}

export default App;
