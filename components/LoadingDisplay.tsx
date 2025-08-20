
import React, { useState, useEffect } from 'react';

const loadingMessages = [
    "Conjuring masterpiece...",
    "Painting pixels onto the canvas...",
    "Consulting the digital muses...",
    "Mixing palettes of pure imagination...",
    "Warming up the AI's creative circuits...",
    "This might take a moment, great art needs patience."
];

export const LoadingDisplay: React.FC = () => {
    const [message, setMessage] = useState(loadingMessages[0]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = loadingMessages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % loadingMessages.length;
                return loadingMessages[nextIndex];
            });
        }, 3000); // Change message every 3 seconds

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="text-center py-16 flex flex-col items-center justify-center gap-6">
            <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-400"></div>
            <div className="text-slate-300">
                <h2 className="text-2xl font-semibold">Generating Your Portrait</h2>
                <p className="text-slate-400 mt-2">{message}</p>
            </div>
        </div>
    );
}
