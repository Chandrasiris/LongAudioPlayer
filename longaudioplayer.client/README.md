# Long Audio Player

This is a React-based Long Audio Player designed to handle and track progress for long audio files, such as audiobooks, using a unique zigzag progress bar. The player keeps track of playback progress, bookmarks, and last-played positions to allow easy resumption of files, even on subsequent sessions.

## Table of Contents
1. [Project Features](#project-features)
2. [Installation](#installation)
3. [Usage](#usage)
4. [File Structure](#file-structure)
5. [Technologies Used](#technologies-used)
6. [Acknowledgments](#acknowledgments)

## Project Features

- **Curved Progress Bar**: Tracks playback position along a zigzag path for a unique visual experience.
- **Memory and Persistence**: Saves playback progress and bookmarks using local storage to maintain user progress between sessions.
- **Mobile-Friendly Design**: Optimized for both desktop and mobile screens, ensuring usability on multiple devices.
- **Bookmarking**: Allows users to add, view, and delete bookmarks for quick reference points within audio files.
- **Playlist Management**: Allows users to load multiple audio files and manage them as a playlist.
- **Drag-and-Drop Bookmark Deletion**: Delete bookmarks by dragging them to a trash bin icon, reducing accidental deletions.

## Installation

### Prerequisites

- **Node.js**: Download and install from [Node.js](https://nodejs.org/).
- **npm**: This project uses npm to manage dependencies (included with Node.js).

### Setup Instructions

1. **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd <project-directory>
    ```

2. **Install dependencies**:
    ```bash
    npm install
    ```

3. **Run the development server**:
    ```bash
    npm start
    ```
   The application should now be running at `http://localhost:3000`.

## Usage

1. **Load Audio Files**: Click on the "Playlist" section’s add button to upload one or more audio files.
2. **Playback**: Use the play/pause button to control playback.
3. **Bookmarking**: While playing, click the bookmark button to mark the current time.
4. **Drag to Delete**: To delete a bookmark, drag it into the trash icon.
5. **Seek within Audio**: Click along the zigzag progress bar or use the slider below to seek specific positions.

## File Structure
├── public │ └── index.html ├── src │ ├── components │ │ ├── AudioPlayerControls.jsx # Main player interface │ │ ├── ZigZagProgressBar.jsx # Zigzag progress bar │ │ └── Controls.jsx # Additional player controls │ ├── styles │ │ ├── AudioPlayer.css # Main player styles │ │ └── ZigZagProgressBar.css # Zigzag progress bar styles │ ├── utils │ │ └── ZigZagPathDetector.js # Utility for handling path positioning │ └── App.jsx # Main app component ├── .gitignore ├── README.md └── package.json


## Technologies Used

- **React**: For building the user interface.
- **Font Awesome**: For icons used in player controls.
- **HTML5 Audio API**: For audio playback and control.

## Acknowledgments

This project was developed to provide a unique and functional audio player capable of handling large, long-form audio content. Special thanks to resources from the React, Font Awesome, and HTML5 Audio API documentation that helped inform the implementation of various features.
