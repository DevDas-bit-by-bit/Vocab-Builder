import React from 'react';
import { GridIcon, PracticeIcon, ProfileIcon } from './Icons';

type View = 'practice' | 'collections';

interface NavItemProps {
    children: React.ReactNode;
    label?: string;
    isActive?: boolean;
    onClick?: () => void;
    ariaLabel: string;
}

const NavItem: React.FC<NavItemProps> = ({ children, label, isActive, onClick, ariaLabel }) => {
    if (label) {
        return (
            <button 
                onClick={onClick}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${isActive ? 'bg-white shadow-md' : 'hover:bg-white/50'}`}
                aria-current={isActive ? 'page' : undefined}
                aria-label={ariaLabel}
            >
                {children}
                <span className={`font-semibold ${isActive ? 'text-gray-900' : 'text-gray-600'}`}>{label}</span>
            </button>
        );
    }
    return (
        <button 
            onClick={onClick}
            className="p-3 rounded-full hover:bg-white/50 transition-colors"
            aria-label={ariaLabel}
            aria-current={isActive ? 'page' : undefined}
        >
            {children}
        </button>
    );
}

interface BottomNavProps {
    currentView: View;
    onNavigate: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onNavigate }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 p-4 pb-6 bg-transparent">
        <div className="flex items-center justify-evenly max-w-sm mx-auto bg-gray-200/50 backdrop-blur-lg rounded-full shadow-lg p-1.5">
            <NavItem 
                onClick={() => onNavigate('collections')}
                isActive={currentView === 'collections'}
                ariaLabel="View your word collections"
            >
                <GridIcon className={`h-6 w-6 ${currentView === 'collections' ? 'text-gray-900' : 'text-gray-700'}`} />
            </NavItem>
            <NavItem 
                label="Practice" 
                isActive={currentView === 'practice'}
                onClick={() => onNavigate('practice')}
                ariaLabel="Go to practice session"
            >
                <PracticeIcon className={`h-6 w-6 ${currentView === 'practice' ? 'text-gray-900' : 'text-gray-700'}`} />
            </NavItem>
            <NavItem
              ariaLabel="View profile (coming soon)"
            >
                <ProfileIcon className="h-6 w-6 text-gray-700" />
            </NavItem>
        </div>
    </div>
  );
};

export default BottomNav;
