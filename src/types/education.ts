export interface LinuxCommand {
  command: string;
  descriptionAr: string;
  descriptionEn: string;
  syntax?: string;
  example?: string;
  safetyNote?: string;
}

export interface PracticalProject {
  titleAr: string;
  titleEn: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedHours: number;
  objectiveAr: string;
  objectiveEn: string;
  labEnvironment: {
    targetSystem: string;
    hypervisor: string;
    networkScope: string;
    warningAr: string;
    warningEn: string;
  };
  requirements: string[];
  steps: {
    stepNumber: number;
    titleAr: string;
    titleEn: string;
    instructionsAr: string;
    instructionsEn: string;
    command?: string;
    expectedOutput?: string;
  }[];
  expectedResultAr: string;
  expectedResultEn: string;
}

export interface LessonAttachment {
  name: string;
  url: string;
  type: 'pdf' | 'zip' | 'script' | 'notes';
  size: string;
}

export interface QuizOption {
  id: string;
  textAr: string;
  textEn: string;
}

export interface QuizQuestion {
  id: string;
  questionAr: string;
  questionEn: string;
  options: QuizOption[];
  correctOptionId: string;
  explanationAr: string;
  explanationEn: string;
  points: number;
}

export interface EduAssessment {
  id: string;
  stageId?: string;
  trackId: string;
  lessonId?: string;
  titleAr: string;
  titleEn: string;
  descAr?: string;
  descEn?: string;
  passingScore: number; // e.g. 70
  timeLimitMinutes?: number;
  isFinal: boolean;
  questions: QuizQuestion[];
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface LessonImage {
  id: string;
  url: string;
  titleAr: string;
  titleEn?: string;
  descriptionAr?: string;
  descriptionEn?: string;
  captionAr?: string;
  captionEn?: string;
  altAr: string;
  altEn?: string;
  order: number;
  position?: 'top' | 'middle' | 'bottom' | 'inline' | 'gallery';
}

export type StageAnimationType = 
  | 'cia-triad'
  | 'vm-setup'
  | 'permissions'
  | 'tcp-handshake'
  | 'python-socket'
  | 'packet-sniffer'
  | 'pentest-lifecycle'
  | 'firewall-defense'
  | 'capstone-audit';

export interface EduLesson {
  id: string;
  stageId: string;
  trackId: string;
  lessonNumber: number;
  slug: string;
  titleAr: string;
  titleEn: string;
  durationMinutes: number;
  contentAr: string;
  contentEn: string;
  videoUrl?: string;
  attachments?: LessonAttachment[];
  linuxCommands?: LinuxCommand[];
  practicalProject?: PracticalProject;
  images?: LessonImage[];
  animationType?: StageAnimationType;
  assessmentId?: string;
  assessment?: EduAssessment;
  isFree: boolean;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EduStage {
  id: string;
  trackId: string;
  stageNumber: number;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  icon: string;
  imageUrl?: string;
  animationType?: StageAnimationType;
  interactiveConceptTitleAr?: string;
  interactiveConceptDescAr?: string;
  isPublished: boolean;
  lessons?: EduLesson[];
  assessmentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EduTrack {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
  shortDescAr: string;
  shortDescEn: string;
  fullDescAr: string;
  fullDescEn: string;
  icon: string;
  bannerUrl: string;
  badgeUrl?: string;
  level: string; // 'beginner' | 'intermediate' | 'advanced' | 'all_levels'
  estimatedHours: number;
  isPublished: boolean;
  sortOrder: number;
  stages?: EduStage[];
  createdAt: string;
  updatedAt: string;
  totalLessons?: number;
  totalDurationMinutes?: number;
}

export interface EduEnrollment {
  id: string;
  userId: string;
  trackId: string;
  enrolledAt: string;
  lastAccessedAt: string;
  status: 'IN_PROGRESS' | 'COMPLETED';
  completedAt?: string;
}

export interface EduLessonProgress {
  id: string;
  userId: string;
  trackId: string;
  stageId: string;
  lessonId: string;
  isCompleted: boolean;
  completedAt?: string;
  lastStudiedAt: string;
  notes?: string;
}

export interface EduAssessmentAttempt {
  id: string;
  assessmentId: string;
  userId: string;
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  answers: Record<string, string>; // questionId -> optionId
  attemptedAt: string;
}

export interface EduCertificate {
  id: string;
  certificateCode: string;
  userId: string;
  trackId: string;
  studentName: string;
  trackTitleAr: string;
  trackTitleEn: string;
  issuedAt: string;
  finalScore: number;
  verificationUrl: string;
}

export interface UserTrackProgressSummary {
  enrolled: boolean;
  totalLessons: number;
  completedLessons: number;
  progressPercentage: number;
  lastLessonId?: string;
  lastLessonSlug?: string;
  lastStageId?: string;
  stageProgress: Record<string, { total: number; completed: number; percentage: number }>;
  lessonStatus: Record<string, boolean>; // lessonId -> isCompleted
  certificate?: EduCertificate | null;
  passedFinalExam?: boolean;
  examScore?: number;
}
