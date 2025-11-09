
import React from 'react';
import { Word } from '../types';
import { SpeakerIcon } from './Icons';

interface WordCardProps {
  wordData: Word;
  onPlayAudio: () => void;
}

const WordCard: React.FC<WordCardProps> = ({ wordData, onPlayAudio }) => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-8 snap-start">
      <div className="text-center flex flex-col gap-4 max-w-md">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900">
          {wordData.word}
        </h1>
        <div 
          onClick={onPlayAudio} 
          className="flex items-center justify-center gap-2 text-lg text-gray-600 cursor-pointer bg-gray-100/50 rounded-full px-4 py-1 self-center hover:bg-gray-200/70 transition-colors"
        >
          <span>{wordData.phonetic}</span>
          <SpeakerIcon className="h-5 w-5 text-gray-700" />
        </div>
        <p className="text-lg text-gray-800">
          <span className="font-semibold">({wordData.partOfSpeech})</span> {wordData.definition}
        </p>
        <p className="text-md text-gray-600 italic">
          "{wordData.example}"
        </p>
      </div>
    </div>
  );
};

export default WordCard;
