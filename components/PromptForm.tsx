
import React, { useState } from 'react';
import { WandIcon } from './icons';

interface PromptFormProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

export const PromptForm: React.FC<PromptFormProps> = ({ onGenerate, isLoading }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onGenerate(prompt);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2 w-full">
      <input
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="e.g., a stoic samurai warrior in a bamboo forest"
        disabled={isLoading}
        className="w-full px-5 py-4 bg-slate-800/50 border border-slate-600 rounded-full focus:ring-2 focus:ring-purple-500 focus:outline-none transition-all duration-300 text-lg placeholder-slate-400"
      />
      <button
        type="submit"
        disabled={isLoading || !prompt.trim()}
        className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-purple-600 hover:bg-purple-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold rounded-full transition-all duration-300 text-lg shadow-lg hover:shadow-purple-500/50 focus:ring-4 focus:ring-purple-500/50 focus:outline-none shrink-0"
      >
        <WandIcon />
        <span>{isLoading ? 'Creating...' : 'Generate'}</span>
      </button>
    </form>
  );
};
