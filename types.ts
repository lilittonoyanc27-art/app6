
export type Screen = 'home' | 'theory' | 'game';

export interface Conjugation {
  yo: string;
  tu: string;
  el: string;
  nosotros: string;
  vosotros: string;
  ellos: string;
}

export interface VerbInfo {
  infinitive: string;
  reflexive: string;
  meaning: string;
  reflexiveMeaning: string;
  conjugation: Conjugation;
  reflexiveConjugation: Conjugation;
}

export interface Question {
  id: number;
  sentence: string; // The sentence with a blank (e.g., "Yo ____ las manos.")
  sentenceArm: string; // Armenian translation of the sentence
  options: string[];
  correctAnswer: string;
  explanationArm: string;
  verbType: 'normal' | 'reflexive';
}

export interface GameSet {
  verb: string;
  questions: Question[];
}
