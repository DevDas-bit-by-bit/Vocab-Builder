
export interface Word {
  id: number;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  origin?: string;
  isLiked: boolean;
  isSaved: boolean;
}
