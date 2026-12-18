import { useCallback, useEffect, useState } from 'react';
import { TopBar } from './components/TopBar';
import { TopicsView } from './components/TopicsView';
import { TopicChapterView } from './components/TopicChapterView';
import { SwipeDeckView } from './components/SwipeDeckView';
import { PracticeQuizView } from './components/PracticeQuizView';
import { FiguresView } from './components/FiguresView';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { parseExamCorpus, type ParsedCorpus } from './utils/corpusParser';
import { loadProgress, saveProgress } from './utils/storage';
import type { AppView, ExamTrack, StudyProgress, SyllabusModuleId } from './types/study';

const CORPUS_URL = '/assets/aistudio/Tnpsc-Upsc_History_08cdf825.txt';

function getInitialViewFromQuery(): AppView {
  if (typeof window === 'undefined') return 'topics';
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') return 'swipe';
  const v = params.get('view');
  if (v === 'swipe' || v === 'quiz' || v === 'figures' || v === 'topics') {
    return v;
  }
  return 'topics';
}

function AppShell() {
  const { t } = useLanguage();
  const [corpus, setCorpus] = useState<ParsedCorpus | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<AppView>(getInitialViewFromQuery);
  const [selectedChapterId, setSelectedChapterId] = useState<SyllabusModuleId>('tn-reform');
  const [swipeModuleId, setSwipeModuleId] = useState<SyllabusModuleId | 'all'>('all');
  const [swipeRawTopic, setSwipeRawTopic] = useState<string | 'all'>('all');
  const [swipeExamTrack, setSwipeExamTrack] = useState<ExamTrack>('all');
  const [quizModuleId, setQuizModuleId] = useState<SyllabusModuleId | 'all'>('all');
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  const fetchCorpus = useCallback(async () => {
    setLoadError(null);
    try {
      const response = await fetch(CORPUS_URL);
      if (!response.ok) {
        throw new Error(`Could not load exam syllabus dataset (HTTP ${response.status}).`);
      }
      const text = await response.text();
      const parsed = parseExamCorpus(text);
      if (parsed.rows.length === 0) {
        throw new Error('Exam syllabus dataset parsed with zero records.');
      }
      setCorpus(parsed);
    } catch (err) {
      setLoadError(err instanceof Error ? err.message : 'Failed to load study syllabus data.');
    }
  }, []);

  useEffect(() => {
    void fetchCorpus();
  }, [fetchCorpus]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleMarkMastered = useCallback((cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      masteredIds: prev.masteredIds.includes(cardId)
        ? prev.masteredIds
        : [...prev.masteredIds, cardId],
      reviewIds: prev.reviewIds.filter((id) => id !== cardId),
    }));
  }, []);

  const handleMarkReview = useCallback((cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      reviewIds: prev.reviewIds.includes(cardId) ? prev.reviewIds : [...prev.reviewIds, cardId],
      masteredIds: prev.masteredIds.filter((id) => id !== cardId),
    }));
  }, []);

  const handleToggleBookmark = useCallback((cardId: string) => {
    setProgress((prev) => ({
      ...prev,
      bookmarkedIds: prev.bookmarkedIds.includes(cardId)
        ? prev.bookmarkedIds.filter((id) => id !== cardId)
        : [...prev.bookmarkedIds, cardId],
    }));
  }, []);

  const handleToggleLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessonIds: prev.completedLessonIds.includes(lessonId)
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId],
    }));
  }, []);

  const handleRecordQuizAnswer = useCallback((isCorrect: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizAnswered: prev.quizAnswered + 1,
      quizCorrect: prev.quizCorrect + (isCorrect ? 1 : 0),
    }));
  }, []);

  const openChapter = useCallback((moduleId: SyllabusModuleId) => {
    setSelectedChapterId(moduleId);
    setActiveView('chapter');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const openSwipe = useCallback(
    (moduleId: SyllabusModuleId | 'all', rawTopic: string | 'all' = 'all', track: ExamTrack = 'all') => {
      setSwipeModuleId(moduleId);
      setSwipeRawTopic(rawTopic);
      setSwipeExamTrack(track);
      setActiveView('swipe');
      window.scrollTo({ top: 0, behavior: 'instant' });
    },
    []
  );

  const openQuiz = useCallback((moduleId: SyllabusModuleId | 'all') => {
    setQuizModuleId(moduleId);
    setActiveView('quiz');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleNavigate = useCallback((view: AppView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111827] pb-[72px] md:pb-0">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onStartSwiping={() => openSwipe('all')}
      />

      <main className="flex-1">
        {loadError ? (
          <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
            <h1 className="font-display text-2xl font-semibold text-slate-900">
              {t('errorTitle')}
            </h1>
            <p className="text-sm text-slate-600">{loadError}</p>
            <button
              type="button"
              onClick={() => void fetchCorpus()}
              className="min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg cursor-pointer"
            >
              {t('errorRetry')}
            </button>
          </div>
        ) : !corpus ? (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6" aria-busy="true">
            <div className="h-8 w-64 bg-slate-200 rounded-lg animate-pulse" />
            <div className="h-4 w-96 max-w-full bg-slate-200 rounded animate-pulse" />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-56 bg-white border border-slate-200 rounded-xl p-6 space-y-3">
                  <div className="h-4 w-32 bg-slate-100 rounded animate-pulse" />
                  <div className="h-6 w-3/4 bg-slate-100 rounded animate-pulse" />
                  <div className="h-14 w-full bg-slate-100 rounded animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {activeView === 'topics' && (
              <TopicsView
                corpus={corpus}
                progress={progress}
                onOpenChapter={openChapter}
                onSwipeModule={(mId, track) => openSwipe(mId, 'all', track ?? 'all')}
                onOpenQuiz={openQuiz}
              />
            )}

            {activeView === 'chapter' && (
              <TopicChapterView
                moduleId={selectedChapterId}
                corpus={corpus}
                progress={progress}
                onBack={() => handleNavigate('topics')}
                onToggleLessonComplete={handleToggleLessonComplete}
                onStartSwipe={(mId, rawTopic) => openSwipe(mId, rawTopic ?? 'all')}
                onStartQuiz={(mId) => openQuiz(mId)}
              />
            )}

            {activeView === 'swipe' && (
              <SwipeDeckView
                corpus={corpus}
                progress={progress}
                initialModuleId={swipeModuleId}
                initialRawTopic={swipeRawTopic}
                initialExamTrack={swipeExamTrack}
                onMarkMastered={handleMarkMastered}
                onMarkReview={handleMarkReview}
                onToggleBookmark={handleToggleBookmark}
                onOpenChapter={openChapter}
              />
            )}

            {activeView === 'quiz' && (
              <PracticeQuizView
                corpus={corpus}
                initialModuleId={quizModuleId}
                onRecordAnswer={handleRecordQuizAnswer}
                onOpenChapter={openChapter}
              />
            )}

            {activeView === 'figures' && (
              <FiguresView corpus={corpus} onOpenChapter={openChapter} />
            )}
          </>
        )}
      </main>

      <footer className="hidden md:block border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex items-center justify-between gap-6 text-xs text-slate-500">
          <span>{t('footerTitle')}</span>
          <span className="font-mono tabular-nums">
            {corpus
              ? t('footerStats', {
                  rows: corpus.rows.length,
                  questions: corpus.pastQuestionCards.length,
                  start: corpus.yearRange[0],
                  end: corpus.yearRange[1],
                })
              : t('footerLoading')}
          </span>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
