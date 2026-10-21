import React, { useEffect } from 'react';
import { useLanguage } from '../../../context/LanguageContext.tsx';
import { EduStage, StageAnimationType } from '../../../types/education.ts';
import { StageInteractiveVisualizer } from './StageInteractiveVisualizer.tsx';
import { X, Sparkles, BookOpen, ExternalLink, ArrowRight, ArrowLeft } from 'lucide-react';

interface StageVisualizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  stage: EduStage | null;
  onNavigateLesson?: (slug: string) => void;
}

export const StageVisualizerModal: React.FC<StageVisualizerModalProps> = ({
  isOpen,
  onClose,
  stage,
  onNavigateLesson
}) => {
  const { lang, dir } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !stage) return null;

  const firstLesson = stage.lessons?.[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in">
      <div 
        className="relative max-w-4xl w-full max-h-[92vh] overflow-y-auto rounded-3xl bg-slate-950 border border-slate-800 p-4 sm:p-6 shadow-2xl space-y-5 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="text-start">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-sky-400 font-mono">
                  {lang === 'ar' ? `المرحلة ${stage.stageNumber}` : `Stage ${stage.stageNumber}`}
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-xs text-slate-400">
                  {stage.interactiveConceptTitleAr || 'محاكي المفاهيم التفاعلي'}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white">
                {lang === 'ar' ? stage.titleAr : stage.titleEn}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Stage Overview Graphic & Description if available */}
        {stage.imageUrl && (
          <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 max-h-48">
            <img 
              src={stage.imageUrl} 
              alt={stage.titleAr} 
              className="w-full h-48 object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
            <div className="absolute bottom-3 inset-x-4 text-start">
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                {stage.interactiveConceptDescAr || stage.descAr}
              </p>
            </div>
          </div>
        )}

        {/* Master Interactive Animated Simulator */}
        <StageInteractiveVisualizer 
          animationType={stage.animationType}
          stageNumber={stage.stageNumber}
        />

        {/* Footer Navigation to Lesson */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-800/80 text-xs text-slate-400">
          <span>
            {stage.lessons?.length || 0} {lang === 'ar' ? 'دروس تطبيقية في هذه المرحلة' : 'hands-on lessons in this stage'}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-800 text-slate-300 hover:bg-slate-900 transition-colors"
            >
              {lang === 'ar' ? 'إغلاق' : 'Close'}
            </button>

            {firstLesson && onNavigateLesson && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateLesson(firstLesson.slug);
                }}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 font-bold text-white transition-colors shadow-md"
              >
                <span>{lang === 'ar' ? 'الانتقال إلى أول درس في المرحلة' : 'Go to First Lesson'}</span>
                {dir === 'rtl' ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
