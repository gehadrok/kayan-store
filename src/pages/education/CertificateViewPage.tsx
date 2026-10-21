import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { EduCertificate } from '../../types/education.ts';
import { Award, CheckCircle2, Printer, Share2, ArrowRight, ArrowLeft, ShieldCheck, Calendar, Hash, User } from 'lucide-react';

interface CertificateViewPageProps {
  code: string;
  onNavigate: (path: string) => void;
}

export const CertificateViewPage: React.FC<CertificateViewPageProps> = ({ code, onNavigate }) => {
  const { lang, dir } = useLanguage();
  const [cert, setCert] = useState<EduCertificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchCert = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/education/certificates/${code}`);
        const data = await res.json();
        if (data.success && data.certificate) {
          setCert(data.certificate);
        } else {
          setError(data.error || 'الشهادة غير صحيحة أو غير موجودة');
        }
      } catch (err) {
        setError('تعذر التحقق من الشهادة');
      } finally {
        setLoading(false);
      }
    };

    fetchCert();
  }, [code]);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-3 border-sky-600 border-t-transparent" />
          <p className="text-sm text-slate-500 font-medium">جاري التحقق من صحة الشهادة وسجلات كيان...</p>
        </div>
      </div>
    );
  }

  if (error || !cert) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md w-full rounded-2xl bg-white p-8 text-center shadow-sm border border-slate-200">
          <div className="h-12 w-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
            ✕
          </div>
          <h2 className="text-lg font-bold text-slate-900 mb-2">شهادة غير صالحة</h2>
          <p className="text-sm text-slate-600 mb-6">{error || 'لم نتمكن من العثور على شهادة بهذا الرمز في قاعدة البيانات المعتمدة.'}</p>
          <button
            onClick={() => onNavigate('/education')}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            العودة لقسم التعليم
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100/70 py-12 px-4 sm:px-6 lg:px-8 text-slate-900">
      
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto max-w-4xl mb-6 flex items-center justify-between print:hidden">
        <button
          onClick={() => onNavigate('/education')}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-sky-600 transition-colors"
        >
          {dir === 'rtl' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
          <span>العودة لأكاديمية كيان</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-sm transition-colors"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>{copied ? 'تم نسخ الرابط!' : 'مشاركة الرابط'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 shadow-sm transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>طباعة / حفظ PDF</span>
          </button>
        </div>
      </div>

      {/* Official Certificate Card */}
      <div className="mx-auto max-w-4xl rounded-3xl border-8 border-slate-900 bg-white p-8 sm:p-14 shadow-2xl relative overflow-hidden print:border-4 print:p-8 print:shadow-none">
        
        {/* Subtle Guilloche / Security Pattern Border inside */}
        <div className="absolute inset-3 border-2 border-dashed border-amber-600/30 rounded-2xl pointer-events-none" />
        <div className="absolute inset-5 border border-slate-200 rounded-xl pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-6">
          
          {/* Official Academy Seal Emblem */}
          <div className="h-24 w-24 sm:h-28 sm:w-28 rounded-full overflow-hidden shadow-lg border-2 border-amber-500/40 bg-slate-950 flex items-center justify-center">
            <img
              src="/src/assets/images/edu_cert_badge_1792006149583.jpg"
              alt="Kayan Academy Official Crest"
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Academy Brand Header */}
          <div className="space-y-1">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">
              Kayan Cybersecurity Academy · أكاديمية كيان للأمن السيبراني
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              شهادة إتمام معتمدة
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-serif italic">
              Certificate of Professional Completion
            </p>
          </div>

          {/* Presentation Statement */}
          <p className="text-sm text-slate-600 max-w-md pt-2">
            تشهد منصة كيان الرقمية وأكاديمية الأمن السيبراني بأن الدارس:
          </p>

          {/* Student Name */}
          <div className="py-2 px-8 border-b-2 border-slate-900">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-wide font-serif">
              {cert.studentName}
            </h2>
          </div>

          {/* Course Details */}
          <div className="space-y-2 max-w-xl">
            <p className="text-sm text-slate-600 leading-relaxed">
              قد أتم بنجاح كافة المراحل النظرية والتطبيقات العملية والمختبرات الافتراضية واجتاز التقييم النهائي لمسار:
            </p>
            <h3 className="text-lg sm:text-xl font-extrabold text-sky-800">
              {cert.trackTitleAr}
            </h3>
            <p className="text-xs text-slate-500 font-mono">
              {cert.trackTitleEn}
            </p>
          </div>

          {/* Certificate Verification & Score Footer */}
          <div className="w-full pt-8 mt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center text-xs text-slate-600">
            
            <div className="flex flex-col items-center sm:items-start space-y-1">
              <span className="text-slate-400">تاريخ الإصدار:</span>
              <span className="font-semibold text-slate-800 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                <span>{new Date(cert.issuedAt).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </span>
            </div>

            <div className="flex flex-col items-center space-y-1">
              <span className="text-slate-400">رمز التحقق الرقمي:</span>
              <span className="font-mono font-bold text-slate-900 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200 select-all">
                {cert.certificateCode}
              </span>
            </div>

            <div className="flex flex-col items-center sm:items-end space-y-1">
              <span className="text-slate-400">الاعتماد:</span>
              <span className="flex items-center gap-1 text-emerald-700 font-bold">
                <ShieldCheck className="h-4 w-4" />
                <span>موثقة في سجلات كيان</span>
              </span>
            </div>

          </div>

          {/* Official Signatures */}
          <div className="w-full pt-6 flex items-center justify-between text-xs text-slate-500">
            <div className="text-start">
              <div className="font-serif italic font-semibold text-slate-800 mb-1">المهندس جهاد الصليحي</div>
              <div className="text-[11px] text-slate-400">مدير عام منصة كيان الرقمية</div>
            </div>

            <div className="text-end">
              <div className="font-serif italic font-semibold text-slate-800 mb-1">Kayan Soft Verification Authority</div>
              <div className="text-[11px] text-slate-400">cryptographically verified record</div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
