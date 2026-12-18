import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, RotateCcw, XCircle } from 'lucide-react';
import { SYLLABUS_MODULES } from '../data/syllabusModules';
import { useLanguage } from '../i18n/LanguageContext';
import { useTranslatedTexts } from '../i18n/contentTranslator';
import { getLocalizedModule } from '../i18n/moduleTranslations';
import type { ParsedCorpus } from '../utils/corpusParser';
import type { ExamTrack, SyllabusModuleId } from '../types/study';

interface PracticeQuizViewProps {
  corpus: ParsedCorpus;
  initialModuleId: SyllabusModuleId | 'all';
  onRecordAnswer: (isCorrect: boolean) => void;
  onOpenChapter: (moduleId: SyllabusModuleId) => void;
}

const ROUND_SIZE = 10;

export function PracticeQuizView({
  corpus,
  initialModuleId,
  onRecordAnswer,
  onOpenChapter,
}: PracticeQuizViewProps) {
  const { language, t } = useLanguage();
  const [moduleFilter, setModuleFilter] = useState<SyllabusModuleId | 'all'>(initialModuleId);
  const [examTrack, setExamTrack] = useState<ExamTrack>('all');
  const [roundOffset, setRoundOffset] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [roundScore, setRoundScore] = useState(0);
  const [roundFinished, setRoundFinished] = useState(false);

  useEffect(() => {
    setModuleFilter(initialModuleId);
    setQIndex(0);
    setSelectedOption(null);
    setRoundScore(0);
    setRoundFinished(false);
    setRoundOffset(0);
  }, [initialModuleId]);

  const matchingPool = useMemo(() => {
    return corpus.quizQuestions.filter((q) => {
      if (moduleFilter !== 'all' && q.moduleId !== moduleFilter) return false;
      if (examTrack !== 'all' && q.examTrack !== examTrack) return false;
      return true;
    });
  }, [corpus.quizQuestions, examTrack, moduleFilter]);

  const roundQuestions = useMemo(() => {
    if (matchingPool.length === 0) return [];
    const start = (roundOffset * ROUND_SIZE) % matchingPool.length;
    const slice = matchingPool.slice(start, start + ROUND_SIZE);
    if (slice.length < Math.min(ROUND_SIZE, matchingPool.length)) {
      return [...slice, ...matchingPool.slice(0, Math.min(ROUND_SIZE, matchingPool.length) - slice.length)];
    }
    return slice;
  }, [matchingPool, roundOffset]);

  const currentQuestion = roundQuestions[qIndex];

  // Translate active question + next 2 lookahead questions
  const quizTranslatableTexts = useMemo(() => {
    const out: string[] = [];
    for (let offset = 0; offset < 3; offset++) {
      const q = roundQuestions[qIndex + offset];
      if (!q) continue;
      out.push(q.rawTopic, q.prompt, ...q.options, q.correctAnswer, q.explanation);
    }
    return out;
  }, [qIndex, roundQuestions]);

  const { tr, isTranslating, translationError, retryTranslation } = useTranslatedTexts(
    quizTranslatableTexts,
    language,
  );

  const handleSelectOption = (option: string) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(option);
    const isCorrect = option === currentQuestion.correctAnswer;
    if (isCorrect) {
      setRoundScore((s) => s + 1);
    }
    onRecordAnswer(isCorrect);
  };

  const handleNext = () => {
    if (qIndex + 1 < roundQuestions.length) {
      setQIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setRoundFinished(true);
    }
  };

  const handleNewRound = (advanceSet: boolean) => {
    setRoundOffset((prev) => (advanceSet ? prev + 1 : prev));
    setQIndex(0);
    setSelectedOption(null);
    setRoundScore(0);
    setRoundFinished(false);
  };

  const handleFilterChange = (nextModule: SyllabusModuleId | 'all', nextTrack: ExamTrack) => {
    setModuleFilter(nextModule);
    setExamTrack(nextTrack);
    setRoundOffset(0);
    setQIndex(0);
    setSelectedOption(null);
    setRoundScore(0);
    setRoundFinished(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
      {/* Header & Controls */}
      <div className="space-y-5">
        <div className="space-y-1.5">
          <p className="font-mono text-xs text-[#1E3A8A] tabular-nums">
            {t('quizEyebrow', { count: matchingPool.length })}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900">
            {t('quizHeading')}
          </h1>
          <p className="text-sm text-slate-600">{t('quizSubtitle')}</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="flex-1">
            <label htmlFor="quiz-module-select" className="sr-only">
              {t('selectModuleForQuiz')}
            </label>
            <select
              id="quiz-module-select"
              value={moduleFilter}
              onChange={(e) => handleFilterChange(e.target.value as SyllabusModuleId | 'all', examTrack)}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900"
            >
              <option value="all">{t('allModulesMcqs', { count: corpus.quizQuestions.length })}</option>
              {SYLLABUS_MODULES.map((m) => {
                const loc = getLocalizedModule(m, language);
                const count = corpus.quizQuestions.filter((q) => q.moduleId === m.id).length;
                return (
                  <option key={m.id} value={m.id}>
                    {m.number}. {loc.shortTitle} ({t('mcqsShort', { count })})
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
            {(['all', 'tnpsc', 'upsc'] as const).map((tr) => (
              <button
                key={tr}
                type="button"
                onClick={() => handleFilterChange(moduleFilter, tr)}
                className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  examTrack === tr
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tr === 'all' ? t('examAll') : tr.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quiz Stage */}
      {matchingPool.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-slate-900">{t('noMcqsTitle')}</p>
          <p className="text-sm text-slate-600">{t('noMcqsSubtitle')}</p>
          <button
            type="button"
            onClick={() => handleFilterChange('all', 'all')}
            className="min-h-[44px] px-5 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-lg cursor-pointer"
          >
            {t('showAllMcqsBtn')}
          </button>
        </div>
      ) : roundFinished ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 text-center space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs text-[#1E3A8A] tabular-nums">{t('roundComplete')}</p>
            <h2 className="font-display text-3xl font-semibold text-slate-900 tabular-nums">
              {t('scoreSummaryTitle', {
                score: roundScore,
                total: roundQuestions.length,
                percent: Math.round((roundScore / roundQuestions.length) * 100),
              })}
            </h2>
            <p className="text-sm text-slate-600 max-w-md mx-auto">{t('scoreSummaryHint')}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleNewRound(false)}
              className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('retrySameSet')}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNewRound(true)}
              className="min-h-[44px] px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg inline-flex items-center gap-2 cursor-pointer"
            >
              <span>{t('nextQuestionsBtn', { count: Math.min(ROUND_SIZE, matchingPool.length) })}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : currentQuestion ? (
        <article className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {language !== 'en' && (isTranslating || translationError) && (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-lg border px-3.5 py-2 flex items-center justify-between gap-2 text-xs ${
                translationError
                  ? 'bg-red-50/70 border-red-200 text-[#B91C1C]'
                  : 'bg-blue-50/70 border-blue-200/80 text-[#1E3A8A]'
              }`}
            >
              <span className="inline-flex items-center gap-2 font-medium">
                {isTranslating && <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />}
                <span>{translationError ? t('translationErrorNotice') : t('translatingNotice')}</span>
              </span>
              {translationError && (
                <button
                  type="button"
                  onClick={retryTranslation}
                  className="px-2.5 py-1 text-xs font-semibold text-white bg-[#1E3A8A] rounded-md cursor-pointer"
                >
                  {t('retryTranslationBtn')}
                </button>
              )}
            </div>
          )}

          {/* Progress Bar & Citation */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 tabular-nums">
              <span>{t('questionOf', { current: qIndex + 1, total: roundQuestions.length })}</span>
              <span className="text-[#047857] font-medium">
                {t('scoreLabel', { score: roundScore })}
              </span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1E3A8A] rounded-full transition-all duration-300"
                style={{ width: `${((qIndex + (selectedOption ? 1 : 0)) / roundQuestions.length) * 100}%` }}
              />
            </div>
            <p className="font-mono text-xs text-[#1E3A8A] pt-1 tabular-nums">
              {currentQuestion.exam} · {currentQuestion.year} · {currentQuestion.questionNo} · {tr(currentQuestion.rawTopic)}
            </p>
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-semibold text-slate-900 leading-snug">
            {tr(currentQuestion.prompt)}
          </h2>

          {/* Options */}
          <div className="space-y-3" role="radiogroup" aria-label={t('answerChoicesAria')}>
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrectOption = opt === currentQuestion.correctAnswer;
              const revealed = selectedOption !== null;

              let btnStyle = 'bg-white border-slate-200 text-slate-900 hover:border-[#1E3A8A] hover:bg-slate-50';
              if (revealed) {
                if (isCorrectOption) {
                  btnStyle = 'bg-emerald-50 border-[#047857] text-slate-900';
                } else if (isSelected && !isCorrectOption) {
                  btnStyle = 'bg-red-50 border-[#B91C1C] text-slate-900';
                } else {
                  btnStyle = 'bg-slate-50/70 border-slate-200 text-slate-500';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={revealed}
                  onClick={() => handleSelectOption(opt)}
                  className={`w-full min-h-[52px] px-4 py-3 text-left text-sm sm:text-[15px] font-medium border rounded-xl transition-colors flex items-center justify-between gap-3 ${btnStyle} ${
                    revealed ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-slate-500 w-5 shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{tr(opt)}</span>
                  </span>

                  {revealed && isCorrectOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{t('correctLabel')}</span>
                    </span>
                  )}
                  {revealed && isSelected && !isCorrectOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span>{t('incorrectLabel')}</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Historical Explanation */}
          {selectedOption !== null && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
              <p className="text-xs font-semibold text-slate-700">
                {selectedOption === currentQuestion.correctAnswer
                  ? t('correctAnswerVerified')
                  : t('verifiedExamKeyPrefix', { answer: tr(currentQuestion.correctAnswer) })}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">{tr(currentQuestion.explanation)}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenChapter(currentQuestion.moduleId)}
                  className="text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  {t('studyFullChapterNotes')}
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[42px] px-5 py-2 text-sm font-medium text-white bg-[#1E3A8A] hover:bg-[#172E6E] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>
                    {qIndex + 1 < roundQuestions.length
                      ? t('nextQuestionBtn')
                      : t('viewScoreSummaryBtn')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </article>
      ) : null}
    </div>
  );
}
