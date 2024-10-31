// src/components/ZigZagProgressBar.jsx
import React, { useEffect, useState, useRef, useCallback } from 'react';
import '../styles/ZigZagProgressBar.css';
import { parsePathToPoints, getCurrentPositionOnPath } from '../utils/ZigZagPathDetector';
import { throttle } from 'lodash';

const ZigZagProgressBar = ({ currentTime, duration, bookmarks, lastPosition, onSeek }) => {
    const [pathPoints, setPathPoints] = useState([]);
    const [segmentDistances, setSegmentDistances] = useState([]);
    const isDragging = useRef(false);
    const [previewPosition, setPreviewPosition] = useState(null);
    const progressPercent = duration ? (currentTime / duration) * 100 : 0;

    const svgPathData = "M 10 20 H 300 V 70 H 10 V 120 H 300 V 170 H 10";

    useEffect(() => {
        const points = parsePathToPoints(svgPathData, 200);
        setPathPoints(points);

        const distances = points.reduce((acc, point, index) => {
            if (index === 0) return [0];
            const prev = points[index - 1];
            const distance = acc[index - 1] + Math.sqrt((point.x - prev.x) ** 2 + (point.y - prev.y) ** 2);
            return [...acc, distance];
        }, []);
        setSegmentDistances(distances);
    }, [svgPathData]);

    const { x: currentX, y: currentY } = getCurrentPositionOnPath(pathPoints, progressPercent);
    const lastPlayPercent = duration ? (lastPosition / duration) * 100 : 0;
    const { x: lastPlayX, y: lastPlayY } = getCurrentPositionOnPath(pathPoints, lastPlayPercent);

    const throttledSeek = useCallback(
        throttle((event, boundingRect) => {
            const mouseX = event.clientX - boundingRect.left;
            const mouseY = event.clientY - boundingRect.top;

            const closestPointIndex = pathPoints.reduce((closestIndex, point, index) => {
                const distanceToMouse = Math.sqrt((point.x - mouseX) ** 2 + (point.y - mouseY) ** 2);
                return distanceToMouse < Math.sqrt(
                    (pathPoints[closestIndex].x - mouseX) ** 2 +
                    (pathPoints[closestIndex].y - mouseY) ** 2
                ) ? index : closestIndex;
            }, 0);

            const newProgress = segmentDistances[closestPointIndex] / segmentDistances[segmentDistances.length - 1];
            const newTime = newProgress * duration;

            setPreviewPosition(pathPoints[closestPointIndex]);
            onSeek(newTime);
        }, 50),
        [pathPoints, segmentDistances, duration, onSeek]
    );

    const handleMouseDown = (e) => {
        isDragging.current = true;
        const svgRect = e.target.getBoundingClientRect();
        throttledSeek(e, svgRect);
    };

    const handleMouseMove = (e) => {
        if (isDragging.current) {
            const svgRect = e.target.getBoundingClientRect();
            throttledSeek(e, svgRect);
        }
    };

    const handleMouseUp = () => {
        isDragging.current = false;
        setPreviewPosition(null);
    };

    return (
        <svg
            className="zigzag-progress-bar"
            viewBox="0 0 320 200"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            <path d={svgPathData} fill="none" stroke="#000" strokeWidth="2" />

            {/* Red dot for current position */}
            <circle r="5" fill="red" cx={currentX} cy={currentY} />

            {/* Preview dot during drag (only display if previewPosition is set) */}
            {/*{previewPosition && (*/}
            {/*    <circle r="5" fill="blue" cx={previewPosition.x} cy={previewPosition.y} />*/}
            {/*)}*/}

            {/* Bookmarks */}
            {bookmarks.map((bookmark, index) => {
                const bookmarkPercent = (bookmark / duration) * 100;
                const { x: bookmarkX, y: bookmarkY } = getCurrentPositionOnPath(pathPoints, bookmarkPercent);

                return (
                    <circle
                        key={index}
                        r="5"
                        fill="lightcoral"
                        cx={bookmarkX}
                        cy={bookmarkY}
                    />
                );
            })}
        </svg>
    );
};

export default ZigZagProgressBar;
