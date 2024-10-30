import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Controls from '../components/Controls';
import '@testing-library/jest-dom';

describe('Controls Component', () => {
    test('renders control buttons', () => {
        render(<Controls />);
        const playButton = screen.getByRole('button', { name: /play/i });
        const stopButton = screen.getByRole('button', { name: /stop/i });
        expect(playButton).toBeInTheDocument();
        expect(stopButton).toBeInTheDocument();
    });

    test('play button click triggers onPlay', () => {
        const onPlayMock = jest.fn();
        render(<Controls onPlay={onPlayMock} />);
        const playButton = screen.getByRole('button', { name: /play/i });
        fireEvent.click(playButton);
        expect(onPlayMock).toHaveBeenCalledTimes(1);
    });
});
