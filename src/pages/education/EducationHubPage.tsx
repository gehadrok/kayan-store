import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { useUserAuth } from '../../context/UserAuthContext.tsx';
import { EduTrack, EduStage, UserTrackProgressSummary } from '../../types/education.ts';
import { EthicalScopeBanner } from '../../components/education/EthicalScopeBanner.tsx';
import { StageVisualizerModal } from '../../components/education/visualizers/StageVisualizerModal.tsx';
import { 
  Terminal, Shield, BookOpen, Clock, Award, ArrowLeft, ArrowRight,
  Search, CheckCircle2, Play, Sparkles, Filter, Lock, Layers, Laptop, Code, Globe, Eye
} from 'lucide-react';

interface EducationHubPageProps {
  onNavigate: (path: string) => void;
}

export const EducationHubPage: React.FC<EducationHubPageProps> = ({ onNavigate }) => {
  const { lang, dir, t } = useLanguage();
  const { user } = useUserAuth();

  const [tracks, setTracks] = useState<EduTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStageFilter, setSelectedStageFilter] = useState<string>('all');
  const [userProgress, setUserProgress] = useState<UserTrackProgressSummary | null>(null);
  const [visualizerStage, setVisualizerStage] = useState<EduStage | null>(null);
  const [issuingCertificate, setIssuingCertificate] = useState(false);
  const [certificateMessage, setCertificateMessage] = useState<string | null>(null);

  // Fetch track data and user progress
  useEffect(() => {
    const fetchTracks = async () => {
      try {
        const res = await fetch('/api/education/tracks');
        const data = await res.json();
        if (data.success && Array.isArray(data.tracks)) {
          setTracks(data.tracks);
          if (data.tracks.length > 0) {
            fetchUserProgress(data.tracks[0].id);
          }
        }
      } catch (err) {
        console.error('Failed to load tracks', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTracks();
  }, []);

  const fetchUserProgress = async (trackId: string) => {
    try {
      const res = await fetch(`/api/education/my-progress/${trackId}`);
      const data = await res.json();
      if (data.success && data.progress) {
        setUserProgress(data.progress);
      } else {
        // Check localStorage fallback for guests
        const local = localStorage.getItem(`kayan_edu_progress_${trackId}`);
        if (local) {
          try {
            setUserProgress(JSON.parse(local));
          } catch {}
        }
      }
    } catch (err) {
      console.warn('Progress load fallback notice:', err);
    }
  };

  const handleIssueCertificate = async () => {
    if (!primaryTrack || !user) return;
    try {
      setIssuingCertificate(true);
      setCertificateMessage(null);
      const response = await fetch('/api/education/certificates/issue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trackId: primaryTrack.id })
      });
      const data = await response.json();
      if (!response.ok || !data.success || !data.certificate) {
        setCertificateMessage(data.error || (lang === 'ar' ? 'تعذر إصدار الشهادة' : 'Unable to issue the certificate'));
        return;
      }
      setUserProgress(previous => previous ? { ...previous, certificate: data.certificate } : previous);
      onNavigate(data.certificate.verificationUrl);
    } catch (err) {
      console.error('Failed to request education certificate:', err);
      setCertificateMessage(lang === 'ar' ? 'تعذر الاتصال بالخادم لإصدار الشهادة' : 'Could not contact the server to issue the certificate');
    } finally {
      setIssuingCertificate(false);
    }
  };

  const primaryTrack = tracks[0];
  const certificateEligible = Boolean(
    user && userProgress && userProgress.enrolled &&
    userProgress.progressPercentage >= 80 && userProgress.passedFinalExam
  );
  const certificateUrl = userProgress?.certificate?.verificationUrl;

  // Stage filtering
  const allStages: EduStage[] = primaryTrack?.stages || [];
  const filteredStages = allStages.filter(stage => {
    const matchesSearch = 
      stage.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stage.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stage.descAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stage.descEn.toLowerCase().includes(searchQuery.toLowerCase());

    if (selectedStageFilter === 'all') return matchesSearch;
    if (selectedStageFilter === 'foundations') return matchesSearch && stage.stageNumber <= 3;
    if (selectedStageFilter === 'networking') return matchesSearch && (stage.stageNumber === 4 || stage.stageNumber === 6);
    if (selectedStageFilter === 'offensive') return matchesSearch && stage.stageNumber === 7;
    if (selectedStageFilter === 'defense') return matchesSearch && (stage.stageNumber === 8 || stage.stageNumber === 9);
    return matchesSearch;
  });

  const getStageIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield': return <Shield className="h-5 w-5" />;
      case 'Laptop': return <Laptop className="h-5 w-5" />;
      case 'Globe': return <Globe className="h-5 w-5" />;
      case 'Code': return <Code className="h-5 w-5" />;
      case 'Search': return <Search className="h-5 w-5" />;
      case 'Lock': return <Lock className="h-5 w-5" />;
      case 'Award': return <Award className="h-5 w-5" />;
      default: return <Terminal className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-12 pb-16 lg:pt-16 lg:pb-24">
        {/* Background glow and subtle grid */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />
        <div className="absolute top-0 right-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Hero Left/Main Description */}
            <div className="lg:col-span-7 space-y-6 text-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1 text-xs font-semibold text-sky-400">
                <Sparkles className="h-3.5 w-3.5 text-sky-400" />
                <span>{lang === 'ar' ? 'أكاديمية كيان الرقمية · مسار معتمد' : 'Kayan Digital Academy · Verified Track'}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
                {primaryTrack ? (lang === 'ar' ? primaryTrack.titleAr : primaryTrack.titleEn) : t('edu.title')}
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {primaryTrack ? (lang === 'ar' ? primaryTrack.shortDescAr : primaryTrack.shortDescEn) : t('edu.subtitle')}
              </p>

              {/* Progress Summary Card if Enrolled / Started */}
              {userProgress && (
                <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4 max-w-xl backdrop-blur-sm">
                  <div className="flex items-center justify-between text-xs font-semibold mb-2">
                    <span className="text-slate-300">{t('edu.yourProgress')}</span>
                    <span className="text-sky-400 tabular-nums">{userProgress.progressPercentage}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-sky-500 to-teal-400 transition-all duration-500" 
                      style={{ width: `${userProgress.progressPercentage}%` }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs text-slate-400">
                    <span>
                      {userProgress.completedLessons} / {userProgress.totalLessons} {t('edu.lessonsCount')}
                    </span>
                    {userProgress.certificate && (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1">
                        <Award className="h-3.5 w-3.5" />
                        {lang === 'ar' ? 'الشهادة جاهزة' : 'Certificate Ready'}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {/* Hero Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    if (primaryTrack) {
                      onNavigate(`/education/tracks/${primaryTrack.slug}`);
                    }
                  }}
                  className="flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-sky-500/20 hover:bg-sky-400 transition-all focus:outline-none"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>
                    {(userProgress?.completedLessons ?? 0) > 0 ? t('edu.continueLearning') : t('edu.startLearning')}
                  </span>
                  {dir === 'rtl' ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                </button>

                {certificateUrl && (
                  <button
                    onClick={() => onNavigate(certificateUrl)}
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3.5 text-sm font-bold text-emerald-400 hover:bg-emerald-500/20 transition-all"
                  >
                    <Award className="h-4 w-4" />
                    <span>{t('edu.claimCertificate')}</span>
                  </button>
                )}
              </div>

              {/* Feature Highlights Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-800/80">
                <div className="space-y-0.5">
                  <div className="text-xl font-bold text-white tabular-nums">9</div>
                  <div className="text-xs text-slate-400">{t('edu.stagesCount')}</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xl font-bold text-white tabular-nums">48</div>
                  <div className="text-xs text-slate-400">{t('edu.estimatedHours')}</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xl font-bold text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>100%</span>
                  </div>
                  <div className="text-xs text-slate-400">{lang === 'ar' ? 'مختبرات عملية' : 'Hands-on Labs'}</div>
                </div>
                <div className="space-y-0.5">
                  <div className="text-xl font-bold text-sky-400 flex items-center gap-1">
                    <Award className="h-4 w-4" />
                    <span>{lang === 'ar' ? 'شهادة' : 'Cert'}</span>
                  </div>
                  <div className="text-xs text-slate-400">{lang === 'ar' ? 'موثقة برمز فريد' : 'Verified QR Code'}</div>
                </div>
              </div>

            </div>

            {/* Hero Right/Visual Stage Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
                <img
                  src="/src/assets/images/edu_kali_cyber_hero_1792006149313.jpg"
                  alt="Kali Linux Cybersecurity Academy"
                  className="w-full h-72 sm:h-80 object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    // Fallback to stylish gradient
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 text-start">
                  <div className="flex items-center gap-2 text-xs text-sky-400 font-mono mb-1">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>Kali Linux 2026.x · Ethical Penetration Testing</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {lang === 'ar' ? 'بيئة تدريبية تفاعلية تحاكي الواقع' : 'Authentic Interactive Lab Environment'}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                    {lang === 'ar' 
                      ? 'مختبرات افتراضية مجهزة بأحدث أدوات الفحص والدفاع دون الحاجة لاتصال بالإنترنت الخارجي.' 
                      : 'Equipped with testing tools, safe local VMs, and real-world defense exercises.'}
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 space-y-10">

        {/* Ethical Scope Warning Banner */}
        <EthicalScopeBanner />

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute start-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('edu.searchPlaceholder')}
              className="w-full rounded-xl border border-slate-300 bg-white ps-10 pe-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto p-1 bg-slate-200/60 rounded-xl">
            {[
              { id: 'all', label: t('edu.filterAll') },
              { id: 'foundations', label: lang === 'ar' ? 'الأساسيات والطرفية' : 'Foundations & CLI' },
              { id: 'networking', label: lang === 'ar' ? 'الشبكات والاستطلاع' : 'Networking & Recon' },
              { id: 'offensive', label: lang === 'ar' ? 'اختبار الاختراق' : 'Penetration Testing' },
              { id: 'defense', label: lang === 'ar' ? 'الدفاع والتقييم' : 'Defense & Capstone' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedStageFilter(tab.id)}
                className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  selectedStageFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Stages Grid (The 9 Stages of Learning) */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 text-start">
                {lang === 'ar' ? 'المراحل التعليمية للمسار' : 'Curriculum Learning Stages'}
              </h2>
              <p className="text-sm text-slate-500 text-start mt-0.5">
                {lang === 'ar' ? 'تدرج تعليمي ممنهج من الأساسيات إلى الاحتراف العملي' : 'Systematic progression from zero to practical proficiency'}
              </p>
            </div>
            {primaryTrack && (
              <button
                onClick={() => onNavigate(`/education/tracks/${primaryTrack.slug}`)}
                className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 focus:outline-none"
              >
                <span>{lang === 'ar' ? 'عرض خطة المسار الكاملة' : 'View Full Syllabus'}</span>
                {dir === 'rtl' ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStages.map((stage) => {
              const stageLessons = stage.lessons || [];
              const stageProgress = userProgress?.stageProgress?.[stage.id];
              const isStageCompleted = stageProgress && stageProgress.percentage === 100;

              return (
                <div
                  key={stage.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-sm transition-all hover:border-sky-400 hover:shadow-lg"
                >
                  {/* Stage Visual Thumbnail Banner */}
                  {stage.imageUrl && (
                    <div className="relative h-44 w-full overflow-hidden bg-slate-950">
                      <img
                        src={stage.imageUrl}
                        alt={stage.titleAr}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      
                      {/* Top Badges */}
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-sm text-[11px] font-bold text-sky-300 border border-slate-800">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
                          <span>{lang === 'ar' ? `المرحلة ${stage.stageNumber}` : `Stage ${stage.stageNumber}`}</span>
                        </span>

                        <button
                          type="button"
                          onClick={() => setVisualizerStage(stage)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-600/90 hover:bg-sky-500 backdrop-blur-sm text-[11px] font-bold text-white shadow-md transition-all hover:scale-105"
                          title={lang === 'ar' ? 'تشغيل المحاكي التفاعلي' : 'Launch Interactive Simulator'}
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>{lang === 'ar' ? 'محاكي تفاعلي' : 'Simulator'}</span>
                        </button>
                      </div>

                      {/* Bottom Banner Title */}
                      <div className="absolute bottom-2.5 inset-x-3 text-start">
                        <span className="text-[11px] font-medium text-slate-300 font-mono line-clamp-1">
                          {stage.interactiveConceptTitleAr || (lang === 'ar' ? 'مخطط ورسوم توضيحية للمرحلة' : 'Stage Visual Guide')}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="p-5 space-y-4 text-start flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      {/* Header without image if no imageUrl */}
                      {!stage.imageUrl && (
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 border border-sky-100 group-hover:scale-105 transition-transform">
                            {getStageIcon(stage.icon)}
                          </div>
                          <span className="text-xs font-bold text-slate-400 tabular-nums">
                            {lang === 'ar' ? `المرحلة ${stage.stageNumber}` : `Stage ${stage.stageNumber}`}
                          </span>
                        </div>
                      )}

                      {/* Title & Desc */}
                      <div>
                        <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                          {lang === 'ar' ? stage.titleAr : stage.titleEn}
                        </h3>
                        <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {lang === 'ar' ? stage.descAr : stage.descEn}
                        </p>
                      </div>
                    </div>

                    {/* Stage Lessons Count & Progress */}
                    <div className="pt-2 border-t border-slate-100 space-y-2">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                          <span>{stageLessons.length} {t('edu.lessonsCount')}</span>
                        </span>
                        {stageProgress ? (
                          <span className={`font-semibold tabular-nums ${isStageCompleted ? 'text-emerald-600' : 'text-slate-700'}`}>
                            {stageProgress.percentage}% {isStageCompleted && '✓'}
                          </span>
                        ) : (
                          <span className="text-slate-400">{t('edu.freeLesson')}</span>
                        )}
                      </div>

                      {stageProgress && (
                        <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full transition-all ${isStageCompleted ? 'bg-emerald-500' : 'bg-sky-500'}`}
                            style={{ width: `${stageProgress.percentage}%` }}
                          />
                        </div>
                      )}

                      {/* Stage Action Buttons: Simulator + Lessons */}
                      <div className="pt-2 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setVisualizerStage(stage)}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50/70 hover:bg-sky-100/90 py-2 text-xs font-bold text-sky-700 transition-colors"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-sky-600" />
                          <span>{lang === 'ar' ? 'المحاكي التفاعلي' : 'Interactive Lab'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            if (primaryTrack) {
                              onNavigate(`/education/tracks/${primaryTrack.slug}#stage-${stage.stageNumber}`);
                            }
                          }}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 py-2 text-xs font-bold text-white transition-colors"
                        >
                          <span>
                            {(stageProgress?.completed ?? 0) > 0
                              ? (lang === 'ar' ? 'متابعة' : 'Continue') 
                              : (lang === 'ar' ? 'الدروس' : 'Lessons')}
                          </span>
                          {dir === 'rtl' ? <ArrowLeft className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredStages.length === 0 && (
            <div className="py-12 text-center text-slate-500">
              <p>{lang === 'ar' ? 'لم يتم العثور على أي نتائج مطابقة للبحث' : 'No stages matched your search criteria.'}</p>
            </div>
          )}
        </div>

        {/* Certificate Section Teaser */}
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/20 shadow-inner">
              <img
                src="/assets/images/edu_cert_badge_1792006149583.jpg"
                alt="Certificate Badge"
                className="h-16 w-16 object-contain"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>
            <div className="flex-1 text-center lg:text-start space-y-1.5">
              <h3 className="text-xl font-bold text-slate-900">
                {t('edu.certificateTitle')}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                {lang === 'ar'
                  ? 'عند إكمال 80% على الأقل من دروس المسار واجتياز التقييم النهائي، ستحصل على شهادة إتمام رقمية معتمدة برمز تحقق فريد قابل للفحص والمشاركة في سيرتك الذاتية.'
                  : 'Complete at least 80% of track lessons and pass the final evaluation to receive an official digital certificate with a verifiable QR code.'}
              </p>
            </div>
            <div className="shrink-0">
              {certificateUrl ? (
                <button
                  onClick={() => onNavigate(certificateUrl)}
                  className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
                >
                  {lang === 'ar' ? 'عرض شهادتك الآن' : 'View Your Certificate'}
                </button>
              ) : certificateEligible ? (
                <button
                  onClick={handleIssueCertificate}
                  disabled={issuingCertificate}
                  className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {issuingCertificate
                    ? (lang === 'ar' ? 'جاري إصدار الشهادة...' : 'Issuing certificate...')
                    : (lang === 'ar' ? 'إصدار شهادتك' : 'Issue your certificate')}
                </button>
              ) : (
                <button
                  onClick={() => {
                    if (primaryTrack) onNavigate(`/education/tracks/${primaryTrack.slug}`);
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  {lang === 'ar' ? 'متطلبات الشهادة' : 'Certificate Criteria'}
                </button>
              )}
              {certificateMessage && (
                <p className="mt-2 max-w-xs text-xs text-rose-600" role="alert">
                  {certificateMessage}
                </p>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Stage Interactive Visualizer Modal */}
      <StageVisualizerModal 
        isOpen={!!visualizerStage}
        stage={visualizerStage}
        onClose={() => setVisualizerStage(null)}
        onNavigateLesson={(lessonSlug) => {
          if (primaryTrack) {
            onNavigate(`/education/tracks/${primaryTrack.slug}/lessons/${lessonSlug}`);
          }
        }}
      />

    </div>
  );
};
