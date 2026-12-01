import React, { useState, useEffect } from 'react';
import { LessonImage } from '../../types/education.ts';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { getSafeAssetUrl } from '../../utils/assets.ts';
import { 
  Maximize2, ZoomIn, ZoomOut, X, AlertCircle, RefreshCw, 
  ExternalLink, Image as ImageIcon, ChevronLeft, ChevronRight 
} from 'lucide-react';

interface LessonImageViewerProps {
  images?: LessonImage[];
  position?: 'top' | 'middle' | 'bottom' | 'inline' | 'gallery';
  className?: string;
}

export const LessonImageViewer: React.FC<LessonImageViewerProps> = ({ 
  images = [], 
  position,
  className = '' 
}) => {
  const { lang, dir } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<LessonImage | null>(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Filter images by position if specified
  const filteredImages = position
    ? images.filter(img => (img.position || 'middle') === position)
    : images;

  // Listen for Escape key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
        setZoomScale(1);
      }
    };
    if (selectedImage) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  if (!filteredImages || filteredImages.length === 0) {
    return null; // Do not render any empty gaps or containers
  }

  const handleImageError = (id: string) => {
    setFailedImages(prev => ({ ...prev, [id]: true }));
  };

  const handleRetryImage = (id: string) => {
    setFailedImages(prev => ({ ...prev, [id]: false }));
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {filteredImages.sort((a, b) => a.order - b.order).map((img, idx) => {
        const isFailed = failedImages[img.id];

        return (
          <figure 
            key={img.id || idx}
            className="group relative rounded-2xl border border-slate-700/80 bg-slate-900/95 overflow-hidden shadow-lg transition-all duration-300 hover:border-sky-500/50 hover:shadow-sky-950/20"
          >
            {/* Top Bar with Figure Badge & Zoom Action */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/80 border-b border-slate-800 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-sky-400 bg-sky-950/60 border border-sky-800/60 px-2 py-0.5 rounded-md">
                <ImageIcon className="h-3 w-3" />
                <span>{lang === 'ar' ? `شكل توضيحي ${img.order}` : `Figure ${img.order}`}</span>
              </span>

              <button
                type="button"
                onClick={() => { setSelectedImage(img); setZoomScale(1); }}
                className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white transition-colors px-2 py-1 rounded-md hover:bg-slate-800"
                title={lang === 'ar' ? 'تكبير بالحجم الكامل' : 'Expand full screen'}
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{lang === 'ar' ? 'عرض بالحجم الكامل' : 'Fullscreen'}</span>
              </button>
            </div>

            {/* Image Canvas / Viewport */}
            <div className="relative bg-slate-950 flex items-center justify-center p-2 sm:p-4 min-h-[220px]">
              {isFailed ? (
                <div className="p-8 text-center text-slate-400 space-y-3">
                  <AlertCircle className="mx-auto h-10 w-10 text-amber-500" />
                  <p className="text-sm font-semibold text-slate-200">
                    {lang === 'ar' ? 'تعذر تحميل الصورة التوضيحية' : 'Could not load illustration'}
                  </p>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto font-mono">
                    {img.titleAr || img.titleEn || img.url}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleRetryImage(img.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-sky-400 font-semibold transition-colors"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'إعادة المحاولة' : 'Retry'}</span>
                  </button>
                </div>
              ) : (
                <div 
                  className="relative w-full cursor-zoom-in overflow-hidden flex items-center justify-center"
                  onClick={() => { setSelectedImage(img); setZoomScale(1); }}
                >
                  <img
                    src={getSafeAssetUrl(img.url, img.url)}
                    alt={lang === 'ar' ? (img.altAr || img.titleAr) : (img.altEn || img.titleEn || img.titleAr)}
                    loading="lazy"
                    decoding="async"
                    onError={() => handleImageError(img.id)}
                    className="w-full max-h-[520px] object-contain rounded-lg transition-transform duration-300 group-hover:scale-[1.01]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Subtle Zoom Hint Overlay on Hover */}
                  <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 bg-slate-900/90 text-white text-xs px-3 py-1.5 rounded-full border border-slate-700 shadow-md">
                      <ZoomIn className="h-3.5 w-3.5 text-sky-400" />
                      <span>{lang === 'ar' ? 'انقر للتكبير' : 'Click to zoom'}</span>
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Arabic Caption & Detailed Technical Description */}
            <figcaption className="p-4 bg-slate-900/95 border-t border-slate-800 text-start space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-100 leading-snug">
                  {lang === 'ar' ? img.titleAr : (img.titleEn || img.titleAr)}
                </h4>
              </div>

              {(img.descriptionAr || img.descriptionEn) && (
                <p className="text-xs text-slate-300 leading-relaxed">
                  {lang === 'ar' ? img.descriptionAr : (img.descriptionEn || img.descriptionAr)}
                </p>
              )}

              {(img.captionAr || img.captionEn) && (
                <div className="pt-1">
                  <span className="inline-block rounded-md bg-slate-950/70 border border-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-400">
                    {lang === 'ar' ? img.captionAr : (img.captionEn || img.captionAr)}
                  </span>
                </div>
              )}
            </figcaption>
          </figure>
        );
      })}

      {/* Fullscreen Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-md text-white animate-in fade-in duration-200"
          onClick={() => { setSelectedImage(null); setZoomScale(1); }}
        >
          {/* Lightbox Header Bar */}
          <div 
            className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-slate-800 bg-slate-900/80"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="bg-sky-600/30 text-sky-400 border border-sky-500/40 text-xs px-2.5 py-1 rounded-md font-mono">
                {lang === 'ar' ? `شكل ${selectedImage.order}` : `Figure ${selectedImage.order}`}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-slate-100 truncate max-w-md">
                {lang === 'ar' ? selectedImage.titleAr : (selectedImage.titleEn || selectedImage.titleAr)}
              </h3>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomScale(prev => Math.max(0.75, prev - 0.25))}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                title={lang === 'ar' ? 'تصغير' : 'Zoom out'}
              >
                <ZoomOut className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setZoomScale(prev => Math.min(2.5, prev + 0.25))}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                title={lang === 'ar' ? 'تكبير' : 'Zoom in'}
              >
                <ZoomIn className="h-4 w-4" />
              </button>

              <a
                href={getSafeAssetUrl(selectedImage.url, selectedImage.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
                title={lang === 'ar' ? 'فتح في علامة تبويب جديدة' : 'Open in new tab'}
              >
                <ExternalLink className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => { setSelectedImage(null); setZoomScale(1); }}
                className="p-1.5 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-400 hover:text-white border border-rose-800/60 ms-2"
                title={lang === 'ar' ? 'إغلاق (Esc)' : 'Close (Esc)'}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Lightbox Center Image Viewport */}
          <div 
            className="flex-1 overflow-auto flex items-center justify-center p-4 select-none"
            onClick={() => { setSelectedImage(null); setZoomScale(1); }}
          >
            <div 
              className="transition-transform duration-200 flex items-center justify-center"
              style={{ transform: `scale(${zoomScale})` }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={getSafeAssetUrl(selectedImage.url, selectedImage.url)}
                alt={lang === 'ar' ? (selectedImage.altAr || selectedImage.titleAr) : (selectedImage.altEn || selectedImage.titleEn || selectedImage.titleAr)}
                className="max-h-[80vh] max-w-[90vw] object-contain rounded-xl shadow-2xl border border-slate-800 cursor-default"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Lightbox Footer with Caption & Alt description */}
          <div 
            className="px-6 py-3 border-t border-slate-800 bg-slate-900/90 text-start"
            onClick={(e) => e.stopPropagation()}
          >
            {(selectedImage.descriptionAr || selectedImage.descriptionEn) && (
              <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
                {lang === 'ar' ? selectedImage.descriptionAr : (selectedImage.descriptionEn || selectedImage.descriptionAr)}
              </p>
            )}
            {(selectedImage.captionAr || selectedImage.captionEn) && (
              <p className="text-[11px] text-slate-400 font-mono mt-1">
                {lang === 'ar' ? selectedImage.captionAr : (selectedImage.captionEn || selectedImage.captionAr)}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
