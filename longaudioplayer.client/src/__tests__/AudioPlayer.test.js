import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AudioPlayer from '../components/AudioPlayer';
import '@testing-library/jest-dom';

// Mock play and pause methods to avoid jsdom issues
Object.defineProperty(HTMLMediaElement.prototype, 'play', {
    configurable: true,
    value: jest.fn(),
});

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
    configurable: true,
    value: jest.fn(),
});

describe('AudioPlayer Component', () => {
    test('renders play and stop buttons', () => {
        render(<AudioPlayer />);
        const playButton = screen.getByRole('button', { name: /play/i });
        const stopButton = screen.getByRole('button', { name: /stop/i });
        expect(playButton).toBeInTheDocument();
        expect(stopButton).toBeInTheDocument();
    });

    test('clicking play changes playback state', () => {
        render(<AudioPlayer />);
        const playButton = screen.getByRole('button', { name: /play/i });

        // Simulate clicking the play button
        fireEvent.click(playButton);

        // Assert that play method was called (mocked)
        expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
    });
});