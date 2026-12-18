import { mapRawTopicToModule, SYLLABUS_MODULES } from '../data/syllabusModules';
import { normalizeFigureName, synthesizeFigureBio } from '../data/figureKnowledge';
import { resolveQuestionStudyNote } from '../data/questionNotes';
import type {
  CardSourceMode,
  ExamQuestionCard,
  ExamTrack,
  FigureRecord,
  QueueFilter,
  QuestionFigureEntry,
  QuizQuestion,
  RawExamRow,
  RevisionPass,
  StudyProgress,
  SyllabusModuleId,
} from '../types/study';

const FIRST_PASS_ROLES = new Set([
  'Direct',
  'Answer',
  'Correct match',
  'Correct statement',
  'Matching item',
  'Reported answer',
  'Tentative answer',
  'Related study name',
]);

const TRAP_ROLES = new Set([
  'Distractor',
  'False pairing',
  'False statement',
]);

export interface ParsedCorpus {
  rows: RawExamRow[];
  pastQuestionCards: ExamQuestionCard[];
  conceptCards: ExamQuestionCard[];
  allCards: ExamQuestionCard[];
  figures: FigureRecord[];
  quizQuestions: QuizQuestion[];
  rawTopics: string[];
  yearRange: [number, number];
  moduleStats: Record<
    SyllabusModuleId,
    {
      rowCount: number;
      questionCount: number;
      conceptCount: number;
      tnpscCount: number;
      upscCount: number;
      firstPassCount: number;
      topFigures: string[];
      rawTopics: string[];
    }
  >;
}

export function isFirstPassRole(role: string): boolean {
  return FIRST_PASS_ROLES.has(role.trim());
}

export function isTrapRole(role: string): boolean {
  return TRAP_ROLES.has(role.trim());
}

export function getExamTrack(exam: string): 'tnpsc' | 'upsc' {
  return exam.toLowerCase().includes('upsc') ? 'upsc' : 'tnpsc';
}

export function parseExamCorpus(rawTsv: string): ParsedCorpus {
  const lines = rawTsv.split(/\r?\n/);

  // Locate header row dynamically so preamble lines never break parsing
  let headerIdx = -1;
  for (let i = 0; i < Math.min(20, lines.length); i++) {
    if (lines[i].includes('\tName\tTopic\tExam and paper')) {
      headerIdx = i;
      break;
    }
  }
  const startIdx = headerIdx >= 0 ? headerIdx + 1 : 0;

  const rows: RawExamRow[] = [];
  for (let i = startIdx; i < lines.length; i++) {
    const line = lines[i];
    if (!line || !line.trim()) continue;
    const cols = line.split('\t');
    const name = (cols[1] ?? '').trim();
    const topic = (cols[2] ?? '').trim();
    const exam = (cols[3] ?? '').trim();
    const yearStr = (cols[4] ?? '').trim();
    const examDate = (cols[5] ?? '').trim();
    const questionNo = (cols[6] ?? '').trim();
    const role = (cols[7] ?? '').trim();
    const whatToStudy = (cols[8] ?? '').trim();

    if (!name || name === 'Name' || !topic || !exam) continue;

    const year = parseInt(yearStr, 10) || 0;
    const moduleId = mapRawTopicToModule(topic);
    const examTrack = getExamTrack(exam);

    rows.push({
      id: `row-${i}`,
      name,
      normalizedName: normalizeFigureName(name),
      topic,
      moduleId,
      exam,
      examTrack,
      year,
      examDate,
      questionNo,
      role,
      isFirstPass: isFirstPassRole(role),
      isTrap: isTrapRole(role),
      whatToStudy,
    });
  }

  // Group rows into unique past-exam question cards
  const questionGroups = new Map<
    string,
    {
      key: string;
      moduleId: SyllabusModuleId;
      rawTopic: string;
      exam: string;
      examTrack: 'tnpsc' | 'upsc';
      year: number;
      questionNo: string;
      whatToStudy: string;
      figures: QuestionFigureEntry[];
    }
  >();

  for (const row of rows) {
    const key = `${row.exam}|${row.year}|${row.questionNo}`;
    let group = questionGroups.get(key);
    if (!group) {
      group = {
        key,
        moduleId: row.moduleId,
        rawTopic: row.topic,
        exam: row.exam,
        examTrack: row.examTrack,
        year: row.year,
        questionNo: row.questionNo,
        whatToStudy: row.whatToStudy,
        figures: [],
      };
      questionGroups.set(key, group);
    }
    group.figures.push({
      name: row.name,
      normalizedName: row.normalizedName,
      role: row.role,
      isFirstPass: row.isFirstPass,
      isTrap: row.isTrap,
    });
  }

  const pastQuestionCards: ExamQuestionCard[] = [];
  const quizQuestions: QuizQuestion[] = [];

  for (const group of questionGroups.values()) {
    const primaryAnswers = group.figures
      .filter((f) => ['Answer', 'Reported answer', 'Tentative answer', 'Direct', 'Correct match', 'Correct statement', 'Matching item'].includes(f.role))
      .map((f) => f.name);
    const distractors = group.figures
      .filter((f) => f.role === 'Distractor')
      .map((f) => f.name);
    const falseItems = group.figures
      .filter((f) => ['False pairing', 'False statement'].includes(f.role))
      .map((f) => f.name);

    const isFirstPass = group.figures.some((f) => f.isFirstPass);
    const hasTraps = distractors.length > 0 || falseItems.length > 0;

    const resolved = resolveQuestionStudyNote({
      key: group.key,
      moduleId: group.moduleId,
      whatToStudy: group.whatToStudy,
      exam: group.exam,
      year: group.year,
      figures: group.figures,
      primaryAnswers,
      distractors,
      falseItems,
    });

    const cardId = `pq-${group.key}`;
    pastQuestionCards.push({
      id: cardId,
      cardKind: 'past-question',
      moduleId: group.moduleId,
      rawTopic: group.rawTopic,
      exam: group.exam,
      examTrack: group.examTrack,
      year: group.year,
      questionNo: group.questionNo,
      whatToStudy: group.whatToStudy,
      isFirstPass,
      hasTraps,
      figures: group.figures,
      primaryAnswers,
      distractors,
      falseItems,
      studyAnswer: resolved.studyAnswer,
      studyExplanation: resolved.studyExplanation,
      examTrapNote: resolved.examTrapNote,
    });

    // Build verified Practice Quiz MCQ when a single unambiguous answer + >= 2 choices exist
    const singleAnswerRows = group.figures.filter((f) =>
      ['Answer', 'Reported answer', 'Tentative answer'].includes(f.role)
    );
    const optionRows = group.figures.filter((f) => f.role === 'Option' || f.role === 'Distractor');

    let mcqCorrect: string | null = null;
    let mcqOptions: string[] = [];

    if (singleAnswerRows.length === 1 && distractors.length >= 2) {
      mcqCorrect = singleAnswerRows[0].name;
      mcqOptions = Array.from(new Set([mcqCorrect, ...distractors]));
    } else if (resolved.verifiedMcqAnswer && optionRows.length >= 3) {
      const matchInOptions = group.figures.find(
        (f) =>
          f.name.toLowerCase() === resolved.verifiedMcqAnswer!.toLowerCase() ||
          f.normalizedName.toLowerCase() === resolved.verifiedMcqAnswer!.toLowerCase()
      );
      if (matchInOptions) {
        mcqCorrect = matchInOptions.name;
        mcqOptions = Array.from(new Set([mcqCorrect, ...optionRows.map((o) => o.name)]));
      }
    }

    if (mcqCorrect && mcqOptions.length >= 3 && mcqOptions.length <= 5) {
      // Deterministic shuffle based on card key so order is consistent & testable
      const sortedOptions = [...mcqOptions].sort((a, b) => {
        const hashA = stableHash(`${group.key}:${a}`);
        const hashB = stableHash(`${group.key}:${b}`);
        return hashA - hashB;
      });
      quizQuestions.push({
        id: `quiz-${group.key}`,
        moduleId: group.moduleId,
        rawTopic: group.rawTopic,
        exam: group.exam,
        examTrack: group.examTrack,
        year: group.year,
        questionNo: group.questionNo,
        prompt: group.whatToStudy,
        options: sortedOptions,
        correctAnswer: mcqCorrect,
        explanation: resolved.studyExplanation,
      });
    }
  }

  // Sort past question cards by recency (newest first), then First Pass first
  pastQuestionCards.sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    if (a.isFirstPass !== b.isFirstPass) return a.isFirstPass ? -1 : 1;
    return a.exam.localeCompare(b.exam);
  });

  // Sort quiz questions newest first
  quizQuestions.sort((a, b) => b.year - a.year || a.exam.localeCompare(b.exam));

  // Build curated End-to-End Concept Cards from all 10 Syllabus Modules
  const conceptCards: ExamQuestionCard[] = [];
  for (const mod of SYLLABUS_MODULES) {
    for (const seed of mod.conceptCards) {
      conceptCards.push({
        id: seed.id,
        cardKind: 'concept',
        moduleId: mod.id,
        rawTopic: seed.subtopic,
        exam: `${mod.syllabusTag} Core Concept`,
        examTrack: mod.id.startsWith('tn-') || mod.id.startsWith('tamil-') ? 'tnpsc' : 'upsc',
        year: 2026,
        questionNo: `Module ${mod.number}`,
        whatToStudy: seed.prompt,
        isFirstPass: true,
        hasTraps: Boolean(seed.examTrapNote),
        figures: seed.keyFigures.map((name) => ({
          name,
          normalizedName: normalizeFigureName(name),
          role: 'Core Concept',
          isFirstPass: true,
          isTrap: false,
        })),
        primaryAnswers: seed.keyFigures,
        distractors: [],
        falseItems: [],
        studyAnswer: seed.answer,
        studyExplanation: seed.explanation,
        examTrapNote: seed.examTrapNote,
      });
    }
  }

  // Interleave concept cards first within mixed deck so learners immediately hit high-yield anchors, then past papers
  const allCards: ExamQuestionCard[] = [...conceptCards, ...pastQuestionCards];

  // Build normalized Historical Figures Directory
  const figureMap = new Map<string, RawExamRow[]>();
  for (const row of rows) {
    const list = figureMap.get(row.normalizedName) ?? [];
    list.push(row);
    figureMap.set(row.normalizedName, list);
  }

  const figures: FigureRecord[] = [];
  for (const [normalizedName, appearances] of figureMap.entries()) {
    const sortedApps = [...appearances].sort((a, b) => b.year - a.year);
    const variants = Array.from(new Set(appearances.map((a) => a.name)));
    const firstPassCount = appearances.filter((a) => a.isFirstPass).length;
    const distractorCount = appearances.filter((a) => a.isTrap).length;
    const tnpscCount = appearances.filter((a) => a.examTrack === 'tnpsc').length;
    const upscCount = appearances.filter((a) => a.examTrack === 'upsc').length;
    const moduleIds = Array.from(new Set(appearances.map((a) => a.moduleId)));
    const years = Array.from(new Set(appearances.map((a) => a.year).filter(Boolean))).sort((a, b) => b - a);

    figures.push({
      normalizedName,
      displayName: normalizedName,
      variants,
      totalAppearances: appearances.length,
      firstPassCount,
      distractorCount,
      tnpscCount,
      upscCount,
      moduleIds,
      years,
      appearances: sortedApps,
      bio: synthesizeFigureBio(normalizedName, sortedApps),
    });
  }

  figures.sort(
    (a, b) =>
      b.totalAppearances - a.totalAppearances ||
      b.firstPassCount - a.firstPassCount ||
      a.displayName.localeCompare(b.displayName)
  );

  // Compute live per-module stats
  const moduleStats = {} as ParsedCorpus['moduleStats'];
  for (const mod of SYLLABUS_MODULES) {
    const modRows = rows.filter((r) => r.moduleId === mod.id);
    const modQuestions = pastQuestionCards.filter((q) => q.moduleId === mod.id);
    const modConcepts = conceptCards.filter((c) => c.moduleId === mod.id);
    const figFreq = new Map<string, number>();
    for (const r of modRows) {
      figFreq.set(r.normalizedName, (figFreq.get(r.normalizedName) ?? 0) + 1);
    }
    const topFigures = [...figFreq.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name]) => name);

    moduleStats[mod.id] = {
      rowCount: modRows.length,
      questionCount: modQuestions.length,
      conceptCount: modConcepts.length,
      tnpscCount: modQuestions.filter((q) => q.examTrack === 'tnpsc').length,
      upscCount: modQuestions.filter((q) => q.examTrack === 'upsc').length,
      firstPassCount: modQuestions.filter((q) => q.isFirstPass).length,
      topFigures,
      rawTopics: Array.from(new Set(modRows.map((r) => r.topic))).sort(),
    };
  }

  const rawTopics = Array.from(new Set(rows.map((r) => r.topic))).sort();
  const validYears = rows.map((r) => r.year).filter((y) => y > 0);
  const yearRange: [number, number] = [
    validYears.length ? Math.min(...validYears) : 2011,
    validYears.length ? Math.max(...validYears) : 2026,
  ];

  return {
    rows,
    pastQuestionCards,
    conceptCards,
    allCards,
    figures,
    quizQuestions,
    rawTopics,
    yearRange,
    moduleStats,
  };
}

export function stableHash(input: string): number {
  let hash = 5381;
  for (let i = 0; i < input.length; i++) {
    hash = ((hash << 5) + hash + input.charCodeAt(i)) | 0;
  }
  return hash >>> 0;
}

export interface DeckFilterOptions {
  moduleId: SyllabusModuleId | 'all';
  rawTopic: string | 'all';
  examTrack: ExamTrack;
  revisionPass: RevisionPass;
  sourceMode: CardSourceMode;
  queueFilter: QueueFilter;
  searchQuery: string;
}

export function filterSwipeDeck(
  corpus: ParsedCorpus,
  options: DeckFilterOptions,
  progress: StudyProgress
): ExamQuestionCard[] {
  const masteredSet = new Set(progress.masteredIds);
  const reviewSet = new Set(progress.reviewIds);
  const bookmarkedSet = new Set(progress.bookmarkedIds);
  const query = options.searchQuery.trim().toLowerCase();

  let pool: ExamQuestionCard[];
  if (options.sourceMode === 'concepts') {
    pool = corpus.conceptCards;
  } else if (options.sourceMode === 'past-questions') {
    pool = corpus.pastQuestionCards;
  } else {
    pool = corpus.allCards;
  }

  return pool.filter((card) => {
    if (options.moduleId !== 'all' && card.moduleId !== options.moduleId) {
      return false;
    }
    if (options.rawTopic !== 'all' && card.rawTopic !== options.rawTopic) {
      return false;
    }
    if (options.examTrack !== 'all') {
      if (card.cardKind === 'past-question' && card.examTrack !== options.examTrack) {
        return false;
      }
      if (card.cardKind === 'concept' && options.examTrack === 'upsc' && (card.moduleId === 'tn-resistance' || card.moduleId === 'tamil-literature')) {
        return false;
      }
    }
    if (options.revisionPass === 'first-pass' && !card.isFirstPass) {
      return false;
    }
    if (options.revisionPass === 'traps' && !card.hasTraps) {
      return false;
    }
    if (options.queueFilter === 'unmastered' && masteredSet.has(card.id)) {
      return false;
    }
    if (options.queueFilter === 'review' && !reviewSet.has(card.id)) {
      return false;
    }
    if (options.queueFilter === 'bookmarked' && !bookmarkedSet.has(card.id)) {
      return false;
    }
    if (query) {
      const hay = `${card.whatToStudy} ${card.studyAnswer} ${card.studyExplanation} ${card.rawTopic} ${card.exam} ${card.year} ${card.figures.map((f) => f.name).join(' ')}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

export function calculateModuleMastery(
  corpus: ParsedCorpus,
  moduleId: SyllabusModuleId,
  progress: StudyProgress
): { mastered: number; total: number; percent: number } {
  const masteredSet = new Set(progress.masteredIds);
  const modCards = corpus.allCards.filter((c) => c.moduleId === moduleId);
  const total = modCards.length;
  const mastered = modCards.filter((c) => masteredSet.has(c.id)).length;
  const percent = total > 0 ? Math.round((mastered / total) * 100) : 0;
  return { mastered, total, percent };
}
