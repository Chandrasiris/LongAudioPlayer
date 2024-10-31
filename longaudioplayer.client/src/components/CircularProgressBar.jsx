// src/components/CircularProgressBar.jsx
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const CircularProgressBar = ({ currentTime, duration }) => {
    const progressRef = useRef(null);

    useEffect(() => {
        const radius = 50;
        const circumference = 2 * Math.PI * radius;
        const progressPercentage = duration ? (currentTime / duration) * 100 : 0;

        // Update the circle's stroke-dashoffset based on the progress
        d3.select(progressRef.current)
            .attr('stroke-dasharray', circumference)
            .attr('stroke-dashoffset', circumference - (progressPercentage / 100) * circumference);
    }, [currentTime, duration]);

    return (
        <svg width="120" height="120" className="circular-progress-bar">
            <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#ddd"
                strokeWidth="10"
            />
            <circle
                ref={progressRef}
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#4caf50"
                strokeWidth="10"
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.35s' }}
            />
        </svg>
    );
};

export default CircularProgressBar;
