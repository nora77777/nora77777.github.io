
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="py-6 text-center border-b border-slate-700/50 shadow-lg bg-gray-900/70 backdrop-blur-sm sticky top-0 z-10">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight animate-text-gradient bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent bg-[200%_auto]">
        AI Portrait Studio
      </h1>
    </header>
  );
};
