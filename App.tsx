
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Word } from './types';
import { sourceWordList } from './data/words';
import { fetchWordDetails } from './services/geminiService';
import TopBar from './components/TopBar';
import WordCard from './components/WordCard';
import ActionBar from './components/ActionBar';
import BottomNav from './components/BottomNav';
import Loader from './components/Loader';
import CollectionsPage from './components/CollectionsPage';

const COLLECTIONS_CACHE_KEY = 'vocabularyCollections';
const PRACTICE_SESSION_SIZE = 10;

type View = 'practice' | 'collections';

interface Collections {
  liked: Word[];
  saved: Word[];
}

const App: React.FC = () => {
  const [words, setWords] = useState<Word[]>([]);
  const [collections, setCollections] = useState<Collections>({ liked: [], saved: [] });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [view, setView] = useState<View>('practice');
  const [collectionsLoaded, setCollectionsLoaded] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Load collections from localStorage on initial mount
  useEffect(() => {
    try {
      const cachedCollectionsRaw = localStorage.getItem(COLLECTIONS_CACHE_KEY);
      if (cachedCollectionsRaw) {
        const cachedCollections = JSON.parse(cachedCollectionsRaw) as Collections;
        if (cachedCollections.liked && cachedCollections.saved) {
          setCollections(cachedCollections);
        }
      }
    } catch (e) {
      console.error("Failed to parse cached collections:", e);
      localStorage.removeItem(COLLECTIONS_CACHE_KEY);
    } finally {
      setCollectionsLoaded(true);
    }
  }, []);

  // Persist collections to localStorage whenever they change
  useEffect(() => {
    if (collectionsLoaded) {
      localStorage.setItem(COLLECTIONS_CACHE_KEY, JSON.stringify(collections));
    }
  }, [collections, collectionsLoaded]);
  
  const loadNewPracticeSession = useCallback(async (currentCollections: Collections) => {
    setLoading(true);
    setError(null);
    setWords([]); // Clear old words immediately

    try {
      const shuffled = [...sourceWordList].sort(() => 0.5 - Math.random());
      const wordsToFetch = shuffled.slice(0, PRACTICE_SESSION_SIZE);

      const wordPromises = wordsToFetch.map(word => fetchWordDetails(word));
      const fetchedWordDetails = await Promise.all(wordPromises);
      
      const validWords = fetchedWordDetails.filter(Boolean) as Omit<Word, 'id' | 'isLiked' | 'isSaved'>[];

      if (validWords.length === 0) {
        throw new Error("Could not load any words from the API.");
      }
      
      const sessionWords = validWords.map((word, index) => ({
        ...word,
        id: index,
        isLiked: currentCollections.liked.some(c => c.word.toLowerCase() === word.word.toLowerCase()),
        isSaved: currentCollections.saved.some(s => s.word.toLowerCase() === word.word.toLowerCase()),
      }));

      setWords(sessionWords);

      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
      setCurrentIndex(0);
    } catch (e: any) {
      console.error("Failed to load practice session:", e);
      setError("Couldn't load new words. Please check your internet connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if(collectionsLoaded) {
        loadNewPracticeSession(collections);
    }
  }, [collectionsLoaded, loadNewPracticeSession]);

  useEffect(() => {
    if (view !== 'practice') return;

    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const { scrollTop, clientHeight } = scrollContainerRef.current;
        const index = Math.round(scrollTop / (clientHeight - 1));
        if (index !== currentIndex) {
          setCurrentIndex(index);
        }
      }
    };

    const container = scrollContainerRef.current;
    let timeoutId: number | null = null;
    const debouncedHandler = () => {
        if(timeoutId) clearTimeout(timeoutId);
        timeoutId = window.setTimeout(handleScroll, 50);
    };

    container?.addEventListener('scroll', debouncedHandler);
    return () => container?.removeEventListener('scroll', debouncedHandler);
  }, [currentIndex, view]);

  const handleLike = (id: number) => {
    const wordToToggle = words.find(w => w.id === id);
    if (!wordToToggle) return;

    const isCurrentlyLiked = wordToToggle.isLiked;
    setWords(words.map(w => w.id === id ? { ...w, isLiked: !isCurrentlyLiked } : w));

    setCollections(prev => {
        const alreadyLiked = prev.liked.some(w => w.word.toLowerCase() === wordToToggle.word.toLowerCase());
        if (!isCurrentlyLiked && !alreadyLiked) {
            return { ...prev, liked: [...prev.liked, { ...wordToToggle, isLiked: true, isSaved: prev.saved.some(s => s.word.toLowerCase() === wordToToggle.word.toLowerCase()) }] };
        } else if (isCurrentlyLiked && alreadyLiked) {
            return { ...prev, liked: prev.liked.filter(w => w.word.toLowerCase() !== wordToToggle.word.toLowerCase()) };
        }
        return prev;
    });
  };

  const handleSave = (id: number) => {
    const wordToToggle = words.find(w => w.id === id);
    if (!wordToToggle) return;

    const isCurrentlySaved = wordToToggle.isSaved;
    setWords(words.map(w => w.id === id ? { ...w, isSaved: !isCurrentlySaved } : w));

    setCollections(prev => {
        const alreadySaved = prev.saved.some(w => w.word.toLowerCase() === wordToToggle.word.toLowerCase());
        if (!isCurrentlySaved && !alreadySaved) {
            return { ...prev, saved: [...prev.saved, { ...wordToToggle, isSaved: true, isLiked: prev.liked.some(l => l.word.toLowerCase() === wordToToggle.word.toLowerCase()) }] };
        } else if (isCurrentlySaved && alreadySaved) {
            return { ...prev, saved: prev.saved.filter(w => w.word.toLowerCase() !== wordToToggle.word.toLowerCase()) };
        }
        return prev;
    });
  };

  const handlePlayAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Text-to-speech is not supported in your browser.');
    }
  };
  
  const handleShowInfo = (origin?: string) => {
      if (origin && origin !== 'Origin not available.') {
          alert(`Word Origin:\n\n${origin}`);
      } else {
          alert('Origin information is not available for this word.');
      }
  };

  const handleNext = () => {
      if(scrollContainerRef.current && currentIndex < words.length - 1) {
          scrollContainerRef.current.scrollTo({
              top: scrollContainerRef.current.clientHeight * (currentIndex + 1),
              behavior: 'smooth'
          });
      }
  };
  
  const handleRefresh = () => {
    loadNewPracticeSession(collections);
  }

  const currentWord = words[currentIndex];

  const renderPracticeView = () => {
    if (loading) return <Loader />;
    
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-8">
                <h2 className="text-xl font-semibold text-red-600 mb-4">An Error Occurred</h2>
                <p className="text-gray-700">{error}</p>
                <button 
                    onClick={handleRefresh}
                    className="mt-6 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors"
                >
                    Try Again
                </button>
            </div>
        );
    }

    if (words.length === 0 && !loading) return (
        <div className="flex items-center justify-center h-full text-center p-8">
            <p className="text-gray-700">No words to practice right now. Try refreshing!</p>
        </div>
    );

    return (
      <>
        <TopBar onRefresh={handleRefresh} current={currentIndex + 1} total={words.length} />
        <main 
            ref={scrollContainerRef}
            className="flex-grow w-full h-full overflow-y-scroll snap-y snap-mandatory"
        >
            {words.map((word) => (
              <WordCard key={word.id} wordData={word} onPlayAudio={() => handlePlayAudio(word.word)} />
            ))}
        </main>
        {currentWord && <ActionBar
            isLiked={currentWord.isLiked}
            isSaved={currentWord.isSaved}
            onLike={() => handleLike(currentWord.id)}
            onSave={() => handleSave(currentWord.id)}
            onInfo={() => handleShowInfo(currentWord.origin)}
            onNext={handleNext}
            infoAvailable={!!currentWord.origin && currentWord.origin !== 'Origin not available.'}
        />}
      </>
    );
  }

  return (
    <div className="bg-[#F8F4EC] text-[#2C2C2C] font-sans h-screen w-screen overflow-hidden flex flex-col antialiased">
      {view === 'practice' ? renderPracticeView() : <CollectionsPage likedWords={collections.liked} savedWords={collections.saved} />}
      <BottomNav currentView={view} onNavigate={setView} />
    </div>
  );
};

export default App;
