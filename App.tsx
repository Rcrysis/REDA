
import React, { useState, useCallback } from 'react';
import type { Book } from './types';
import { generateBookContent, generateBookCover } from './services/geminiService';
import BookGeneratorForm from './components/BookGeneratorForm';
import BookDisplay from './components/BookDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import { LogoIcon } from './components/icons';

const App: React.FC = () => {
  const [book, setBook] = useState<Book | null>(null);
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateBook = useCallback(async (style: string, theme: string) => {
    setIsLoading(true);
    setError(null);
    setBook(null);
    setCoverImage(null);

    try {
      const coverPrompt = `Une couverture de livre de style ${style} pour une histoire sur ${theme}. Style artistique, épique et détaillé.`;
      
      const [generatedBook, generatedCover] = await Promise.all([
        generateBookContent(style, theme),
        generateBookCover(coverPrompt)
      ]);
      
      setBook(generatedBook);
      setCoverImage(generatedCover);

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "Une erreur inconnue est survenue lors de la génération du livre.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <LogoIcon className="w-12 h-12 text-indigo-400" />
            <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Générateur de Livres IA
            </h1>
          </div>
          <p className="text-slate-400 text-lg">
            Créez des histoires complètes avec une couverture en quelques secondes.
          </p>
        </header>

        <main>
          <BookGeneratorForm onGenerate={handleGenerateBook} isLoading={isLoading} />
          
          {isLoading && <LoadingSpinner />}

          {error && (
            <div className="mt-8 bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg text-center">
              <p className="font-semibold">Erreur de Génération</p>
              <p>{error}</p>
            </div>
          )}
          
          {!isLoading && book && coverImage && <BookDisplay book={book} coverImage={coverImage} />}

          {!isLoading && !book && !error && (
            <div className="text-center mt-12 p-8 bg-slate-800/50 border border-slate-700 rounded-xl">
                <h2 className="text-2xl font-semibold text-slate-300 mb-2">Prêt à créer ?</h2>
                <p className="text-slate-400">Entrez un style et un thème ci-dessus pour donner vie à votre histoire.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;
