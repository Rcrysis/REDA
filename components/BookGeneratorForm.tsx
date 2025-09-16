
import React, { useState } from 'react';
import { SparklesIcon } from './icons';

interface BookGeneratorFormProps {
  onGenerate: (style: string, theme: string) => void;
  isLoading: boolean;
}

const BookGeneratorForm: React.FC<BookGeneratorFormProps> = ({ onGenerate, isLoading }) => {
  const [style, setStyle] = useState('Fantaisie épique');
  const [theme, setTheme] = useState("Un jeune forgeron découvre une épée magique");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (style && theme && !isLoading) {
      onGenerate(style, theme);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-slate-800/50 border border-slate-700 rounded-xl shadow-lg space-y-4 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="style" className="block text-sm font-medium text-slate-300 mb-1">
            Style du Livre
          </label>
          <input
            id="style"
            type="text"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            placeholder="Ex: Science-Fiction, Conte de fées, Horreur..."
            className="w-full bg-slate-700 text-slate-200 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            required
          />
        </div>
        <div>
          <label htmlFor="theme" className="block text-sm font-medium text-slate-300 mb-1">
            Thème de l'Histoire
          </label>
          <input
            id="theme"
            type="text"
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            placeholder="Ex: Un voyageur interstellaire perdu, Une princesse oubliée..."
            className="w-full bg-slate-700 text-slate-200 border border-slate-600 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading || !style || !theme}
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-md transition-all duration-300 shadow-lg transform hover:scale-105"
      >
        <SparklesIcon className="w-5 h-5" />
        {isLoading ? 'Génération en cours...' : 'Générer le Livre'}
      </button>
    </form>
  );
};

export default BookGeneratorForm;
