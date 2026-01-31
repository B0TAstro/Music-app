import { useState, useCallback } from 'react';

interface PadProps {
    label: string;
    note: string;
    color?: string;
    onTrigger: (note: string) => void;
}

export const Pad = ({ label, note, color = 'var(--primary-color)', onTrigger }: PadProps) => {
    const [isActive, setIsActive] = useState(false);

    const handleClick = useCallback(() => {
        setIsActive(true);
        onTrigger(note);
        setTimeout(() => setIsActive(false), 150);
    }, [note, onTrigger]);

    // Handle touch/click for immediate feedback
    // Simple inline styles for dynamic neon color
    const style = {
        borderColor: color,
        color: color,
        boxShadow: isActive ? `0 0 20px ${color}, inset 0 0 10px ${color}` : 'none',
        transform: isActive ? 'scale(0.95)' : 'scale(1)',
        backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
    };

    return (
        <button
            className="pad"
            style={style}
            onPointerDown={handleClick}
        >
            <span style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{label}</span>
            <span style={{ fontSize: '0.8em', opacity: 0.7 }}>{note}</span>
        </button>
    );
};
