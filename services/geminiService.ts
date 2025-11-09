
import { Word } from '../types';

// This file now handles fetching word data from the Free Dictionary API.

const API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

// Helper to find the best phonetic string from the API response
const findBestPhonetic = (phonetics: any[]): string => {
    if (!phonetics || phonetics.length === 0) return '';
    const withText = phonetics.find(p => p.text);
    return withText ? withText.text : '';
};

// Maps the complex API response to our simplified Word type
const mapApiDataToWord = (apiData: any): Omit<Word, 'id' | 'isLiked' | 'isSaved'> | null => {
    if (!apiData || !apiData[0]) {
        return null;
    }
    const data = apiData[0];
    const meaning = data.meanings?.[0];
    const definition = meaning?.definitions?.[0];

    if (!meaning || !definition) {
        return null;
    }

    return {
        word: data.word,
        phonetic: findBestPhonetic(data.phonetics),
        partOfSpeech: meaning.partOfSpeech || '',
        definition: definition.definition || 'No definition found.',
        example: definition.example || 'No example available.',
        origin: data.origin || 'Origin not available.',
    };
};

export const fetchWordDetails = async (word: string): Promise<Omit<Word, 'id' | 'isLiked' | 'isSaved'> | null> => {
    try {
        const response = await fetch(`${API_URL}${word}`);
        if (!response.ok) {
            // API returns 404 for words not found, which is an expected failure case.
            console.warn(`Word not found in dictionary API: ${word}`);
            return null;
        }
        const data = await response.json();
        return mapApiDataToWord(data);
    } catch (error) {
        console.error(`Error fetching details for word "${word}":`, error);
        return null;
    }
};
