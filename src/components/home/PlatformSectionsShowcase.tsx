import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { 
  Smartphone, Shield, ShoppingBag, Sparkles, FileText, 
  Layers, ArrowLeft, ArrowRight, ExternalLink, CheckCircle2, Star, Zap, Award
} from 'lucide-react';
import {
  BANNER_APPS_STORE,
  BANNER_PRODUCTS,
  BANNER_ACADEMY,
  BANNER_TECH_NEWS,
  BANNER_CV_BUILDER,
  BANNER_AI_STUDIO
} from '../../utils/assets.ts';

export interface PlatformSection {
  id: string;
  path: string;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  descAr: string;
  descEn: string;
  bannerUrl: string;
  fallbackUrl: string;
  badgeAr: string;
  badgeEn: string;
  icon: React.ComponentType<{ className?: string }>;
  tagsAr: string[];
  tagsEn: string[];
  ctaAr: string;
  ctaEn: string;
  featuredHighlightAr?: string;
  featuredHighlightEn?: string;
  metricAr?: string;
  metricEn?: string;
  category: 'software' | 'education' | 'productivity';
}

interface PlatformSectionsShowcaseProps {
  onNavigate: (path: string) => void;
}

export const PlatformSectionsShowcase: React.FC<PlatformSectionsShowcaseProps> = ({ onNavigate }) => {
  const { lang, dir } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | 'software' | 'education' | 'productivity'>('all');
  const [hoveredSectionId, setHoveredSectionId] = useState<string | null>(null);

  const sections: PlatformSection[] = [
    {
      id: 'apps',
      path: '/apps',
      titleAr: 'متجر التطبيقات والبرامج',
      titleEn: 'Apps & Software Store',
      subtitleAr: 'حزم برمجية وتطبيقات رسمية مفحوصة',
      subtitleEn: 'Official & Verified Applications Store',
      descAr: 'تصفح وحمّل تطبيقات أصلية وموثوقة للهواتف والأنظمة المكتبية، معالجة محلية 100% دون إعلانات أو تتبع للخصوصية.',
      descEn: 'Download verified, privacy-first desktop & mobile apps with 100% on-device local processing and zero tracking.',
      bannerUrl: BANNER_APPS_STORE,
      fallbackUrl: '/assets/images/banner_apps_store_1792156055214.jpg',
      badgeAr: 'متجر التطبيقات الرسمي',
      badgeEn: 'Official Apps Store',
      icon: Smartphone,
      tagsAr: ['معالجة محلية 100%', 'تطبيقات APK مفحوصة', 'تحديثات مستمرة'],
      tagsEn: ['100% On-Device', 'Verified APKs', 'Continuous Updates'],
      ctaAr: 'استعراض التطبيقات والبرامج',
      ctaEn: 'Explore App Store',
      featuredHighlightAr: 'حزم برمجية معتمدة',
      featuredHighlightEn: 'Certified Software',
      metricAr: 'آمن وخالٍ من الإعلانات',
      metricEn: 'Ad-Free & Safe',
      category: 'software'
    },
    {
      id: 'education',
      path: '/education',
      titleAr: 'أكاديمية التعليم والأمن السيبراني',
      titleEn: 'Cybersecurity Academy',
      subtitleAr: 'مسار Kali Linux والقرصنة الأخلاقية من الصفر',
      subtitleEn: 'Hands-on Kali Linux & Security Mastery',
      descAr: 'منهاج تفاعلي متقدم يضم 9 مراحل تدريبية، ورسوم متحركة لتوضيح المفاهيم، ومختبرات افتراضية معزولة مع شهادات إتمام موثقة.',
      descEn: 'Comprehensive 9-stage interactive curriculum with animated visualizers, isolated virtual labs, and verifiable credentials.',
      bannerUrl: BANNER_ACADEMY,
      fallbackUrl: '/assets/images/banner_academy_1792156072354.jpg',
      badgeAr: 'الأكاديمية والتدريب السيبراني',
      badgeEn: 'Certified Academy',
      icon: Shield,
      tagsAr: ['9 مراحل تدريبية', 'رسوم ومحاكيات تفاعلية', 'شهادة تخرج رقمية'],
      tagsEn: ['9 Learning Stages', 'Interactive Visualizers', 'Verified Certificate'],
      ctaAr: 'دخول الأكاديمية وبدء المسار',
      ctaEn: 'Enter Cyber Academy',
      featuredHighlightAr: 'مسار عملي متكامل مع محاكاة بصرية',
      featuredHighlightEn: 'Hands-on with Visual Simulators',
      metricAr: '9 مراحل + شهادة إتمام',
      metricEn: '9 Stages + Certificate',
      category: 'education'
    },
    {
      id: 'products',
      path: '/products',
      titleAr: 'سوق المنتجات الرقمية والتراخيص',
      titleEn: 'Digital Products & Licenses Store',
      subtitleAr: 'مشاريع برمجية جاهزة وتراخيص احترافية',
      subtitleEn: 'Commercial Licenses & Developer Assets',
      descAr: 'تراخيص رقمية معتمدة، كود برمجي مفتوح وحزم تطوير جاهزة لتسريع إطلاق مشاريعك مع تسليم فوري وتوثيق رسمي.',
      descEn: 'Official digital licenses, curated developer source codes, and digital assets with automated instant fulfillment.',
      bannerUrl: BANNER_PRODUCTS,
      fallbackUrl: '/assets/images/banner_products_1792156004195.jpg',
      badgeAr: 'المنتجات الرقمية والتراخيص',
      badgeEn: 'Digital Products Store',
      icon: ShoppingBag,
      tagsAr: ['تسليم فوري ومباشر', 'تراخيص تجارية', 'دعم فني وتوثيق'],
      tagsEn: ['Instant Delivery', 'Commercial Licenses', 'Technical Support'],
      ctaAr: 'تصفح المنتجات الرقمية',
      ctaEn: 'Browse Digital Products',
      featuredHighlightAr: 'تسليم تلقائي فوري',
      featuredHighlightEn: 'Instant Automated Delivery',
      metricAr: 'حلول جاهزة للمطورين',
      metricEn: 'Developer-Ready',
      category: 'software'
    },
    {
      id: 'ai',
      path: '/ai',
      titleAr: 'استوديو الذكاء الاصطناعي',
      titleEn: 'Kayan AI Studio & Workspace',
      subtitleAr: 'معالجة ذكية للمستندات وتحليل النصوص',
      subtitleEn: 'Document Intelligence & Generation',
      descAr: 'بيئة ذكاء اصطناعي متطورة لتحليل مستندات PDF، استخراج البيانات والجداول، وصياغة وتلخيص المحتوى بسرعة وسرية تامة.',
      descEn: 'Advanced AI environment to inspect PDF documents, extract structured tables, and summarize data with complete privacy.',
      bannerUrl: BANNER_AI_STUDIO,
      fallbackUrl: '/assets/images/banner_ai_studio_1792155988227.jpg',
      badgeAr: 'استوديو الذكاء الاصطناعي',
      badgeEn: 'AI Intelligence Studio',
      icon: Sparkles,
      tagsAr: ['تحليل مستندات PDF', 'معالجة آمنة وسرية', 'دعم كامل للعربية'],
      tagsEn: ['PDF Document Analysis', 'Private & Secure', 'Full Arabic Support'],
      ctaAr: 'فتح استوديو الذكاء الاصطناعي',
      ctaEn: 'Launch AI Studio',
      featuredHighlightAr: 'محركات ذكاء اصطناعي سيادية',
      featuredHighlightEn: 'Sovereign AI Engines',
      metricAr: 'تحليل فوري للمستندات',
      metricEn: 'Instant Document Analysis',
      category: 'productivity'
    },
    {
      id: 'cv',
      path: '/cv',
      titleAr: 'صانع السيرة الذاتية الاحترافية',
      titleEn: 'Smart CV & Resume Builder',
      subtitleAr: 'نماذج عصرية متوافقة مع أنظمة الفرز الآلي ATS',
      subtitleEn: 'ATS-Friendly Executive Resume Builder',
      descAr: 'صمم سيرة ذاتية تنفيذية عالمية باللغتين العربية والإنجليزية مع فحص التوافق مع أنظمة التوظيف العالمية وتصدير فوري بصيغة PDF.',
      descEn: 'Design modern bilingual executive CVs optimized for automated applicant tracking systems with one-click PDF export.',
      bannerUrl: BANNER_CV_BUILDER,
      fallbackUrl: '/assets/images/banner_cv_builder_1792156018471.jpg',
      badgeAr: 'صانع السيرة الذاتية الذكي',
      badgeEn: 'Smart CV Builder',
      icon: FileText,
      tagsAr: ['متوافق 100% مع ATS', 'عربي وإنجليزي معاً', 'تصدير PDF عالي الدقة'],
      tagsEn: ['100% ATS Compliant', 'Bilingual AR/EN', 'High-Res PDF Export'],
      ctaAr: 'إنشاء سيرة ذاتية الآن',
      ctaEn: 'Build Your Resume',
      featuredHighlightAr: 'نماذج مقبولة في كبرى الشركات',
      featuredHighlightEn: 'Corporate-Ready Templates',
      metricAr: 'قوالب متعددة احترافية',
      metricEn: 'Multi-Template Designs',
      category: 'productivity'
    },
    {
      id: 'news',
      path: '/news',
      titleAr: 'بوابة الأخبار والتقارير التقنية',
      titleEn: 'Tech News & Cyber Intelligence',
      subtitleAr: 'رصد حي وموثوق لثغرات الأمان والمستجدات',
      subtitleEn: 'Real-Time Cyber Threats & Tech Feeds',
      descAr: 'تغطية تحليلية مستمرة على مدار الساعة لأحدث المستجدات التقنية وثغرات الأمن السيبراني والذكاء الاصطناعي بمصادر موثوقة.',
      descEn: 'Continuous 24/7 coverage of cybersecurity zero-days, enterprise technology trends, and industry breakthroughs.',
      bannerUrl: BANNER_TECH_NEWS,
      fallbackUrl: '/assets/images/banner_tech_news_1792156038532.jpg',
      badgeAr: 'المرصد الإخباري والسيبراني',
      badgeEn: 'Cyber Threat Intelligence',
      icon: Layers,
      tagsAr: ['تحديثات مستمرة 24/7', 'إنذارات الثغرات الأمنية', 'تحليلات تقنية معمقة'],
      tagsEn: ['24/7 Real-Time Feeds', 'Security Advisories', 'In-Depth Tech Analysis'],
      ctaAr: 'تصفح أحدث الأخبار والتقارير',
      ctaEn: 'Read Tech News',
      featuredHighlightAr: 'رصد فوري للتهديدات والثغرات',
      featuredHighlightEn: 'Real-Time Threat Monitoring',
      metricAr: 'متابعة حية للمستجدات',
      metricEn: 'Live Tech Stream',
      category: 'education'
    }
  ];

  const filteredSections = sections.filter(sec => {
    if (activeFilter === 'all') return true;
    return sec.category === activeFilter;
  });

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200/80 pb-6 text-start">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 border border-sky-100 px-3.5 py-1.5 text-xs font-bold text-sky-700">
            <Sparkles className="h-4 w-4 text-sky-600 animate-pulse" />
            <span>{lang === 'ar' ? 'بوابات منصة كيان الرقمية' : 'Kayan Digital Portals & Ecosystem'}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {lang === 'ar' ? 'أقسام وخدمات المنصة الاحترافية' : 'Platform Sections & Official Services'}
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {lang === 'ar'
              ? 'انقر على أي صورة إعلانية للانتقال المباشر للقسم واستكشاف كافة الأدوات والخدمات والمسارات المعتمدة.'
              : 'Click any promotional showcase card below to seamlessly jump into that section and start exploring.'}
          </p>
        </div>

        {/* Filter Segmented Control Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 bg-slate-100 rounded-2xl overflow-x-auto self-start md:self-auto text-xs shrink-0 border border-slate-200/60 shadow-xs">
          {[
            { id: 'all', label: lang === 'ar' ? 'كافة الأقسام (6)' : 'All Sections (6)' },
            { id: 'software', label: lang === 'ar' ? 'التطبيقات والمنتجات' : 'Apps & Products' },
            { id: 'education', label: lang === 'ar' ? 'الأكاديمية والأخبار' : 'Academy & News' },
            { id: 'productivity', label: lang === 'ar' ? 'الذكاء والسير الذاتية' : 'AI & Resumes' },
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id as any)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl font-bold transition-all cursor-pointer ${
                activeFilter === tab.id
                  ? 'bg-white text-sky-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sections Commercial Advertising Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredSections.map((section) => {
          const Icon = section.icon;
          const isHovered = hoveredSectionId === section.id;

          return (
            <div
              key={section.id}
              onClick={() => onNavigate(section.path)}
              onMouseEnter={() => setHoveredSectionId(section.id)}
              onMouseLeave={() => setHoveredSectionId(null)}
              role="button"
              tabIndex={0}
              aria-label={lang === 'ar' ? `الانتقال إلى ${section.titleAr}` : `Go to ${section.titleEn}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onNavigate(section.path);
                }
              }}
              className="group cursor-pointer flex flex-col justify-between rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-2xl hover:border-sky-400 transition-all duration-300 transform hover:-translate-y-1.5 text-start focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <div>
                {/* 16:9 Advertising Banner Media Frame with Zoom and Ambient Lighting */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                  <img
                    src={section.bannerUrl}
                    alt={lang === 'ar' ? section.titleAr : section.titleEn}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                    loading="lazy"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (target.src !== section.fallbackUrl) {
                        target.src = section.fallbackUrl;
                      }
                    }}
                  />

                  {/* Gradient Lighting Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Top Floating Badge Bar */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-[11px] font-bold text-white border border-white/10 shadow-lg">
                      <Icon className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                      <span>{lang === 'ar' ? section.badgeAr : section.badgeEn}</span>
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-500/30 backdrop-blur-md text-white border border-sky-400/40 group-hover:bg-sky-500 group-hover:scale-110 transition-all shadow-md">
                      {dir === 'rtl' ? (
                        <ArrowLeft className="h-4 w-4 transform group-hover:-translate-x-0.5 transition-transform" />
                      ) : (
                        <ArrowRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
                      )}
                    </span>
                  </div>

                  {/* Hover Prompt Ribbon */}
                  <div className={`absolute inset-0 flex items-center justify-center bg-sky-950/40 backdrop-blur-[2px] transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                    <span className="inline-flex items-center gap-2 rounded-2xl bg-white/95 px-4 py-2 text-xs font-bold text-slate-900 shadow-xl border border-sky-200 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                      <Zap className="h-3.5 w-3.5 text-sky-600 fill-sky-600" />
                      <span>{lang === 'ar' ? 'انقر لفتح القسم الآن' : 'Click to Enter Section'}</span>
                    </span>
                  </div>

                  {/* Title & Subtitle overlaid on banner base */}
                  <div className="absolute bottom-3 inset-x-4 pointer-events-none">
                    <p className="text-[11px] font-mono font-medium text-sky-300 uppercase tracking-wider mb-0.5 line-clamp-1">
                      {lang === 'ar' ? section.subtitleAr : section.subtitleEn}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-white drop-shadow-sm line-clamp-1">
                      {lang === 'ar' ? section.titleAr : section.titleEn}
                    </h3>
                  </div>
                </div>

                {/* Card Body & Description */}
                <div className="p-5 space-y-4">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {lang === 'ar' ? section.descAr : section.descEn}
                  </p>

                  {/* Key Highlights / Feature Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(lang === 'ar' ? section.tagsAr : section.tagsEn).map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1 rounded-lg bg-slate-50 border border-slate-200/90 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                      >
                        <CheckCircle2 className="h-3 w-3 text-sky-600 shrink-0" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Bottom CTA & Metric */}
              <div className="p-5 pt-0">
                <div className="flex items-center justify-between pt-3.5 border-t border-slate-100 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <Award className="h-3.5 w-3.5 text-amber-500" />
                    <span>{lang === 'ar' ? section.metricAr : section.metricEn}</span>
                  </div>

                  <div className="flex items-center gap-1.5 font-bold text-sky-600 group-hover:text-sky-500 transition-colors">
                    <span>{lang === 'ar' ? section.ctaAr : section.ctaEn}</span>
                    <span className="transform transition-transform group-hover:translate-x-[-3px] rtl:group-hover:translate-x-[3px]">
                      {dir === 'rtl' ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </section>
  );
};
