export type UserType = 'adult' | 'parent';

export interface User {
  id: string;
  name: string;
  email: string;
  userType: UserType;
  avatarIndex: number;
  createdAt: string;
}

export interface Child {
  id: string;
  name: string;
  age: number;
  avatarIndex: number;
  languageAge?: number;
  currentPathId?: string;
  assessmentCompleted: boolean;
  createdAt: string;
}

export type AssessmentType = 'language_receptive' | 'language_expressive' | 'articulation' | 'phonology' | 'fluency' | 'voice' | 'hearing' | 'pragmatics';

export interface AssessmentModule {
  id: AssessmentType;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  icon: string;
  color: string;
  questions: AssessmentQuestion[];
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  category: string;
  ageGroup: number;
  options: AssessmentOption[];
}

export interface AssessmentOption {
  id: string;
  text: string;
  score: number;
  imageUrl?: string;
}

export interface AssessmentResult {
  id: string;
  childId?: string;
  userId: string;
  moduleId?: string;
  assessmentType: AssessmentType;
  score: number;
  categoryScores: { [key: string]: number };
  recommendations: string;
  completedAt: string;
  clinicalData?: string;
}

export interface TherapyPath {
  id: string;
  nameAr: string;
  nameEn: string;
  description: string;
  category: 'delay' | 'articulation' | 'speech' | 'hearing' | 'expression';
  icon: string;
  color: string;
  levels: TherapyLevel[];
}

export interface TherapyLevel {
  id: string;
  pathId: string;
  level: number;
  nameAr: string;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  levelId: string;
  type: 'letter' | 'word' | 'sentence' | 'picture' | 'audio';
  letter?: string;
  word?: string;
  imageUrl?: string;
  audioUrl?: string;
  imageCategory?: string;
  instruction: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: number;
}

export interface ExerciseProgress {
  id: string;
  exerciseId: string;
  childId?: string;
  userId: string;
  completed: boolean;
  score: number;
  attempts: number;
  lastAttemptAt: string;
}

export interface LevelProgress {
  id: string;
  levelId: string;
  childId?: string;
  userId: string;
  completedExercises: number;
  totalExercises: number;
  startedAt: string;
  completedAt?: string;
}

export interface Consultant {
  id: string;
  name: string;
  title: string;
  description?: string;
  specialties?: string[];
  bio: string;
  image?: string;
  avatarUrl?: string;
  rating: number;
  reviews?: number;
  reviewCount?: number;
  price?: number;
  pricePerSession?: number;
  availability?: string[];
  availableSlots?: TimeSlot[];
}

export interface TimeSlot {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

export interface Session {
  id: string;
  consultantId: string;
  userId: string;
  childId?: string;
  slotId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  rating?: number;
  report?: string;
  notes?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: 'reminder' | 'session' | 'achievement' | 'general';
  read: boolean;
  createdAt: string;
}

export type ArabicLetter = {
  letter: string;
  name: string;
  position: 'initial' | 'medial' | 'final' | 'isolated';
  exampleWord: string;
  exampleWordMeaning: string;
};

export const ARABIC_LETTERS: ArabicLetter[] = [
  { letter: 'ا', name: 'ألف', position: 'isolated', exampleWord: 'أسد', exampleWordMeaning: 'Lion' },
  { letter: 'ب', name: 'باء', position: 'isolated', exampleWord: 'بطة', exampleWordMeaning: 'Duck' },
  { letter: 'ت', name: 'تاء', position: 'isolated', exampleWord: 'تفاحة', exampleWordMeaning: 'Apple' },
  { letter: 'ث', name: 'ثاء', position: 'isolated', exampleWord: 'ثعلب', exampleWordMeaning: 'Fox' },
  { letter: 'ج', name: 'جيم', position: 'isolated', exampleWord: 'جمل', exampleWordMeaning: 'Camel' },
  { letter: 'ح', name: 'حاء', position: 'isolated', exampleWord: 'حصان', exampleWordMeaning: 'Horse' },
  { letter: 'خ', name: 'خاء', position: 'isolated', exampleWord: 'خروف', exampleWordMeaning: 'Sheep' },
  { letter: 'د', name: 'دال', position: 'isolated', exampleWord: 'ديك', exampleWordMeaning: 'Rooster' },
  { letter: 'ذ', name: 'ذال', position: 'isolated', exampleWord: 'ذئب', exampleWordMeaning: 'Wolf' },
  { letter: 'ر', name: 'راء', position: 'isolated', exampleWord: 'رمان', exampleWordMeaning: 'Pomegranate' },
  { letter: 'ز', name: 'زاي', position: 'isolated', exampleWord: 'زهرة', exampleWordMeaning: 'Flower' },
  { letter: 'س', name: 'سين', position: 'isolated', exampleWord: 'سمكة', exampleWordMeaning: 'Fish' },
  { letter: 'ش', name: 'شين', position: 'isolated', exampleWord: 'شمس', exampleWordMeaning: 'Sun' },
  { letter: 'ص', name: 'صاد', position: 'isolated', exampleWord: 'صقر', exampleWordMeaning: 'Falcon' },
  { letter: 'ض', name: 'ضاد', position: 'isolated', exampleWord: 'ضفدع', exampleWordMeaning: 'Frog' },
  { letter: 'ط', name: 'طاء', position: 'isolated', exampleWord: 'طائر', exampleWordMeaning: 'Bird' },
  { letter: 'ظ', name: 'ظاء', position: 'isolated', exampleWord: 'ظبي', exampleWordMeaning: 'Gazelle' },
  { letter: 'ع', name: 'عين', position: 'isolated', exampleWord: 'عنب', exampleWordMeaning: 'Grapes' },
  { letter: 'غ', name: 'غين', position: 'isolated', exampleWord: 'غزال', exampleWordMeaning: 'Deer' },
  { letter: 'ف', name: 'فاء', position: 'isolated', exampleWord: 'فيل', exampleWordMeaning: 'Elephant' },
  { letter: 'ق', name: 'قاف', position: 'isolated', exampleWord: 'قطة', exampleWordMeaning: 'Cat' },
  { letter: 'ك', name: 'كاف', position: 'isolated', exampleWord: 'كلب', exampleWordMeaning: 'Dog' },
  { letter: 'ل', name: 'لام', position: 'isolated', exampleWord: 'ليمون', exampleWordMeaning: 'Lemon' },
  { letter: 'م', name: 'ميم', position: 'isolated', exampleWord: 'موز', exampleWordMeaning: 'Banana' },
  { letter: 'ن', name: 'نون', position: 'isolated', exampleWord: 'نحلة', exampleWordMeaning: 'Bee' },
  { letter: 'هـ', name: 'هاء', position: 'isolated', exampleWord: 'هدهد', exampleWordMeaning: 'Hoopoe' },
  { letter: 'و', name: 'واو', position: 'isolated', exampleWord: 'وردة', exampleWordMeaning: 'Rose' },
  { letter: 'ي', name: 'ياء', position: 'isolated', exampleWord: 'يد', exampleWordMeaning: 'Hand' },
];

export const AVATARS = [
  { id: 0, color: '#FF6B9D', icon: 'smile' },
  { id: 1, color: '#4ECDC4', icon: 'star' },
  { id: 2, color: '#FFD93D', icon: 'sun' },
  { id: 3, color: '#6BCB77', icon: 'heart' },
  { id: 4, color: '#9B59B6', icon: 'moon' },
  { id: 5, color: '#3498DB', icon: 'cloud' },
  { id: 6, color: '#E74C3C', icon: 'zap' },
  { id: 7, color: '#1ABC9C', icon: 'award' },
];
