import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { 
  Download, Shield, Sparkles, ArrowLeft, ArrowRight, 
  CheckCircle2, Play, Pause, ChevronLeft, ChevronRight, Layers, ShoppingBag
} from 'lucide-react';
import {
  KAYAN_HERO_COMMAND_CENTER,
  KAYAN_HERO_CYBER_SHIELD,
  BANNER_ACADEMY,
  BANNER_AI_STUDIO,
  BANNER_APPS_STORE
} from '../../utils/assets.ts';

interface AnimatedHeroSectionProps {
  onNavigate: (path: string) => void;
  onDownloadClick?: () => void;
}

interface HeroSlide {
  id: string;
  imageUrl: string;
  fallbackUrl: string;
  taglineAr: string;
  taglineEn: string;
  highlightAr: string;
  highlightEn: string;
  actionPath: string;
  actionTextAr: string;
  actionTextEn: string;
}

export const AnimatedHeroSection: React.FC<AnimatedHeroSectionProps> = ({ onNavigate, onDownloadClick }) => {
  const { lang, dir, t } = useLanguage();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const slides: HeroSlide[] = [
    {
      id: 'cyber-ops',
      imageUrl: KAYAN_HERO_COMMAND_CENTER,
      fallbackUrl: '/assets/images/kayan_platform_hero_animated_1792156908791.jpg',
      taglineAr: 'مركز العمليات الرقمية والحلول البرمجية المتكاملة',
      taglineEn: 'Central Digital Operations & Integrated Solutions',
      highlightAr: 'بيئة سيادية مشفرة وآمنة 100%',
      highlightEn: '100% Sovereign Encrypted Architecture',
      actionPath: '/apps',
      actionTextAr: 'استعراض التطبيقات والبرامج',
      actionTextEn: 'Explore Applications'
    },
    {
      id: 'cyber-shield',
      imageUrl: KAYAN_HERO_CYBER_SHIELD,
      fallbackUrl: '/assets/images/kayan_cyber_shield_animated_1792156962677.jpg',
      taglineAr: 'الدرع السيبراني وحماية البيانات معالجة محلية بدون إنترنت',
      taglineEn: 'Cyber Defense Shield & Local Zero-Trust Processing',
      highlightAr: 'حزم برمجية أصلية خالية من الإعلانات والتتبع',
      highlightEn: 'Verified Ad-Free & Tracker-Free APKs',
      actionPath: '/education',
      actionTextAr: 'دخول أكاديمية الأمن السيبراني',
      actionTextEn: 'Enter Cyber Academy'
    },
    {
      id: 'cyber-academy',
      imageUrl: BANNER_ACADEMY,
      fallbackUrl: '/assets/images/banner_academy_1792156072354.jpg',
      taglineAr: 'أكاديمية كالي لينكس والتعليم السيبراني العملي التفاعلي',
      taglineEn: 'Hands-on Kali Linux Academy with Visual Simulators',
      highlightAr: '9 مراحل تدريبية مع مختبرات معزولة وشهادة موثقة',
      highlightEn: '9 Training Stages with Isolated Labs & Certificates',
      actionPath: '/education',
      actionTextAr: 'بدء مسار التدريب العملي',
      actionTextEn: 'Start Hands-on Track'
    },
    {
      id: 'ai-workspace',
      imageUrl: BANNER_AI_STUDIO,
      fallbackUrl: '/assets/images/banner_ai_studio_1792155988227.jpg',
      taglineAr: 'استوديو الذكاء الاصطناعي ومعالجة الوثائق الذكية',
      taglineEn: 'Next-Gen AI Workspace & Document Intelligence',
      highlightAr: 'تحليل مستندات PDF وتوليد النصوص والكود بسرعة وأمان',
      highlightEn: 'Secure PDF Analysis, Synthesis & Workflow Automation',
      actionPath: '/ai',
      actionTextAr: 'فتح استوديو الذكاء الاصطناعي',
      actionTextEn: 'Launch AI Studio'
    }
  ];

  // Auto-advance slides every 6.5 seconds
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isPlaying, slides.length]);

  // Interactive High-Tech Ambient Particle Mesh Canvas Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || 650;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes definition
    const particleCount = Math.min(38, Math.floor(width / 35));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 2 + 1,
      baseAlpha: Math.random() * 0.5 + 0.3,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      phase: Math.random() * Math.PI * 2
    }));

    let step = 0;
    const render = () => {
      step++;
      ctx.clearRect(0, 0, width, height);

      // Draw particle connections (neural cyber web)
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Wrap around boundaries
        if (p1.x < 0) p1.x = width;
        if (p1.x > width) p1.x = 0;
        if (p1.y < 0) p1.y = height;
        if (p1.y > height) p1.y = 0;

        const currentAlpha = p1.baseAlpha + Math.sin(step * p1.pulseSpeed + p1.phase) * 0.25;

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 130) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(186, 230, 253, ${Math.max(0.1, currentAlpha)})`;
        ctx.shadowColor = '#0284c7';
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
  };

  const activeSlide = slides[currentSlideIndex];

  return (
    <div className="relative w-full overflow-hidden bg-slate-950 text-white select-none border-b border-sky-900/40 shadow-2xl">
      
      {/* 1. Large High-Definition Animated Slides Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === currentSlideIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Ken Burns cinematic continuous zoom animation */}
              <img
                src={slide.imageUrl}
                alt={slide.taglineAr}
                className={`h-full w-full object-cover object-center transform transition-transform duration-[7000ms] ease-out ${
                  isActive ? 'scale-110 translate-y-0' : 'scale-100 translate-y-1'
                }`}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  if (target.src !== slide.fallbackUrl) {
                    target.src = slide.fallbackUrl;
                  }
                }}
              />
            </div>
          );
        })}

        {/* Multi-layered Cinematic Dark Gradient Scrim to ensure 100% Text Legibility */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/45" />
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-slate-950/90 via-slate-950/50 to-slate-950/80" />
        <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,rgba(2,132,199,0.18),transparent_75%)]" />

        {/* Ambient Living Particle Mesh Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-25 pointer-events-none opacity-85"
        />
      </div>

      {/* 2. Top Controls & Active Slide Status Bar */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 flex items-center justify-between">
        
        {/* Official Sovereign Kicker Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-sky-400/40 px-4 py-1.5 shadow-lg">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
          </span>
          <span className="text-xs font-bold text-sky-200 tracking-wide font-mono">
            {lang === 'ar' ? 'المتجر والمنظومة الرقمية الرسمية © 2026' : 'Official Kayan Soft Platform © 2026'}
          </span>
          <span className="text-slate-500 hidden sm:inline">|</span>
          <span className="text-xs text-sky-400 font-medium hidden sm:inline">
            {lang === 'ar' ? activeSlide.highlightAr : activeSlide.highlightEn}
          </span>
        </div>

        {/* Carousel Slide Indicators & Play/Pause */}
        <div className="flex items-center gap-2 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-slate-700/60 p-1.5 shadow-md">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex h-7 w-7 items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title={isPlaying ? 'إيقاف التبديل التلقائي مؤقتاً' : 'تشغيل التبديل التلقائي'}
            aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
          >
            {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          </button>

          <div className="flex items-center gap-1.5 px-1">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`transition-all duration-300 cursor-pointer rounded-full ${
                  idx === currentSlideIndex
                    ? 'h-2 w-7 bg-sky-400 shadow-sm shadow-sky-400/60'
                    : 'h-2 w-2 bg-slate-600 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1 border-s border-slate-700/60 ps-1.5">
            <button
              onClick={handlePrev}
              className="flex h-7 w-7 items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              {dir === 'rtl' ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
            <button
              onClick={handleNext}
              className="flex h-7 w-7 items-center justify-center rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              {dir === 'rtl' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
            </button>
          </div>
        </div>

      </div>

      {/* 3. Main Centerpiece Headline with Ultra-Large Font & High-Contrast Glowing Styling */}
      <div className="relative z-30 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16 sm:pb-20 text-start">
        <div className="max-w-4xl space-y-6">
          
          {/* Main Huge Headline */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-8xl font-black tracking-tight leading-[1.08] font-['Cairo']">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-sky-100 to-sky-300 drop-shadow-[0_4px_28px_rgba(0,0,0,0.9)]">
                {lang === 'ar' ? 'منصة كيان الرقمية' : 'Kayan Digital Platform'}
              </span>
            </h1>

            {/* Sub-headline slogan */}
            <p className="text-lg sm:text-2xl lg:text-3xl font-bold text-sky-300 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)] leading-relaxed max-w-3xl">
              {lang === 'ar' 
                ? '«اكتشف التطبيقات والبرامج والمنتجات الرقمية وأدوات الذكاء الاصطناعي في مكان واحد.»' 
                : '"Discover apps, software, digital products, and AI tools in one unified ecosystem."'}
            </p>
          </div>

          {/* Dynamic Active Slide Tagline & Description */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-900/75 backdrop-blur-md border border-sky-500/30 shadow-xl max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400 mb-1.5 uppercase font-mono">
              <Sparkles className="h-4 w-4 text-sky-400 animate-pulse shrink-0" />
              <span>{lang === 'ar' ? 'الميزة النشطة حالياً' : 'Current Active Spotlight'}</span>
            </div>
            <p className="text-sm sm:text-base text-slate-100 font-medium leading-relaxed">
              {lang === 'ar' ? activeSlide.taglineAr : activeSlide.taglineEn}
            </p>
          </div>

          {/* Trust Markers Bar Over Image */}
          <div className="flex flex-wrap items-center gap-y-2.5 gap-x-6 text-xs text-slate-200 pt-1 font-semibold">
            <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 backdrop-blur-sm px-3 py-1.5 border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0" />
              <span>{t('hero.verifiedApks')}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 backdrop-blur-sm px-3 py-1.5 border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{lang === 'ar' ? 'معالجة محلية 100% دون إنترنت' : '100% Local On-Device Processing'}</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-slate-900/60 backdrop-blur-sm px-3 py-1.5 border border-white/10">
              <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
              <span>{lang === 'ar' ? 'أكاديمية سيبرانية معتمدة' : 'Certified Cyber Academy'}</span>
            </div>
          </div>

          {/* Action CTAs Buttons with High Visual Contrast */}
          <div className="flex flex-wrap items-center gap-3.5 pt-3">
            <button
              onClick={() => onNavigate(activeSlide.actionPath)}
              className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 px-7 py-4 text-sm sm:text-base font-extrabold text-white shadow-xl shadow-sky-500/30 transition-all transform hover:-translate-y-0.5 active:scale-98 cursor-pointer border border-sky-400/40"
            >
              <Download className="h-5 w-5" />
              <span>{lang === 'ar' ? activeSlide.actionTextAr : activeSlide.actionTextEn}</span>
              {dir === 'rtl' ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </button>

            <button
              onClick={() => onNavigate('/apps')}
              className="flex items-center gap-2 rounded-2xl bg-slate-900/80 hover:bg-slate-800 backdrop-blur-md px-6 py-4 text-sm font-bold text-white border border-slate-700/80 shadow-md transition-all hover:border-sky-400 cursor-pointer"
            >
              <Layers className="h-4 w-4 text-sky-400" />
              <span>{lang === 'ar' ? 'استعراض كافة الأقسام' : 'Explore All Portals'}</span>
            </button>

            <button
              onClick={() => onNavigate('/education')}
              className="flex items-center gap-2 rounded-2xl bg-slate-900/60 hover:bg-slate-800/80 backdrop-blur-md px-5 py-4 text-sm font-semibold text-slate-200 border border-white/10 transition-colors cursor-pointer"
            >
              <Shield className="h-4 w-4 text-emerald-400" />
              <span>{lang === 'ar' ? 'مسار Kali Linux' : 'Kali Linux Track'}</span>
            </button>
          </div>

        </div>
      </div>

      {/* 4. Bottom Quick Jump Banner Ribbons to Platform Sections */}
      <div className="relative z-30 border-t border-sky-900/40 bg-slate-950/80 backdrop-blur-md py-3 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl flex items-center justify-between gap-4 overflow-x-auto text-xs font-bold text-slate-300">
          <span className="text-slate-400 shrink-0 font-medium hidden md:inline">
            {lang === 'ar' ? 'روابط سريعة للأقسام:' : 'Direct Section Portals:'}
          </span>
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {[
              { path: '/apps', labelAr: 'متجر التطبيقات', labelEn: 'Apps Store', icon: Download },
              { path: '/education', labelAr: 'أكاديمية كالي والأمن', labelEn: 'Cyber Academy', icon: Shield },
              { path: '/products', labelAr: 'المنتجات الرقمية', labelEn: 'Digital Products', icon: ShoppingBag },
              { path: '/ai', labelAr: 'استوديو AI', labelEn: 'AI Studio', icon: Sparkles },
              { path: '/cv', labelAr: 'صانع السيرة الذاتية', labelEn: 'CV Builder', icon: Layers },
              { path: '/news', labelAr: 'الأخبار والتقارير', labelEn: 'Tech News', icon: CheckCircle2 }
            ].map((sec) => {
              const SecIcon = sec.icon;
              return (
                <button
                  key={sec.path}
                  onClick={() => onNavigate(sec.path)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/70 hover:bg-sky-600 hover:text-white border border-slate-800 hover:border-sky-400 transition-all cursor-pointer whitespace-nowrap"
                >
                  <SecIcon className="h-3.5 w-3.5 text-sky-400 group-hover:text-white" />
                  <span>{lang === 'ar' ? sec.labelAr : sec.labelEn}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};
