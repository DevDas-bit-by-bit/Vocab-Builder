
import React from 'react';
import { RefreshIcon, BookmarkSimpleIcon } from './Icons';

interface TopBarProps {
  current: number;
  total: number;
  onRefresh: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ current, total, onRefresh }) => {
  const progress = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="fixed top-0 left-0 right-0 z-10 p-4 pt-8 sm:px-6 lg:px-8 bg-transparent">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 bg-white/50 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-sm w-40">
          <BookmarkSimpleIcon className="h-5 w-5 text-gray-700" />
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gray-800 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-xs font-medium text-gray-700">{current}/{total}</span>
        </div>
        <button 
          onClick={onRefresh}
          className="bg-white/50 backdrop-blur-sm rounded-full p-2.5 shadow-sm hover:bg-white/70 transition-colors"
          aria-label="Get new words"
        >
          <RefreshIcon className="h-6 w-6 text-gray-800" />
        </button>
      </div>
    </div>
  );
};

export default TopBar;