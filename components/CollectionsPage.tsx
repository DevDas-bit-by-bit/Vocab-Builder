import React from 'react';
import { Word } from '../types';
import { HeartIcon, BookmarkIcon } from './Icons';

interface CollectionsPageProps {
  likedWords: Word[];
  savedWords: Word[];
}

const WordListItem: React.FC<{ word: Word }> = ({ word }) => (
  <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 shadow-sm">
    <h3 className="font-bold text-lg text-gray-900">{word.word}</h3>
    <p className="text-gray-700 text-sm">
        <span className="font-semibold">({word.partOfSpeech})</span> {word.definition}
    </p>
  </div>
);

const EmptyState: React.FC<{ message: string }> = ({ message }) => (
    <div className="text-center py-10 px-4 bg-white/30 rounded-lg">
        <p className="text-gray-500">{message}</p>
    </div>
);

const CollectionsPage: React.FC<CollectionsPageProps> = ({ likedWords, savedWords }) => {
  return (
    <div className="h-full w-full flex flex-col p-4 pt-24 pb-28 overflow-y-auto">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-6 px-2">My Words</h1>
      
      <section className="mb-8">
        <h2 className="flex items-center gap-3 text-xl font-semibold text-gray-800 mb-4 px-2">
            <HeartIcon className="h-6 w-6 text-red-500" />
            Liked Words
        </h2>
        <div className="flex flex-col gap-3">
          {likedWords.length > 0 ? (
            likedWords.map(word => <WordListItem key={`liked-${word.id}`} word={word} />)
          ) : (
            <EmptyState message="You haven't liked any words yet. Tap the heart on words you want to see more often!" />
          )}
        </div>
      </section>

      <section>
        <h2 className="flex items-center gap-3 text-xl font-semibold text-gray-800 mb-4 px-2">
            <BookmarkIcon className="h-6 w-6 text-blue-500" />
            Saved Words
        </h2>
        <div className="flex flex-col gap-3">
          {savedWords.length > 0 ? (
            savedWords.map(word => <WordListItem key={`saved-${word.id}`} word={word} />)
          ) : (
             <EmptyState message="You haven't saved any words yet. Tap the bookmark to save words for later." />
          )}
        </div>
      </section>
    </div>
  );
};

export default CollectionsPage;
