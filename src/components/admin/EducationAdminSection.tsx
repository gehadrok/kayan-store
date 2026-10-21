import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';
import { LessonImage } from '../../types/education.ts';
import { 
  GraduationCap, BookOpen, Layers, Users, Award, HelpCircle, 
  Plus, Edit3, Trash2, Check, RefreshCw, Terminal, Eye, AlertCircle, Search,
  Image as ImageIcon, Upload, Link as LinkIcon, ArrowUp, ArrowDown, X, ExternalLink
} from 'lucide-react';

export const EducationAdminSection: React.FC = () => {
  const { lang, dir } = useLanguage();

  const [activeSubTab, setActiveSubTab] = useState<'stats' | 'tracks' | 'students'>('stats');
  const [stats, setStats] = useState<any>(null);
  const [tracks, setTracks] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Lesson modal state
  const [lessonModalOpen, setLessonModalOpen] = useState(false);
  const [lessonForm, setLessonForm] = useState<{
    id: string;
    trackId: string;
    stageId: string;
    lessonNumber: number;
    slug: string;
    titleAr: string;
    titleEn: string;
    durationMinutes: number;
    contentAr: string;
    contentEn: string;
    isFree: boolean;
    isPublished: boolean;
    images: LessonImage[];
  }>({
    id: '',
    trackId: 'track_kali_cyber',
    stageId: 'stage_1_fundamentals',
    lessonNumber: 1,
    slug: '',
    titleAr: '',
    titleEn: '',
    durationMinutes: 20,
    contentAr: '',
    contentEn: '',
    isFree: true,
    isPublished: true,
    images: []
  });
  const [savingLesson, setSavingLesson] = useState(false);

  // Image sub-form inside lesson modal
  const [showImageForm, setShowImageForm] = useState(false);
  const [editingImageId, setEditingImageId] = useState<string | null>(null);
  const [imageInputMode, setImageInputMode] = useState<'upload' | 'url'>('upload');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageForm, setImageForm] = useState<LessonImage>({
    id: '',
    url: '',
    titleAr: '',
    titleEn: '',
    descriptionAr: '',
    descriptionEn: '',
    captionAr: '',
    captionEn: '',
    altAr: '',
    altEn: '',
    order: 1,
    position: 'middle'
  });

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/education/stats');
      const data = await res.json();
      if (data.success) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Failed to load education stats', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchTracks = async () => {
    try {
      const res = await fetch('/api/education/tracks');
      const data = await res.json();
      if (data.success && Array.isArray(data.tracks)) {
        setTracks(data.tracks);
      }
    } catch (err) {
      console.error('Failed to load tracks', err);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await fetch('/api/admin/education/students');
      const data = await res.json();
      if (data.success && Array.isArray(data.students)) {
        setStudents(data.students);
      }
    } catch (err) {
      console.error('Failed to load students', err);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchTracks();
    fetchStudents();
  }, []);

  const handleSaveLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonForm.titleAr || !lessonForm.slug || !lessonForm.contentAr) {
      setMessage({ type: 'error', text: 'يرجى ملء جميع الحقول الإلزامية للدرس' });
      return;
    }

    try {
      setSavingLesson(true);
      const res = await fetch('/api/admin/education/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lessonForm)
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: 'تم حفظ الدرس بنجاح' });
        setLessonModalOpen(false);
        fetchTracks();
        fetchStats();
      } else {
        setMessage({ type: 'error', text: data.error || 'فشل في حفظ الدرس' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'حدث خطأ في الاتصال' });
    } finally {
      setSavingLesson(false);
    }
  };

  const handleDeleteLesson = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الدرس؟')) return;
    try {
      const res = await fetch(`/api/admin/education/lessons/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: 'تم حذف الدرس بنجاح' });
        fetchTracks();
        fetchStats();
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'فشل في حذف الدرس' });
    }
  };

  const handleUploadImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size on client first
    if (file.size > 10 * 1024 * 1024) {
      setMessage({ type: 'error', text: 'حجم الصورة يتجاوز الحد الأقصى (10 ميجابايت)' });
      return;
    }

    // Validate type on client
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setMessage({ type: 'error', text: 'نوع الملف غير مدعوم. يرجى اختيار ملف صورة بصيغة JPG أو PNG أو WEBP أو GIF' });
      return;
    }

    try {
      setUploadingImage(true);
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch('/api/admin/education/upload-image', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success && data.url) {
        setImageForm(prev => ({
          ...prev,
          url: data.url,
          titleAr: prev.titleAr || file.name.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
          altAr: prev.altAr || prev.titleAr || 'صورة توضيحية للدرس'
        }));
        setMessage({ type: 'success', text: 'تم رفع الصورة والتحقق منها بنجاح' });
      } else {
        setMessage({ type: 'error', text: data.error || 'فشل في رفع الصورة' });
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'خطأ في الاتصال أثناء رفع الصورة' });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveImageToLesson = () => {
    if (!imageForm.url) {
      setMessage({ type: 'error', text: 'يرجى إدخال رابط الصورة أو رفع ملف أولاً' });
      return;
    }
    if (!imageForm.titleAr) {
      setMessage({ type: 'error', text: 'يرجى إدخال عنوان الصورة بالعربية' });
      return;
    }

    const currentImages = [...(lessonForm.images || [])];
    const newImage: LessonImage = {
      ...imageForm,
      id: imageForm.id || `img_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      altAr: imageForm.altAr || imageForm.titleAr,
      order: imageForm.order || (currentImages.length + 1)
    };

    if (editingImageId) {
      const idx = currentImages.findIndex(img => img.id === editingImageId);
      if (idx >= 0) currentImages[idx] = newImage;
      else currentImages.push(newImage);
    } else {
      currentImages.push(newImage);
    }

    currentImages.sort((a, b) => a.order - b.order);

    setLessonForm(prev => ({ ...prev, images: currentImages }));
    setShowImageForm(false);
    setEditingImageId(null);
    setImageForm({
      id: '',
      url: '',
      titleAr: '',
      titleEn: '',
      descriptionAr: '',
      descriptionEn: '',
      captionAr: '',
      captionEn: '',
      altAr: '',
      altEn: '',
      order: currentImages.length + 1,
      position: 'middle'
    });
    setMessage({ type: 'success', text: 'تمت إضافة الصورة إلى قائمة صور الدرس' });
  };

  const handleDeleteImageFromLesson = (imgId: string) => {
    setLessonForm(prev => ({
      ...prev,
      images: (prev.images || []).filter(img => img.id !== imgId)
    }));
  };

  const handleMoveImageOrder = (imgId: string, direction: 'up' | 'down') => {
    const list = [...(lessonForm.images || [])].sort((a, b) => a.order - b.order);
    const index = list.findIndex(img => img.id === imgId);
    if (index === -1) return;

    if (direction === 'up' && index > 0) {
      const temp = list[index].order;
      list[index].order = list[index - 1].order;
      list[index - 1].order = temp;
    } else if (direction === 'down' && index < list.length - 1) {
      const temp = list[index].order;
      list[index].order = list[index + 1].order;
      list[index + 1].order = temp;
    }
    list.sort((a, b) => a.order - b.order);
    setLessonForm(prev => ({ ...prev, images: list }));
  };

  const handleEditImage = (img: LessonImage) => {
    setImageForm({ ...img });
    setEditingImageId(img.id);
    setShowImageForm(true);
  };

  return (
    <div className="space-y-6 text-start">
      
      {/* Admin Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-sky-600" />
            <h2 className="text-xl font-bold text-slate-900">
              إدارة أكاديمية كيان التعليمية (Education & Academy)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            إدارة مسارات Kali Linux والأمن السيبراني، الدروس والمختبرات، وتتبع تقدم الطلاب والشهادات الصادرة.
          </p>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab('stats')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeSubTab === 'stats' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            نظرة عامة وإحصائيات
          </button>
          <button
            onClick={() => setActiveSubTab('tracks')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeSubTab === 'tracks' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            المسار والمراحل والدروس
          </button>
          <button
            onClick={() => setActiveSubTab('students')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
              activeSubTab === 'students' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            سجلات الطلاب والشهادات
          </button>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-xs font-semibold flex items-center justify-between ${
          message.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
        }`}>
          <span>{message.text}</span>
          <button onClick={() => setMessage(null)} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>
      )}

      {/* Subtab 1: Stats */}
      {activeSubTab === 'stats' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <span className="text-xs text-slate-500">المسارات النشطة</span>
              <div className="text-2xl font-bold text-slate-900 tabular-nums">{stats?.tracksCount ?? 1}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <span className="text-xs text-slate-500">المراحل التعليمية</span>
              <div className="text-2xl font-bold text-slate-900 tabular-nums">{stats?.stagesCount ?? 9}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <span className="text-xs text-slate-500">إجمالي الدروس</span>
              <div className="text-2xl font-bold text-slate-900 tabular-nums">{stats?.lessonsCount ?? 9}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <span className="text-xs text-slate-500">الطلاب المسجلين</span>
              <div className="text-2xl font-bold text-sky-600 tabular-nums">{stats?.enrollmentsCount ?? 0}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <span className="text-xs text-slate-500">شهادات صادرة</span>
              <div className="text-2xl font-bold text-emerald-600 tabular-nums">{stats?.certificatesIssued ?? 0}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <span className="text-xs text-slate-500">متوسط درجات الاختبار</span>
              <div className="text-2xl font-bold text-amber-600 tabular-nums">{stats?.averageScore ?? 0}%</div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3">
            <h3 className="text-base font-bold text-slate-900">المسار التدريبي الرئيسي المعتمد</h3>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                  <Terminal className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">تعلم Kali Linux والأمن السيبراني من الصفر</h4>
                  <span className="text-xs text-slate-500 font-mono">kali-linux-cybersecurity · 9 مراحل · 48 ساعة</span>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md">
                منشور ونشط للطلاب
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Subtab 2: Curriculum Management */}
      {activeSubTab === 'tracks' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">قائمة المراحل والدروس</h3>
            <button
              onClick={() => {
                setLessonForm({
                  id: '',
                  trackId: 'track_kali_cyber',
                  stageId: 'stage_1_fundamentals',
                  lessonNumber: 1,
                  slug: '',
                  titleAr: '',
                  titleEn: '',
                  durationMinutes: 25,
                  contentAr: '',
                  contentEn: '',
                  isFree: true,
                  isPublished: true,
                  images: []
                });
                setShowImageForm(false);
                setEditingImageId(null);
                setLessonModalOpen(true);
              }}
              className="flex items-center gap-1.5 rounded-xl bg-sky-600 px-4 py-2 text-xs font-bold text-white hover:bg-sky-500 shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>إضافة درس جديد</span>
            </button>
          </div>

          <div className="space-y-4">
            {tracks[0]?.stages?.map((stage: any) => (
              <div key={stage.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
                <div className="flex items-center justify-between bg-slate-50 px-4 py-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-slate-200 text-xs font-bold">
                      {stage.stageNumber}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{stage.titleAr}</h4>
                  </div>
                  <span className="text-xs text-slate-500">{(stage.lessons || []).length} دروس</span>
                </div>

                <div className="divide-y divide-slate-100">
                  {(stage.lessons || []).map((lesson: any) => (
                    <div key={lesson.id} className="flex items-center justify-between p-4 hover:bg-slate-50/50">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-slate-400 font-mono">#{lesson.lessonNumber}</span>
                          <span className="text-sm font-semibold text-slate-900">{lesson.titleAr}</span>
                          {lesson.isFree && (
                            <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-200">مجاني</span>
                          )}
                          {lesson.images && lesson.images.length > 0 && (
                            <span className="inline-flex items-center gap-1 text-[10px] bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded border border-sky-200 font-mono">
                              <ImageIcon className="h-3 w-3" />
                              <span>{lesson.images.length} {lesson.images.length === 1 ? 'صورة' : 'صور'}</span>
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 font-mono mt-0.5 block">{lesson.slug}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setLessonForm({
                              id: lesson.id,
                              trackId: lesson.trackId,
                              stageId: lesson.stageId,
                              lessonNumber: lesson.lessonNumber,
                              slug: lesson.slug,
                              titleAr: lesson.titleAr,
                              titleEn: lesson.titleEn,
                              durationMinutes: lesson.durationMinutes,
                              contentAr: lesson.contentAr,
                              contentEn: lesson.contentEn,
                              isFree: lesson.isFree,
                              isPublished: lesson.isPublished,
                              images: Array.isArray(lesson.images) ? [...lesson.images] : []
                            });
                            setShowImageForm(false);
                            setEditingImageId(null);
                            setLessonModalOpen(true);
                          }}
                          className="p-1.5 text-slate-500 hover:text-sky-600 rounded-md hover:bg-slate-100"
                          title="تعديل"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteLesson(lesson.id)}
                          className="p-1.5 text-slate-500 hover:text-rose-600 rounded-md hover:bg-slate-100"
                          title="حذف"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab 3: Students & Certificates */}
      {activeSubTab === 'students' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">سجلات وإحصائيات الطلاب</h3>
            <button onClick={fetchStudents} className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800">
              <RefreshCw className="h-3.5 w-3.5" />
              <span>تحديث السجلات</span>
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="p-3 text-start">الاسم المعروض</th>
                  <th className="p-3 text-start">البريد الإلكتروني</th>
                  <th className="p-3 text-start">المسارات المنضم لها</th>
                  <th className="p-3 text-start">الدروس المنجزة</th>
                  <th className="p-3 text-start">الشهادات</th>
                  <th className="p-3 text-start">تاريخ الانضمام</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {students.map((st: any) => (
                  <tr key={st.id} className="hover:bg-slate-50/50">
                    <td className="p-3 font-semibold">{st.displayName}</td>
                    <td className="p-3 font-mono text-slate-600">{st.email}</td>
                    <td className="p-3 tabular-nums">{st.enrolledTracks}</td>
                    <td className="p-3 tabular-nums font-semibold text-sky-700">{st.completedLessons}</td>
                    <td className="p-3 tabular-nums font-bold text-emerald-700">{st.earnedCerts}</td>
                    <td className="p-3 text-slate-500">
                      {new Date(st.createdAt).toLocaleDateString('ar-EG')}
                    </td>
                  </tr>
                ))}
                {students.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-400">
                      لا يوجد طلاب مسجلون حتى الآن.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Lesson Edit/Create Modal */}
      {lessonModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
          <div className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {lessonForm.id ? 'تعديل الدرس التعليمي' : 'إضافة درس تعليمي جديد'}
              </h3>
              <button onClick={() => setLessonModalOpen(false)} className="text-slate-400 hover:text-slate-600">✕</button>
            </div>

            <form onSubmit={handleSaveLesson} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">عنوان الدرس (عربي) *</label>
                  <input
                    type="text"
                    value={lessonForm.titleAr}
                    onChange={(e) => setLessonForm({ ...lessonForm, titleAr: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">العنوان بالإنجليزي</label>
                  <input
                    type="text"
                    value={lessonForm.titleEn}
                    onChange={(e) => setLessonForm({ ...lessonForm, titleEn: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">المعرف المختصر (Slug) *</label>
                  <input
                    type="text"
                    value={lessonForm.slug}
                    onChange={(e) => setLessonForm({ ...lessonForm, slug: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 p-2.5 font-mono"
                    placeholder="e.g. bash-basics"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">المدة التقديرية (دقائق)</label>
                  <input
                    type="number"
                    value={lessonForm.durationMinutes}
                    onChange={(e) => setLessonForm({ ...lessonForm, durationMinutes: parseInt(e.target.value, 10) || 15 })}
                    className="w-full rounded-xl border border-slate-300 p-2.5"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">رقم الدرس بالمرحلة</label>
                  <input
                    type="number"
                    value={lessonForm.lessonNumber}
                    onChange={(e) => setLessonForm({ ...lessonForm, lessonNumber: parseInt(e.target.value, 10) || 1 })}
                    className="w-full rounded-xl border border-slate-300 p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-semibold mb-1">محتوى الدرس المفصل (عربي) *</label>
                <textarea
                  rows={8}
                  value={lessonForm.contentAr}
                  onChange={(e) => setLessonForm({ ...lessonForm, contentAr: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 p-3 leading-relaxed font-mono"
                  placeholder="اكتب الشرح التعليمي والمفاهيم والنقاط الجوهرية هنا..."
                  required
                />
              </div>

              {/* Educational Images Management Section */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="h-4 w-4 text-sky-600" />
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">
                      الصور التوضيحية والمخططات البيانية للدرس
                    </span>
                    <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800">
                      {(lessonForm.images || []).length}
                    </span>
                  </div>

                  {!showImageForm && (
                    <button
                      type="button"
                      onClick={() => {
                        setImageForm({
                          id: '',
                          url: '',
                          titleAr: '',
                          titleEn: '',
                          descriptionAr: '',
                          descriptionEn: '',
                          captionAr: '',
                          captionEn: '',
                          altAr: '',
                          altEn: '',
                          order: (lessonForm.images || []).length + 1,
                          position: 'middle'
                        });
                        setEditingImageId(null);
                        setShowImageForm(true);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-700 bg-sky-100/80 hover:bg-sky-200/80 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>إضافة صورة للدرس</span>
                    </button>
                  )}
                </div>

                {/* Sub-form: Add / Edit Image */}
                {showImageForm && (
                  <div className="rounded-xl border border-sky-300 bg-white p-4 shadow-sm space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <span className="font-bold text-slate-900 text-xs">
                        {editingImageId ? 'تعديل بيانات الصورة التوضيحية' : 'إرفاق صورة توضيحية جديدة'}
                      </span>
                      <button
                        type="button"
                        onClick={() => { setShowImageForm(false); setEditingImageId(null); }}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Mode Switcher */}
                    <div className="flex items-center gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setImageInputMode('upload')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                          imageInputMode === 'upload' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>رفع صورة من الجهاز</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setImageInputMode('url')}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                          imageInputMode === 'url' ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        <LinkIcon className="h-3.5 w-3.5" />
                        <span>إدخال مسار أو رابط موثوق</span>
                      </button>
                    </div>

                    {/* File Upload Mode */}
                    {imageInputMode === 'upload' && (
                      <div className="space-y-1">
                        <label className="block text-slate-700 font-semibold text-[11px]">
                          اختر ملف الصورة (JPEG, PNG, WEBP, GIF - الحد الأقصى 10 ميجابايت)
                        </label>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          onChange={handleUploadImageFile}
                          disabled={uploadingImage}
                          className="w-full text-xs text-slate-500 file:me-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100 cursor-pointer"
                        />
                        {uploadingImage && (
                          <p className="text-[11px] text-sky-600 flex items-center gap-1 font-medium">
                            <RefreshCw className="h-3 w-3 animate-spin" />
                            <span>جاري التحقق من الصورة ورفعها بأمان...</span>
                          </p>
                        )}
                      </div>
                    )}

                    {/* URL Input Mode */}
                    {imageInputMode === 'url' && (
                      <div>
                        <label className="block text-slate-700 font-semibold text-[11px] mb-1">
                          رابط أو مسار الصورة الموثوق *
                        </label>
                        <input
                          type="text"
                          value={imageForm.url}
                          onChange={(e) => setImageForm({ ...imageForm, url: e.target.value })}
                          placeholder="/src/assets/images/... أو https://..."
                          className="w-full rounded-xl border border-slate-300 p-2 font-mono text-xs"
                        />
                      </div>
                    )}

                    {/* Live Image Preview Card */}
                    {imageForm.url && (
                      <div className="rounded-xl border border-slate-200 bg-slate-900 p-3 flex flex-col sm:flex-row items-center gap-3">
                        <img
                          src={imageForm.url}
                          alt={imageForm.altAr || 'معاينة'}
                          className="h-24 w-40 object-contain rounded-lg bg-black/40 border border-slate-800"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1 text-slate-200 text-xs space-y-1 text-start">
                          <p className="font-bold text-white">{imageForm.titleAr || 'عنوان الصورة المعروضة'}</p>
                          <p className="text-[11px] text-slate-400 font-mono truncate max-w-sm">{imageForm.url}</p>
                          {imageForm.captionAr && (
                            <p className="text-[10px] text-sky-300 font-mono">تعليق: {imageForm.captionAr}</p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Form Fields: Titles, Alt, Caption, Order, Position */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">عنوان الصورة (عربي) *</label>
                        <input
                          type="text"
                          value={imageForm.titleAr}
                          onChange={(e) => setImageForm({ ...imageForm, titleAr: e.target.value })}
                          placeholder="مثال: مخطط بنية المختبر الافتراضي"
                          className="w-full rounded-xl border border-slate-300 p-2"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">العنوان بالإنجليزي</label>
                        <input
                          type="text"
                          value={imageForm.titleEn || ''}
                          onChange={(e) => setImageForm({ ...imageForm, titleEn: e.target.value })}
                          placeholder="e.g. Isolated Lab Topology"
                          className="w-full rounded-xl border border-slate-300 p-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">النص البديل (alt) لدعم الوصول *</label>
                        <input
                          type="text"
                          value={imageForm.altAr}
                          onChange={(e) => setImageForm({ ...imageForm, altAr: e.target.value })}
                          placeholder="وصف دقيق لمحتوى الصورة لقارئات الشاشة"
                          className="w-full rounded-xl border border-slate-300 p-2"
                        />
                      </div>
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">شرح أو تعليق يظهر أسفل الصورة</label>
                        <input
                          type="text"
                          value={imageForm.captionAr || ''}
                          onChange={(e) => setImageForm({ ...imageForm, captionAr: e.target.value })}
                          placeholder="مثال: شكل 1.1: بنية الشبكة ومستويات الأمان"
                          className="w-full rounded-xl border border-slate-300 p-2"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">موضع الصورة داخل الدرس</label>
                        <select
                          value={imageForm.position || 'middle'}
                          onChange={(e) => setImageForm({ ...imageForm, position: e.target.value as any })}
                          className="w-full rounded-xl border border-slate-300 p-2 bg-white"
                        >
                          <option value="top">أعلى الدرس (تمهيد بصري قبل الشرح)</option>
                          <option value="middle">وسط الشرح (موضع توضيحي رئيسي)</option>
                          <option value="bottom">أسفل الدرس (مع خطوات المختبر والأوامر)</option>
                          <option value="gallery">معرض المخططات والأشكال التكميلية</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-slate-700 font-semibold mb-1">ترتيب الظهور</label>
                        <input
                          type="number"
                          value={imageForm.order}
                          onChange={(e) => setImageForm({ ...imageForm, order: parseInt(e.target.value, 10) || 1 })}
                          className="w-full rounded-xl border border-slate-300 p-2"
                          min={1}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-semibold mb-1">وصف تفصيلي للصورة (اختياري)</label>
                      <textarea
                        rows={2}
                        value={imageForm.descriptionAr || ''}
                        onChange={(e) => setImageForm({ ...imageForm, descriptionAr: e.target.value })}
                        placeholder="شرح إضافي لتوضيح ما تحتويه الصورة من بيانات أو مخرجات..."
                        className="w-full rounded-xl border border-slate-300 p-2 text-xs"
                      />
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => { setShowImageForm(false); setEditingImageId(null); }}
                        className="px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                      >
                        إلغاء
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveImageToLesson}
                        className="px-4 py-1.5 rounded-lg bg-sky-600 text-white font-bold hover:bg-sky-500 shadow-sm"
                      >
                        {editingImageId ? 'تحديث الصورة' : 'إدراج الصورة في الدرس'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Current Lesson Images List */}
                <div className="space-y-2">
                  {(lessonForm.images || []).length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-4 bg-white rounded-xl border border-dashed border-slate-200">
                      لا توجد صور مضافة لهذا الدرس حتى الآن. انقر على «إضافة صورة للدرس» بالأعلى لإرفاق مخططات أو لقطات تعليمية.
                    </p>
                  ) : (
                    (lessonForm.images || []).map((img, idx) => (
                      <div 
                        key={img.id || idx}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/70 text-xs"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={img.url}
                            alt={img.altAr}
                            className="h-12 w-20 object-contain rounded-lg bg-slate-900 border border-slate-700"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-slate-900">{img.titleAr}</span>
                              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 font-mono">
                                #{img.order}
                              </span>
                              <span className="rounded bg-sky-50 px-1.5 py-0.5 text-[10px] font-semibold text-sky-700 border border-sky-100">
                                {img.position === 'top' ? 'أعلى' : img.position === 'bottom' ? 'أسفل' : img.position === 'gallery' ? 'معرض' : 'وسط'}
                              </span>
                            </div>
                            {img.captionAr && (
                              <p className="text-[11px] text-slate-500 mt-0.5">{img.captionAr}</p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleMoveImageOrder(img.id, 'up')}
                            disabled={idx === 0}
                            className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                            title="تحريك لأعلى"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveImageOrder(img.id, 'down')}
                            disabled={idx === (lessonForm.images || []).length - 1}
                            className="p-1 text-slate-400 hover:text-slate-700 disabled:opacity-30"
                            title="تحريك لأسفل"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEditImage(img)}
                            className="p-1 text-slate-500 hover:text-sky-600 rounded"
                            title="تعديل تفاصيل الصورة"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteImageFromLesson(img.id)}
                            className="p-1 text-slate-500 hover:text-rose-600 rounded"
                            title="حذف الصورة"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lessonForm.isFree}
                    onChange={(e) => setLessonForm({ ...lessonForm, isFree: e.target.checked })}
                    className="rounded text-sky-600"
                  />
                  <span>متاح للمعاينة المجانية</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={lessonForm.isPublished}
                    onChange={(e) => setLessonForm({ ...lessonForm, isPublished: e.target.checked })}
                    className="rounded text-sky-600"
                  />
                  <span>منشور ونشط</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setLessonModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  disabled={savingLesson}
                  className="px-5 py-2 rounded-xl bg-sky-600 text-white font-bold hover:bg-sky-500 disabled:opacity-50"
                >
                  {savingLesson ? 'جاري الحفظ...' : 'حفظ الدرس'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
