export type SyllabusModuleId =
  | 'ancient-india'
  | 'tamil-history'
  | 'tamil-literature'
  | 'medieval-india'
  | 'colonial-1857'
  | 'tn-resistance'
  | 'social-reform'
  | 'tn-reform'
  | 'freedom-struggle'
  | 'post-independence-culture';

export type ExamTrack = 'all' | 'tnpsc' | 'upsc';
export type RevisionPass = 'all' | 'first-pass' | 'traps';
export type CardSourceMode = 'mixed' | 'concepts' | 'past-questions';
export type QueueFilter = 'all' | 'unmastered' | 'review' | 'bookmarked';
export type AppView = 'topics' | 'chapter' | 'swipe' | 'quiz' | 'figures';

export interface RawExamRow {
  id: string;
  name: string;
  normalizedName: string;
  topic: string;
  moduleId: SyllabusModuleId;
  exam: string;
  examTrack: 'tnpsc' | 'upsc';
  year: number;
  examDate: string;
  questionNo: string;
  role: string;
  isFirstPass: boolean;
  isTrap: boolean;
  whatToStudy: string;
}

export interface QuestionFigureEntry {
  name: string;
  normalizedName: string;
  role: string;
  isFirstPass: boolean;
  isTrap: boolean;
}

export interface ExamQuestionCard {
  id: string;
  cardKind: 'past-question' | 'concept';
  moduleId: SyllabusModuleId;
  rawTopic: string;
  exam: string;
  examTrack: 'tnpsc' | 'upsc';
  year: number;
  questionNo: string;
  whatToStudy: string;
  isFirstPass: boolean;
  hasTraps: boolean;
  figures: QuestionFigureEntry[];
  primaryAnswers: string[];
  distractors: string[];
  falseItems: string[];
  studyAnswer: string;
  studyExplanation: string;
  examTrapNote?: string;
}

export interface StudyLesson {
  id: string;
  title: string;
  period: string;
  summary: string;
  keyPoints: string[];
  examFocus: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  detail: string;
}

export interface ExamTrap {
  confusion: string;
  fact: string;
}

export interface ConceptCardSeed {
  id: string;
  moduleId: SyllabusModuleId;
  subtopic: string;
  prompt: string;
  answer: string;
  explanation: string;
  examTrapNote?: string;
  keyFigures: string[];
}

export interface TextbookLessonProse {
  /** Multi-paragraph book-style narrative explaining causes, sequence, administration, society & aftermath */
  paragraphs: string[];
  /** Optional primary-source quote, inscription excerpt, or historical slogan */
  primarySource?: {
    quote: string;
    attribution: string;
  };
  /** Optional thematic breakdown (e.g. Causes -> Course -> Consequences, or Administration / Economy / Art) */
  subSections?: {
    heading: string;
    body: string;
  }[];
}

export interface TextbookReferenceTable {
  id: string;
  title: string;
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GlossaryTerm {
  term: string;
  meaning: string;
}

export interface ModuleTextbookEnrichment {
  moduleId: SyllabusModuleId;
  chapterIntroduction: string;
  learningObjectives: string[];
  estimatedMinutes: number;
  lessonProse: Record<string, TextbookLessonProse>;
  referenceTables: TextbookReferenceTable[];
  glossary: GlossaryTerm[];
}

export interface SyllabusModule {
  id: SyllabusModuleId;
  number: string;
  title: string;
  shortTitle: string;
  syllabusTag: string;
  eraRange: string;
  overview: string;
  rawTopics: string[];
  timeline: TimelineEvent[];
  lessons: StudyLesson[];
  examTraps: ExamTrap[];
  conceptCards: ConceptCardSeed[];
}

export interface FigureBio {
  era: string;
  roleTitle: string;
  keyFacts: string[];
  worksOrTitles?: string;
  examTip: string;
}

export interface FigureRecord {
  normalizedName: string;
  displayName: string;
  variants: string[];
  totalAppearances: number;
  firstPassCount: number;
  distractorCount: number;
  tnpscCount: number;
  upscCount: number;
  moduleIds: SyllabusModuleId[];
  years: number[];
  appearances: RawExamRow[];
  bio: FigureBio;
}

export interface QuizQuestion {
  id: string;
  moduleId: SyllabusModuleId;
  rawTopic: string;
  exam: string;
  examTrack: 'tnpsc' | 'upsc';
  year: number;
  questionNo: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface StudyProgress {
  masteredIds: string[];
  reviewIds: string[];
  bookmarkedIds: string[];
  completedLessonIds: string[];
  quizAnswered: number;
  quizCorrect: number;
}
