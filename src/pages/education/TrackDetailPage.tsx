import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { useUserAuth } from '../../context/UserAuthContext.tsx';
import { EduTrack, EduStage, EduLesson } from '../../types/education.ts';
import { EthicalScopeBanner } from '../../components/education/EthicalScopeBanner.tsx';
import { StageVisualizerModal } from '../../components/education/visualizers/StageVisualizerModal.tsx';
import { 
  Terminal, Shield, BookOpen, Clock, Award, ArrowLeft, ArrowRight,
  CheckCircle2, Play, ChevronDown, ChevronUp, Lock, FileText, Check, AlertCircle, Share2, Sparkles, Image as ImageIcon
} from 'lucide-react';

interface TrackDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const TrackDetailPage: React.FC<TrackDetailPageProps> = ({ slug, onNavigate }) => {
  const { lang, dir, t } = useLanguage();
  const { user } = useUserAuth();

  const [track, setTrack] = useState<EduTrack | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userProgress, setUserProgress] = useState<any>(null);
  const [enrolling, setEnrolling] = useState(false);
  const [visualizerStage, setVisualizerStage] = useState<EduStage | null>(null);
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>({
    stage_1_fundamentals: true,
    stage_2_kali_setup: true
  });

  const fetchTrack = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/education/tracks/${slug}`);
      const data = await res.json();
      if (data.success && data.track) {
        setTrack(data.track);
        fetchProgress(data.track.id);
      } else {
        setError(data.error || 'المسار غير موجود');
      }
    } catch (err: any) {
      setError('فشل في الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  };

  const fetchProgress = async (trackId: string) => {
    try {
      const res = await fetch(`/api/education/my-progress/${trackId}`);
      const data = await res.json();
      if (data.success && data.progress) {
        setUserProgress(data.progress);
      } else {
        // Fallback to guest progress
        const local = localStorage.getItem(`kayan_edu_progress_${trackId}`);
        if (local) {
          try {
            setUserProgress(JSON.parse(local));
          } catch {}
        }
      }
    } catch (err) {
      console.warn('Progress load notice:', err);
    }
  };

  useEffect(() => {
    fetchTrack();
  }, [slug]);

  const toggleStage = (stageId: string) => {
    setExpandedStages(prev => ({
      ...prev,
      [stageId]: !prev[stageId]
    }));
  };

  const handleEnroll = async () => {
    if (!track) return;
    if (!user) {
      // Direct guest to start first lesson and record local enrollment
      const firstStage = track.stages?.[0];
      const firstLesson = firstStage?.lessons?.[0];
      if (firstLesson) {
        onNavigate(`/education/tracks/${track.slug}/lessons/${firstLesson.slug}`);
      }
      return;
    }

    try {
      setEnrolling(true);
      const res = await fetch('/api/education/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trackId: track.id })
      });
      const data = await res.json();
      if (data.success) {
        fetchProgress(track.id);
      }
    } catch (err) {
      console.error('Enrollment failed', err);
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-sky-600 border-t-transparent" />
          <p className="text-sm text-slate-500 font-medium">جاري تحميل تفاصيل المسار التعليمي...</p>
        </div>
      </div>
    );
  }

  if (error || !track) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full rounded-2xl bg-white p-8 text-center shadow-sm border border-slate-200">
          <AlertCircle className="mx-auto h-12 w-12 text-rose-500 mb-3" />
          <h2 className="text-lg font-bold text-slate-900 mb-2">المسار غير متاح</h2>
          <p className="text-sm text-slate-600 mb-6">{error || 'لم يتم العثور على المسار المطلوب.'}</p>
          <button
            onClick={() => onNavigate('/education')}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {t('edu.backToTrack')}
          </button>
        </div>
      </div>
    );
  }

  const stages = track.stages || [];
  const completedLessons = userProgress?.completedLessons || 0;
  const totalLessons = track.totalLessons || 0;
  const progressPct = userProgress?.progressPercentage || 0;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24">
      
      {/* Top Breadcrumb & Navigation */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <button onClick={() => onNavigate('/education')} className="hover:text-sky-600 transition-colors">
              {t('nav.education')}
            </button>
            <span>/</span>
            <span className="font-semibold text-slate-800 truncate max-w-xs sm:max-w-md">
              {lang === 'ar' ? track.titleAr : track.titleEn}
            </span>
          </div>

          <button
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
              alert(lang === 'ar' ? 'تم نسخ رابط المسار' : 'Track link copied');
            }}
            className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{lang === 'ar' ? 'مشاركة' : 'Share'}</span>
          </button>
        </div>
      </div>

      {/* Track Header / Hero Card */}
      <div className="bg-slate-900 text-white border-b border-slate-800 py-10 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            <div className="lg:col-span-8 space-y-4 text-start">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-sky-500/20 text-sky-400 border border-sky-500/30 px-2.5 py-0.5 font-semibold">
                  {lang === 'ar' ? 'مسار متكامل' : 'Full Curriculum'}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-300">
                  {stages.length} {t('edu.stagesCount')}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-300">
                  {totalLessons} {t('edu.lessonsCount')}
                </span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-300">
                  {track.estimatedHours} {t('edu.estimatedHours')}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                {lang === 'ar' ? track.titleAr : track.titleEn}
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-3xl">
                {lang === 'ar' ? track.fullDescAr : track.fullDescEn}
              </p>

              {/* Progress bar inside header */}
              {userProgress && (
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 max-w-xl">
                  <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
                    <span className="text-slate-300">{t('edu.yourProgress')}</span>
                    <span className="text-sky-400 font-bold tabular-nums">{progressPct}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="mt-2 text-xs text-slate-400 flex items-center justify-between">
                    <span>{completedLessons} / {totalLessons} {lang === 'ar' ? 'دروس مكتملة' : 'lessons completed'}</span>
                    {userProgress.certificate && (
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <Award className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'تم منح الشهادة' : 'Certified'}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Action Box */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6 space-y-5 text-start shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    {lang === 'ar' ? 'حالة الانضمام' : 'Enrollment Status'}
                  </span>
                  <span className="rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                    {lang === 'ar' ? 'مجاني بالكامل' : '100% Free'}
                  </span>
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-sky-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition-all disabled:opacity-50"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    <span>
                      {completedLessons > 0 ? t('edu.continueLearning') : t('edu.startLearning')}
                    </span>
                    {dir === 'rtl' ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </button>

                  {userProgress?.certificate && (
                    <button
                      onClick={() => onNavigate(userProgress.certificate.verificationUrl)}
                      className="w-full flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-3 text-xs font-bold text-emerald-400 hover:bg-emerald-500/20 transition-all"
                    >
                      <Award className="h-4 w-4" />
                      <span>{t('edu.claimCertificate')}</span>
                    </button>
                  )}
                </div>

                <ul className="space-y-2 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{lang === 'ar' ? 'بيئة مختبر افتراضي معزولة 100%' : '100% Isolated Virtual Lab'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{lang === 'ar' ? 'أوامر Linux جاهزة للنسخ والتطبيق' : 'Copy-ready Linux Commands'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{lang === 'ar' ? 'اختبارات قصيرة وتقييم نهائي معتمد' : 'Quizzes & Verified Final Certificate'}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span>{lang === 'ar' ? 'حفظ التقدم ومزامنته مع الحساب' : 'Cloud Progress Sync & Tracking'}</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Curriculum Outline Body */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 space-y-8">
        
        <EthicalScopeBanner />

        <div>
          <h2 className="text-xl font-bold text-slate-900 text-start mb-6">
            {lang === 'ar' ? 'خطة المسار والمحتوى الدراسي' : 'Curriculum & Lesson Modules'}
          </h2>

          <div className="space-y-4">
            {stages.map((stage) => {
              const isExpanded = !!expandedStages[stage.id];
              const stageLessons = stage.lessons || [];
              const stageProgress = userProgress?.stageProgress?.[stage.id];
              const isDone = stageProgress && stageProgress.percentage === 100;

              return (
                <div
                  key={stage.id}
                  id={`stage-${stage.stageNumber}`}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition-all"
                >
                  {/* Stage Accordion Header */}
                  <button
                    onClick={() => toggleStage(stage.id)}
                    className="w-full flex items-center justify-between p-5 text-start hover:bg-slate-50/80 transition-colors focus:outline-none"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold text-sm ${
                        isDone ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-sky-50 text-sky-600 border border-sky-100'
                      }`}>
                        {isDone ? <Check className="h-5 w-5" /> : stage.stageNumber}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-slate-900">
                            {lang === 'ar' ? stage.titleAr : stage.titleEn}
                          </h3>
                          {isDone && (
                            <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-semibold">
                              {lang === 'ar' ? 'مكتمل' : 'Completed'}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 max-w-2xl">
                          {lang === 'ar' ? stage.descAr : stage.descEn}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 ms-4">
                      <div className="hidden sm:flex flex-col items-end text-xs text-slate-500">
                        <span>{stageLessons.length} {t('edu.lessonsCount')}</span>
                        {stageProgress && (
                          <span className="font-semibold text-slate-700 tabular-nums">
                            {stageProgress.completed}/{stageLessons.length}
                          </span>
                        )}
                      </div>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500">
                        {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </div>
                    </div>
                  </button>

                  {/* Stage Lessons List & Visual Banner */}
                  {isExpanded && (
                    <div className="border-t border-slate-100 bg-slate-50/50">
                      {/* Stage Educational Graphic & Interactive Simulator Launcher */}
                      {stage.imageUrl && (
                        <div className="p-4 sm:p-5 pb-2">
                          <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 shadow-sm">
                            <img
                              src={stage.imageUrl}
                              alt={stage.titleAr}
                              className="w-full h-36 sm:h-44 object-cover object-center"
                              loading="lazy"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent flex flex-col justify-end p-4 text-start">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div>
                                  <span className="inline-flex items-center gap-1.5 text-xs text-sky-400 font-mono font-semibold">
                                    <Sparkles className="h-3.5 w-3.5" />
                                    <span>{stage.interactiveConceptTitleAr || 'محاكي المفهوم التعليمي التفاعلي'}</span>
                                  </span>
                                  <p className="text-[11px] text-slate-300 line-clamp-1 mt-0.5">
                                    {stage.interactiveConceptDescAr || stage.descAr}
                                  </p>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => setVisualizerStage(stage)}
                                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105 shrink-0 self-start sm:self-auto"
                                >
                                  <Sparkles className="h-3.5 w-3.5" />
                                  <span>فتح المحاكي التفاعلي</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="divide-y divide-slate-100">
                        {stageLessons.map((lesson) => {
                          const isLessonCompleted = userProgress?.lessonStatus?.[lesson.id];

                          return (
                            <div
                              key={lesson.id}
                              onClick={() => onNavigate(`/education/tracks/${track.slug}/lessons/${lesson.slug}`)}
                              className="group flex items-center justify-between px-6 py-4 hover:bg-white transition-colors cursor-pointer text-start"
                            >
                              <div className="flex items-center gap-3.5">
                                <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                                  isLessonCompleted
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-slate-200 text-slate-600 group-hover:bg-sky-100 group-hover:text-sky-700'
                                }`}>
                                  {isLessonCompleted ? <Check className="h-4 w-4" /> : lesson.lessonNumber}
                                </div>

                                <div>
                                  <h4 className="text-sm font-semibold text-slate-900 group-hover:text-sky-600 transition-colors">
                                    {lang === 'ar' ? lesson.titleAr : lesson.titleEn}
                                  </h4>
                                  <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-slate-500">
                                    <span className="flex items-center gap-1">
                                      <Clock className="h-3 w-3 text-slate-400" />
                                      <span>{lesson.durationMinutes} دقيقة</span>
                                    </span>
                                    {lesson.images && lesson.images.length > 0 && (
                                      <span className="flex items-center gap-1 text-sky-600 font-medium">
                                        <ImageIcon className="h-3 w-3" />
                                        <span>{lesson.images.length} صور توضيحية</span>
                                      </span>
                                    )}
                                    {lesson.linuxCommands && lesson.linuxCommands.length > 0 && (
                                      <span className="flex items-center gap-1 text-slate-600">
                                        <Terminal className="h-3 w-3 text-sky-500" />
                                        <span>{lesson.linuxCommands.length} أوامر CLI</span>
                                      </span>
                                    )}
                                    {lesson.practicalProject && (
                                      <span className="flex items-center gap-1 text-amber-600">
                                        <Shield className="h-3 w-3" />
                                        <span>مشروع عملي</span>
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-3 ms-4">
                                <button className="flex items-center gap-1 text-xs font-semibold text-sky-600 group-hover:text-sky-700">
                                  <span>{isLessonCompleted ? 'مراجعة' : 'ابدأ'}</span>
                                  {dir === 'rtl' ? <ArrowLeft className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
                                </button>
                              </div>
                            </div>
                          );
                        })}

                        {stageLessons.length === 0 && (
                          <div className="py-6 text-center text-xs text-slate-400">
                            {lang === 'ar' ? 'الدروس قيد التجهيز لهذه المرحلة' : 'Lessons for this stage are being compiled.'}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Stage Interactive Visualizer Modal */}
      <StageVisualizerModal 
        isOpen={!!visualizerStage}
        stage={visualizerStage}
        onClose={() => setVisualizerStage(null)}
        onNavigateLesson={(lessonSlug) => {
          onNavigate(`/education/tracks/${track.slug}/lessons/${lessonSlug}`);
        }}
      />

    </div>
  );
};
