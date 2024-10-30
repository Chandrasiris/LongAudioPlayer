// src/components/ProgressBar.jsx
import React from 'react';

const ProgressBar = ({ currentTime, duration }) => {
    const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

    return (
        <div className="progress-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progressPercentage}>
            <div className="progress-bar__inner" style={{ width: `${progressPercentage}%` }}></div>
        </div>
    );
};

export default ProgressBar;
