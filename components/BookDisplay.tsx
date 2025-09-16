
import React from 'react';
import type { Book } from '../types';

interface BookDisplayProps {
  book: Book;
  coverImage: string;
}

const BookDisplay: React.FC<BookDisplayProps> = ({ book, coverImage }) => {
  return (
    <div className="mt-10 animate-fade-in bg-slate-800/30 p-6 rounded-xl border border-slate-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        <div className="md:col-span-1">
          <img 
            src={coverImage} 
            alt={`Couverture pour ${book.title}`} 
            className="w-full h-auto object-cover rounded-lg shadow-2xl shadow-indigo-900/50 aspect-[3/4] border-4 border-slate-600"
          />
        </div>
        <div className="md:col-span-2">
          <h2 className="text-4xl font-bold font-serif text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300 mb-4">{book.title}</h2>
          <p className="text-slate-300 font-serif italic text-lg leading-relaxed border-l-4 border-indigo-500 pl-4 py-2">
            {book.summary}
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {book.chapters.map((chapter, index) => (
          <div key={index} className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <h3 className="text-2xl font-bold font-serif text-indigo-400 mb-3">Chapitre {index + 1}: {chapter.title}</h3>
            <div className="text-slate-300 font-serif leading-loose whitespace-pre-wrap text-justify">
              {chapter.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookDisplay;
