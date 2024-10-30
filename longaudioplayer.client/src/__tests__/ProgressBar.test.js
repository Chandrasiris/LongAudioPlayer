import React from 'react';
import { render, screen } from '@testing-library/react';
import ProgressBar from '../components/ProgressBar';
import '@testing-library/jest-dom';


describe('ProgressBar Component', () => {
    test('renders ProgressBar component', () => {
        render(<ProgressBar currentTime={0} duration={100} />);
        const progressBar = screen.getByRole('progressbar');
        expect(progressBar).toBeInTheDocument();
    });

    test('updates progress correctly', () => {
        const { rerender } = render(<ProgressBar currentTime={20} duration={100} />);
        const progressBarInner = screen.getByRole('progressbar').firstChild;

        // Check initial progress width
        expect(progressBarInner).toHaveStyle({ width: '20%' });

        // Re-render with updated props
        rerender(<ProgressBar currentTime={50} duration={100} />);
        expect(progressBarInner).toHaveStyle({ width: '50%' });
    });
});