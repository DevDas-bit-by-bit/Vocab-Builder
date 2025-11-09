
import React from 'react';
import { InfoIcon, ShareIcon, HeartIcon, BookmarkIcon } from './Icons';

interface ActionBarProps {
  isLiked: boolean;
  isSaved: boolean;
  onLike: () => void;
  onSave: () => void;
  onInfo: () => void;
  onNext: () => void;
  infoAvailable: boolean;
}

const ActionButton: React.FC<{ onClick: () => void, children: React.ReactNode, disabled?: boolean }> = ({ onClick, children, disabled }) => (
    <button 
        onClick={onClick} 
        className="p-4 rounded-full bg-white/50 backdrop-blur-sm shadow-md hover:bg-white/70 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={disabled}
    >
        {children}
    </button>
);

const ActionBar: React.FC<ActionBarProps> = ({ isLiked, isSaved, onLike, onSave, onInfo, onNext, infoAvailable }) => {
  return (
    <div className="fixed bottom-24 left-0 right-0 z-10 px-4">
        <div className="flex items-center justify-evenly max-w-sm mx-auto">
            <ActionButton onClick={onInfo} disabled={!infoAvailable}>
                <InfoIcon className={`h-7 w-7 ${infoAvailable ? 'text-gray-800' : 'text-gray-400'}`} />
            </ActionButton>
            <ActionButton onClick={onNext}>
                <ShareIcon className="h-7 w-7 text-gray-800" />
            </ActionButton>
            <ActionButton onClick={onLike}>
                <HeartIcon className={`h-7 w-7 transition-colors ${isLiked ? 'text-red-500 fill-current' : 'text-gray-800'}`} />
            </ActionButton>
            <ActionButton onClick={onSave}>
                <BookmarkIcon className={`h-7 w-7 transition-colors ${isSaved ? 'text-blue-500 fill-current' : 'text-gray-800'}`} />
            </ActionButton>
        </div>
    </div>
  );
};

export default ActionBar;
