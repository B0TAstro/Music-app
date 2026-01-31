import { useState, useCallback } from 'react';

interface PadProps {
    label: string;
    note: string;
    onTrigger: (note: string) => void;
}

export const Pad = ({ label, note, onTrigger }: PadProps) => {
    const [isActive, setIsActive] = useState(false);

    const handleClick = useCallback(() => {
        setIsActive(true);
        onTrigger(note);
        setTimeout(() => setIsActive(false), 150);
    }, [note, onTrigger]);

    // Dark Premium "Glass" Button
    return (
        <button
            className={`
                aspect-square flex flex-col items-center justify-center
                rounded-full border border-white/10 relative overflow-hidden
                backdrop-blur-md transition-all duration-100
                group
                ${isActive
                    ? 'bg-cyan-500/20 border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.4)] scale-95'
                    : 'bg-white/5 hover:bg-white/10 hover:border-white/20 hover:shadow-lg'
                }
            `}
            onPointerDown={handleClick}
        >
            {/* Glowing indicator dot */}
            <div className={`
                absolute top-3 right-3 w-1.5 h-1.5 rounded-full transition-colors
                ${isActive ? 'bg-cyan-400 shadow-[0_0_8px_cyan]' : 'bg-white/10'}
             `}></div>

            <span className={`text-xl font-bold transition-colors ${isActive ? 'text-cyan-200' : 'text-slate-300 group-hover:text-white'}`}>
                {label}
            </span>
            <span className="text-[10px] text-slate-500 font-mono mt-1 tracking-wider uppercase">{note}</span>
        </button>
    );
};
