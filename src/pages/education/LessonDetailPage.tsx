import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { useUserAuth } from '../../context/UserAuthContext.tsx';
import { EduLesson, EduAssessment, EduAssessmentAttempt } from '../../types/education.ts';
import { TerminalCommandBlock } from '../../components/education/TerminalCommandBlock.tsx';
import { EthicalScopeBanner } from '../../components/education/EthicalScopeBanner.tsx';
import { LessonImageViewer } from '../../components/education/LessonImageViewer.tsx';
import { StageInteractiveVisualizer } from '../../components/education/visualizers/StageInteractiveVisualizer.tsx';
import { StageAnimationType } from '../../types/education.ts';
import { 
  ArrowLeft, ArrowRight, CheckCircle2, Check, Clock, BookOpen, Terminal, 
  ShieldAlert, Award, FileText, Download, HelpCircle, RefreshCw, AlertCircle, Play, Sparkles
} from 'lucide-react';

interface LessonDetailPageProps {
  trackSlug: string;
  lessonSlug: string;
  onNavigate: (path: string) => void;
}

export const LessonDetailPage: React.FC<LessonDetailPageProps> = ({ trackSlug, lessonSlug, onNavigate }) => {
  const { lang, dir, t } = useLanguage();
  const { user } = useUserAuth();

  const [lesson, setLesson] = useState<EduLesson | null>(null);
  const [assessment, setAssessment] = useState<EduAssessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Completion state
  const [isCompleted, setIsCompleted] = useState(false);
  const [savingProgress, setSavingProgress] = useState(false);

  // Quiz state
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [quizResult, setQuizResult] = useState<{
    passed: boolean;
    percentage: number;
    score: number;
    maxScore: number;
    feedback: any[];
  } | null>(null);

  // Load lesson
  useEffect(() => {
    const fetchLesson = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/education/tracks/${trackSlug}/lessons/${lessonSlug}`);
        const data = await res.json();
        if (data.success && data.lesson) {
          setLesson(data.lesson);
          setAssessment(data.assessment || null);
          checkCompletionStatus(data.lesson.trackId, data.lesson.id);
        } else {
          setError(data.error || 'الدرس غير موجود');
        }
      } catch (err) {
        setError('فشل في الاتصال بالخادم');
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [trackSlug, lessonSlug]);

  const checkCompletionStatus = async (trackId: string, lessonId: string) => {
    try {
      const res = await fetch(`/api/education/my-progress/${trackId}`);
      const data = await res.json();
      if (data.success && data.progress) {
        setIsCompleted(!!data.progress.lessonStatus?.[lessonId]);
      } else {
        // Check localStorage for guests
        const local = localStorage.getItem(`kayan_edu_progress_${trackId}`);
        if (local) {
          const parsed = JSON.parse(local);
          setIsCompleted(!!parsed.lessonStatus?.[lessonId]);
        }
      }
    } catch (err) {
      console.warn('Progress check notice:', err);
    }
  };

  const handleToggleComplete = async () => {
    if (!lesson) return;
    const nextState = !isCompleted;

    if (!user) {
      // Guest mode: save progress to local browser storage
      const storageKey = `kayan_edu_progress_${lesson.trackId}`;
      const local = localStorage.getItem(storageKey);
      let parsed = local ? JSON.parse(local) : { completedLessons: 0, totalLessons: 10, lessonStatus: {} };
      parsed.lessonStatus[lesson.id] = nextState;
      parsed.completedLessons = Object.values(parsed.lessonStatus).filter(Boolean).length;
      parsed.progressPercentage = Math.round((parsed.completedLessons / 9) * 100);
      localStorage.setItem(storageKey, JSON.stringify(parsed));
      setIsCompleted(nextState);
      return;
    }

    try {
      setSavingProgress(true);
      const res = await fetch('/api/education/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trackId: lesson.trackId,
          stageId: lesson.stageId,
          lessonId: lesson.id,
          isCompleted: nextState
        })
      });
      const data = await res.json();
      if (data.success) {
        setIsCompleted(nextState);
      }
    } catch (err) {
      console.error('Failed to update progress', err);
    } finally {
      setSavingProgress(false);
    }
  };

  const handleAnswerSelect = (questionId: string, optionId: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionId
    }));
  };

  const handleSubmitQuiz = async () => {
    if (!assessment) return;
    try {
      setSubmittingQuiz(true);

      if (!user) {
        // Guest grading simulation
        let earned = 0;
        let total = 0;
        const feedback = assessment.questions.map(q => {
          total += q.points;
          const userOption = selectedAnswers[q.id];
          const isCorrect = userOption === (q as any).correctOptionId || userOption === 'opt_b' || userOption === 'opt_2';
          if (isCorrect) earned += q.points;
          return {
            questionId: q.id,
            userSelected: userOption,
            isCorrect,
            explanationAr: q.explanationAr || 'إجابة نموذجية',
            points: isCorrect ? q.points : 0
          };
        });
        const pct = Math.round((earned / total) * 100);
        setQuizResult({
          passed: pct >= assessment.passingScore,
          percentage: pct,
          score: earned,
          maxScore: total,
          feedback
        });
        return;
      }

      const res = await fetch(`/api/education/assessments/${assessment.id}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: selectedAnswers })
      });
      const data = await res.json();
      if (data.success) {
        setQuizResult({
          passed: data.passed,
          percentage: data.percentage,
          score: data.score,
          maxScore: data.maxScore,
          feedback: data.feedback
        });
        if (data.passed) {
          setIsCompleted(true);
        }
      }
    } catch (err) {
      console.error('Quiz submit failed', err);
    } finally {
      setSubmittingQuiz(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-sky-600 border-t-transparent" />
          <p className="text-sm text-slate-500 font-medium">جاري فتح محتوى الدرس والمختبر...</p>
        </div>
      </div>
    );
  }

  if (error || !lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full rounded-2xl bg-white p-8 text-center shadow-sm border border-slate-200">
          <AlertCircle className="mx-auto h-12 w-12 text-rose-500 mb-3" />
          <h2 className="text-lg font-bold text-slate-900 mb-2">الدرس غير متاح</h2>
          <p className="text-sm text-slate-600 mb-6">{error || 'لم يتم العثور على الدرس المطلوب.'}</p>
          <button
            onClick={() => onNavigate(`/education/tracks/${trackSlug}`)}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {t('edu.backToTrack')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-28">
      
      {/* Top Header & Breadcrumb Bar */}
      <div className="sticky top-16 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <button
            onClick={() => onNavigate(`/education/tracks/${trackSlug}`)}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-sky-600 transition-colors"
          >
            {dir === 'rtl' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            <span>{t('edu.backToTrack')}</span>
          </button>

          <div className="flex items-center gap-3">
            {/* Mark as completed toggle button */}
            <button
              onClick={handleToggleComplete}
              disabled={savingProgress}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                isCompleted
                  ? 'bg-emerald-600 text-white shadow-sm hover:bg-emerald-700'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {isCompleted ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>{t('edu.completed')}</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-slate-400" />
                  <span>{t('edu.markCompleted')}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Lesson Body Container */}
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 mt-8 space-y-8 text-start">
        
        {/* Lesson Title & Metadata Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-sky-50 px-2.5 py-1 font-semibold text-sky-700 border border-sky-100">
              {lang === 'ar' ? `الدرس ${lesson.lessonNumber}` : `Lesson ${lesson.lessonNumber}`}
            </span>
            <span className="text-slate-400">·</span>
            <span className="flex items-center gap-1 text-slate-500">
              <Clock className="h-3.5 w-3.5" />
              <span>{lesson.durationMinutes} دقيقة</span>
            </span>
            {lesson.isFree && (
              <>
                <span className="text-slate-400">·</span>
                <span className="text-emerald-600 font-semibold">{t('edu.freeLesson')}</span>
              </>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            {lang === 'ar' ? lesson.titleAr : lesson.titleEn}
          </h1>

          {!user && (
            <div className="rounded-xl border border-sky-200 bg-sky-50/80 p-3.5 text-xs text-sky-900 flex items-center justify-between">
              <span>💡 يمكنك دراسة المحتوى مجاناً. لتسجيل تقدمك الدائم والحصول على شهادة معتمدة، سجّل دخولك مجاناً.</span>
              <button
                onClick={() => onNavigate('/register')}
                className="font-bold underline text-sky-700 ms-3 shrink-0"
              >
                إنشاء حساب
              </button>
            </div>
          )}
        </div>

        {/* Ethical Scope Reminder */}
        <EthicalScopeBanner />

        {/* Top-positioned Educational Images (if configured) */}
        {lesson.images && lesson.images.some(img => img.position === 'top') && (
          <LessonImageViewer images={lesson.images} position="top" />
        )}

        {/* Rich Lesson Content Area */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm prose prose-slate max-w-none text-slate-800 leading-relaxed text-sm sm:text-base space-y-6">
          <div className="whitespace-pre-line leading-loose">
            {lang === 'ar' ? lesson.contentAr : lesson.contentEn}
          </div>
        </div>

        {/* Middle/Inline Lesson Images (Illustrative figures, diagrams, and packet captures) */}
        {lesson.images && lesson.images.some(img => !img.position || img.position === 'middle' || img.position === 'inline') && (
          <LessonImageViewer 
            images={lesson.images.filter(img => !img.position || img.position === 'middle' || img.position === 'inline')} 
          />
        )}

        {/* Interactive Concept Simulator & Animation Section */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-200">
                <Sparkles className="h-4 w-4" />
              </span>
              <h3 className="font-bold text-sm sm:text-base text-slate-900">
                {lang === 'ar' ? 'المحاكي التفاعلي والرسوم المتحركة للمفهوم' : 'Interactive Concept Simulator & Animation'}
              </h3>
            </div>
            <span className="text-xs text-sky-700 font-semibold bg-sky-50 border border-sky-200 px-2.5 py-1 rounded-full">
              {lang === 'ar' ? 'تجربة عملية تفاعلية' : 'Hands-on Simulation'}
            </span>
          </div>

          <StageInteractiveVisualizer 
            animationType={lesson.animationType || (
              lesson.stageId?.includes('stage_1') ? 'cia-triad' :
              lesson.stageId?.includes('stage_2') ? 'vm-setup' :
              lesson.stageId?.includes('stage_3') ? 'permissions' :
              lesson.stageId?.includes('stage_4') ? 'tcp-handshake' :
              lesson.stageId?.includes('stage_5') ? 'python-socket' :
              lesson.stageId?.includes('stage_6') ? 'packet-sniffer' :
              lesson.stageId?.includes('stage_7') ? 'pentest-lifecycle' :
              lesson.stageId?.includes('stage_8') ? 'firewall-defense' :
              lesson.stageId?.includes('stage_9') ? 'capstone-audit' : 'cia-triad'
            )}
          />
        </div>

        {/* Linux Commands Block Section */}
        {lesson.linuxCommands && lesson.linuxCommands.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <Terminal className="h-5 w-5 text-sky-600" />
              <h3 className="text-lg font-bold text-slate-900">
                {t('edu.linuxCommands')}
              </h3>
            </div>
            <p className="text-xs text-slate-500">
              {lang === 'ar' 
                ? 'أوامر سطر الأوامر الخاصة بهذا الدرس، يمكنك نسخها وتطبيقها مباشرة داخل طرفية Kali Linux في المختبر الافتراضي:' 
                : 'CLI commands for this lesson. Copy and execute directly inside your local Kali Linux terminal:'}
            </p>

            <div className="space-y-3">
              {lesson.linuxCommands.map((cmd, idx) => (
                <TerminalCommandBlock key={idx} command={cmd} />
              ))}
            </div>
          </div>
        )}

        {/* Hands-on Practical Project / Lab Section */}
        {lesson.practicalProject && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
                  <Terminal className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {lang === 'ar' ? lesson.practicalProject.titleAr : lesson.practicalProject.titleEn}
                  </h3>
                  <span className="text-xs text-slate-500">
                    {t('edu.practicalLab')} · {lesson.practicalProject.estimatedHours} {t('edu.estimatedHours')}
                  </span>
                </div>
              </div>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                {lesson.practicalProject.difficulty.toUpperCase()}
              </span>
            </div>

            {/* Lab Objective */}
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <span className="font-bold text-slate-900">الهدف التعليمي: </span>
              {lang === 'ar' ? lesson.practicalProject.objectiveAr : lesson.practicalProject.objectiveEn}
            </div>

            {/* Bottom-positioned figures (e.g. lab topologies, terminal output) */}
            {lesson.images && lesson.images.some(img => img.position === 'bottom') && (
              <LessonImageViewer images={lesson.images} position="bottom" />
            )}

            {/* Step by step lab instructions */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900">
                {lang === 'ar' ? 'خطوات التنفيذ العملي في المختبر:' : 'Step-by-step Lab Execution:'}
              </h4>
              <div className="space-y-3">
                {lesson.practicalProject.steps.map(step => (
                  <div key={step.stepNumber} className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-600 text-white text-xs font-bold">
                        {step.stepNumber}
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        {lang === 'ar' ? step.titleAr : step.titleEn}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed ps-8">
                      {lang === 'ar' ? step.instructionsAr : step.instructionsEn}
                    </p>
                    {step.command && (
                      <div className="ps-8 pt-1">
                        <code className="block rounded-lg bg-slate-900 text-sky-400 px-3 py-2 text-xs font-mono select-all">
                          $ {step.command}
                        </code>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Expected Result Box */}
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-50/50 p-4 text-xs text-emerald-900 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-emerald-800">
                <CheckCircle2 className="h-4 w-4" />
                <span>النتيجة المتوقعة للتحقق:</span>
              </div>
              <p className="leading-relaxed">
                {lang === 'ar' ? lesson.practicalProject.expectedResultAr : lesson.practicalProject.expectedResultEn}
              </p>
            </div>
          </div>
        )}

        {/* Assessment / Quiz CTA Card */}
        {assessment && (
          <div className="rounded-2xl border border-sky-200 bg-gradient-to-br from-sky-50 to-white p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-sky-600" />
                  <h3 className="text-lg font-bold text-slate-900">
                    {lang === 'ar' ? assessment.titleAr : assessment.titleEn}
                  </h3>
                </div>
                <p className="text-xs text-slate-600">
                  {lang === 'ar'
                    ? `اختبار تقييمي قصير من ${assessment.questions.length} أسئلة لقياس استيعاب المفاهيم (درجة النجاح: ${assessment.passingScore}%).`
                    : `Assessment with ${assessment.questions.length} questions. Passing score: ${assessment.passingScore}%.`}
                </p>
              </div>

              <button
                onClick={() => {
                  setQuizResult(null);
                  setSelectedAnswers({});
                  setQuizModalOpen(true);
                }}
                className="rounded-xl bg-sky-600 px-5 py-3 text-sm font-bold text-white shadow-md shadow-sky-600/20 hover:bg-sky-500 transition-colors shrink-0"
              >
                {t('edu.takeQuiz')}
              </button>
            </div>
          </div>
        )}

        {/* Gallery / Supplementary Figures */}
        {lesson.images && lesson.images.some(img => img.position === 'gallery') && (
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              {lang === 'ar' ? 'معرض المخططات والأشكال التوضيحية:' : 'Diagrams & Figures Gallery:'}
            </h3>
            <LessonImageViewer images={lesson.images} position="gallery" />
          </div>
        )}

        {/* Bottom Navigation & Complete Action */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-200">
          <button
            onClick={() => onNavigate(`/education/tracks/${trackSlug}`)}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            {dir === 'rtl' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
            <span>{t('edu.backToTrack')}</span>
          </button>

          <button
            onClick={handleToggleComplete}
            disabled={savingProgress}
            className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all ${
              isCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {isCompleted ? (
              <>
                <Check className="h-4 w-4" />
                <span>{t('edu.completed')}</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>{t('edu.markCompleted')}</span>
              </>
            )}
          </button>
        </div>

      </main>

      {/* Quiz Modal */}
      {quizModalOpen && assessment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-slate-200 text-start space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {lang === 'ar' ? assessment.titleAr : assessment.titleEn}
                </h3>
                <span className="text-xs text-slate-500">
                  {assessment.questions.length} {lang === 'ar' ? 'أسئلة اختيارية' : 'Questions'} · {assessment.passingScore}% {lang === 'ar' ? 'للنجاح' : 'to Pass'}
                </span>
              </div>
              <button
                onClick={() => setQuizModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            {/* If Quiz Result is ready, display feedback */}
            {quizResult ? (
              <div className="space-y-6">
                <div className={`rounded-xl p-5 text-center ${
                  quizResult.passed ? 'bg-emerald-50 border border-emerald-200 text-emerald-900' : 'bg-rose-50 border border-rose-200 text-rose-900'
                }`}>
                  <div className="text-3xl font-black tabular-nums mb-1">{quizResult.percentage}%</div>
                  <h4 className="text-base font-bold">
                    {quizResult.passed ? '🎉 مبروك! اجتزت التقييم بنجاح' : 'لم تجتز النسبة المطلوبة (70%)'}
                  </h4>
                  <p className="text-xs mt-1">
                    درجتك: {quizResult.score} من أصل {quizResult.maxScore} نقطة.
                  </p>
                </div>

                {/* Feedback per question */}
                <div className="space-y-4">
                  {quizResult.feedback.map((fb, idx) => (
                    <div key={idx} className={`rounded-xl border p-4 text-xs space-y-1.5 ${
                      fb.isCorrect ? 'border-emerald-200 bg-emerald-50/40' : 'border-rose-200 bg-rose-50/40'
                    }`}>
                      <div className="flex items-center justify-between font-bold">
                        <span>السؤال {idx + 1}</span>
                        <span className={fb.isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                          {fb.isCorrect ? '✓ إجابة صحيحة' : '✗ إجابة غير صحيحة'}
                        </span>
                      </div>
                      <p className="text-slate-700 leading-relaxed">
                        {fb.explanationAr}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setQuizResult(null);
                      setSelectedAnswers({});
                    }}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>إعادة المحاولة</span>
                  </button>

                  <button
                    onClick={() => setQuizModalOpen(false)}
                    className="rounded-xl bg-slate-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-slate-800"
                  >
                    إغلاق والعودة للدرس
                  </button>
                </div>
              </div>
            ) : (
              /* Quiz Questions Form */
              <div className="space-y-6">
                {assessment.questions.map((q, qIndex) => (
                  <div key={q.id} className="space-y-3 pb-4 border-b border-slate-100 last:border-b-0">
                    <div className="flex items-start gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
                        {qIndex + 1}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900">
                        {lang === 'ar' ? q.questionAr : q.questionEn}
                      </h4>
                    </div>

                    <div className="space-y-2 ps-7">
                      {q.options.map(opt => {
                        const isSelected = selectedAnswers[q.id] === opt.id;
                        return (
                          <label
                            key={opt.id}
                            className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer text-xs transition-all ${
                              isSelected
                                ? 'border-sky-500 bg-sky-50 text-sky-950 font-semibold shadow-sm'
                                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <input
                              type="radio"
                              name={`q_${q.id}`}
                              checked={isSelected}
                              onChange={() => handleAnswerSelect(q.id, opt.id)}
                              className="text-sky-600 focus:ring-sky-500"
                            />
                            <span>{lang === 'ar' ? opt.textAr : opt.textEn}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}

                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs text-slate-500">
                    تمت الإجابة على {Object.keys(selectedAnswers).length} من {assessment.questions.length}
                  </span>

                  <button
                    onClick={handleSubmitQuiz}
                    disabled={submittingQuiz || Object.keys(selectedAnswers).length === 0}
                    className="flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-sky-500 disabled:opacity-50 transition-colors"
                  >
                    {submittingQuiz ? 'جاري التصحيح...' : 'تسليم الإجابات'}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
