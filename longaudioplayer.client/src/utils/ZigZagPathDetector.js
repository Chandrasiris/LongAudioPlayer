// src/utils/ZigZagPathDetector.js

/**
 * Manually converts an SVG path string into an array of points by parsing the path commands.
 * This is a simplified approach to get points on the zig-zag path.
 * @param {string} svgPath - The SVG path data string (e.g., "M 10 20 H 300 V 70 H 10").
 * @param {number} numPoints - Number of points to generate along the path.
 * @returns {Array} Array of point objects { x, y }.
 */
export const parsePathToPoints = (svgPath, numPoints = 100) => {
    const commands = svgPath.split(/(?=[MLHV])/); // Split by commands (M, L, H, V)
    const points = [];
    let currentX = 0;
    let currentY = 0;

    commands.forEach((command) => {
        const type = command[0];
        const values = command.slice(1).trim().split(/\s+/).map(Number);

        if (type === 'M' || type === 'L') {
            currentX = values[0];
            currentY = values[1];
            points.push({ x: currentX, y: currentY });
        } else if (type === 'H') {
            currentX = values[0];
            points.push({ x: currentX, y: currentY });
        } else if (type === 'V') {
            currentY = values[0];
            points.push({ x: currentX, y: currentY });
        }
    });

    // Interpolate points if needed for smooth transitions
    const interpolatedPoints = [];
    for (let i = 0; i < points.length - 1; i++) {
        const start = points[i];
        const end = points[i + 1];
        for (let j = 0; j < numPoints / points.length; j++) {
            const t = j / (numPoints / points.length);
            interpolatedPoints.push({
                x: start.x + t * (end.x - start.x),
                y: start.y + t * (end.y - start.y),
            });
        }
    }
    return interpolatedPoints;
};

/**
 * Calculates the red dot's current position based on audio progress.
 * @param {Array} points - Array of points representing the path.
 * @param {number} progressPercent - Current progress of audio as a percentage (0-100).
 * @returns {Object} Current point { x, y } on the path.
 */



export const getCurrentPositionOnPath = (points, progressPercent) => {
    if (points.length === 0) return { x: 0, y: 0 }; // Default position if no points

    const index = Math.floor((progressPercent / 100) * points.length);
    return points[Math.min(index, points.length - 1)] || { x: 0, y: 0 };
};

