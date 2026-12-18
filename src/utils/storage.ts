import type { StudyProgress } from '../types/study';

const STORAGE_KEY = 'itihasa-prep-progress-v1';

export const DEFAULT_PROGRESS: StudyProgress = {
  masteredIds: [],
  reviewIds: [],
  bookmarkedIds: [],
  completedLessonIds: [],
  quizAnswered: 0,
  quizCorrect: 0,
};

export function loadProgress(): StudyProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      masteredIds: Array.isArray(parsed.masteredIds) ? parsed.masteredIds : [],
      reviewIds: Array.isArray(parsed.reviewIds) ? parsed.reviewIds : [],
      bookmarkedIds: Array.isArray(parsed.bookmarkedIds) ? parsed.bookmarkedIds : [],
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      quizAnswered: typeof parsed.quizAnswered === 'number' ? parsed.quizAnswered : 0,
      quizCorrect: typeof parsed.quizCorrect === 'number' ? parsed.quizCorrect : 0,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: StudyProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota / private mode failures
  }
}
