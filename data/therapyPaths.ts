import type { TherapyPath, Consultant } from '@/types';
import { ARABIC_LETTERS } from '@/types';

export const THERAPY_PATHS: TherapyPath[] = [
  {
    id: 'articulation',
    nameAr: 'علاج النطق والحروف',
    nameEn: 'Articulation Therapy',
    description: 'تمارين لتحسين نطق الحروف العربية بشكل صحيح',
    category: 'articulation',
    icon: 'message-circle',
    color: '#FF6B9D',
    levels: [
      {
        id: 'art_l1',
        pathId: 'articulation',
        level: 1,
        nameAr: 'الحروف الأساسية',
        exercises: ARABIC_LETTERS.slice(0, 7).map((letter, index) => ({
          id: `art_l1_e${index + 1}`,
          levelId: 'art_l1',
          type: 'letter',
          letter: letter.letter,
          word: letter.exampleWord,
          instruction: `انطق حرف ${letter.name} ثم كلمة "${letter.exampleWord}"`,
          difficulty: 'easy',
          duration: 30,
        })),
      },
      {
        id: 'art_l2',
        pathId: 'articulation',
        level: 2,
        nameAr: 'الحروف المتوسطة',
        exercises: ARABIC_LETTERS.slice(7, 14).map((letter, index) => ({
          id: `art_l2_e${index + 1}`,
          levelId: 'art_l2',
          type: 'letter',
          letter: letter.letter,
          word: letter.exampleWord,
          instruction: `انطق حرف ${letter.name} ثم كلمة "${letter.exampleWord}"`,
          difficulty: 'medium',
          duration: 30,
        })),
      },
      {
        id: 'art_l3',
        pathId: 'articulation',
        level: 3,
        nameAr: 'الحروف المتقدمة',
        exercises: ARABIC_LETTERS.slice(14, 21).map((letter, index) => ({
          id: `art_l3_e${index + 1}`,
          levelId: 'art_l3',
          type: 'letter',
          letter: letter.letter,
          word: letter.exampleWord,
          instruction: `انطق حرف ${letter.name} ثم كلمة "${letter.exampleWord}"`,
          difficulty: 'medium',
          duration: 30,
        })),
      },
      {
        id: 'art_l4',
        pathId: 'articulation',
        level: 4,
        nameAr: 'الحروف الصعبة',
        exercises: ARABIC_LETTERS.slice(21).map((letter, index) => ({
          id: `art_l4_e${index + 1}`,
          levelId: 'art_l4',
          type: 'letter',
          letter: letter.letter,
          word: letter.exampleWord,
          instruction: `انطق حرف ${letter.name} ثم كلمة "${letter.exampleWord}"`,
          difficulty: 'hard',
          duration: 30,
        })),
      },
    ],
  },
  {
    id: 'delay',
    nameAr: 'علاج التأخر اللغوي',
    nameEn: 'Language Delay Therapy',
    description: 'تمارين لتحسين المفردات والفهم اللغوي',
    category: 'delay',
    icon: 'book-open',
    color: '#4ECDC4',
    levels: [
      {
        id: 'delay_l1',
        pathId: 'delay',
        level: 1,
        nameAr: 'الكلمات الأولى',
        exercises: [
          { id: 'delay_l1_e1', levelId: 'delay_l1', type: 'picture', word: 'ماما', instruction: 'انظر للصورة وقل "ماما"', difficulty: 'easy', duration: 20 },
          { id: 'delay_l1_e2', levelId: 'delay_l1', type: 'picture', word: 'بابا', instruction: 'انظر للصورة وقل "بابا"', difficulty: 'easy', duration: 20 },
          { id: 'delay_l1_e3', levelId: 'delay_l1', type: 'picture', word: 'ماء', instruction: 'انظر للصورة وقل "ماء"', difficulty: 'easy', duration: 20 },
          { id: 'delay_l1_e4', levelId: 'delay_l1', type: 'picture', word: 'طعام', instruction: 'انظر للصورة وقل "طعام"', difficulty: 'easy', duration: 20 },
          { id: 'delay_l1_e5', levelId: 'delay_l1', type: 'picture', word: 'كرة', instruction: 'انظر للصورة وقل "كرة"', difficulty: 'easy', duration: 20 },
        ],
      },
      {
        id: 'delay_l2',
        pathId: 'delay',
        level: 2,
        nameAr: 'الحيوانات',
        exercises: [
          { id: 'delay_l2_e1', levelId: 'delay_l2', type: 'picture', word: 'قطة', instruction: 'ما اسم هذا الحيوان؟', difficulty: 'easy', duration: 25 },
          { id: 'delay_l2_e2', levelId: 'delay_l2', type: 'picture', word: 'كلب', instruction: 'ما اسم هذا الحيوان؟', difficulty: 'easy', duration: 25 },
          { id: 'delay_l2_e3', levelId: 'delay_l2', type: 'picture', word: 'طائر', instruction: 'ما اسم هذا الحيوان؟', difficulty: 'easy', duration: 25 },
          { id: 'delay_l2_e4', levelId: 'delay_l2', type: 'picture', word: 'سمكة', instruction: 'ما اسم هذا الحيوان؟', difficulty: 'medium', duration: 25 },
          { id: 'delay_l2_e5', levelId: 'delay_l2', type: 'picture', word: 'فراشة', instruction: 'ما اسم هذا الحيوان؟', difficulty: 'medium', duration: 25 },
        ],
      },
      {
        id: 'delay_l3',
        pathId: 'delay',
        level: 3,
        nameAr: 'الألوان والأشكال',
        exercises: [
          { id: 'delay_l3_e1', levelId: 'delay_l3', type: 'picture', word: 'أحمر', instruction: 'ما لون هذا؟', difficulty: 'easy', duration: 20 },
          { id: 'delay_l3_e2', levelId: 'delay_l3', type: 'picture', word: 'أزرق', instruction: 'ما لون هذا؟', difficulty: 'easy', duration: 20 },
          { id: 'delay_l3_e3', levelId: 'delay_l3', type: 'picture', word: 'دائرة', instruction: 'ما اسم هذا الشكل؟', difficulty: 'medium', duration: 20 },
          { id: 'delay_l3_e4', levelId: 'delay_l3', type: 'picture', word: 'مربع', instruction: 'ما اسم هذا الشكل؟', difficulty: 'medium', duration: 20 },
          { id: 'delay_l3_e5', levelId: 'delay_l3', type: 'picture', word: 'مثلث', instruction: 'ما اسم هذا الشكل؟', difficulty: 'medium', duration: 20 },
        ],
      },
      {
        id: 'delay_l4',
        pathId: 'delay',
        level: 4,
        nameAr: 'الجمل البسيطة',
        exercises: [
          { id: 'delay_l4_e1', levelId: 'delay_l4', type: 'sentence', word: 'أريد ماء', instruction: 'قل: "أريد ماء"', difficulty: 'medium', duration: 30 },
          { id: 'delay_l4_e2', levelId: 'delay_l4', type: 'sentence', word: 'أنا جوعان', instruction: 'قل: "أنا جوعان"', difficulty: 'medium', duration: 30 },
          { id: 'delay_l4_e3', levelId: 'delay_l4', type: 'sentence', word: 'هذا كتاب', instruction: 'قل: "هذا كتاب"', difficulty: 'medium', duration: 30 },
          { id: 'delay_l4_e4', levelId: 'delay_l4', type: 'sentence', word: 'أحب اللعب', instruction: 'قل: "أحب اللعب"', difficulty: 'hard', duration: 30 },
          { id: 'delay_l4_e5', levelId: 'delay_l4', type: 'sentence', word: 'شكراً لك', instruction: 'قل: "شكراً لك"', difficulty: 'easy', duration: 30 },
        ],
      },
    ],
  },
  {
    id: 'expression',
    nameAr: 'علاج التعبير اللغوي',
    nameEn: 'Expression Therapy',
    description: 'تمارين لتحسين القدرة على التعبير والتواصل',
    category: 'speech',
    icon: 'mic',
    color: '#FFD93D',
    levels: [
      {
        id: 'exp_l1',
        pathId: 'expression',
        level: 1,
        nameAr: 'التعبير عن المشاعر',
        exercises: [
          { id: 'exp_l1_e1', levelId: 'exp_l1', type: 'picture', word: 'سعيد', instruction: 'كيف يشعر هذا الطفل؟', difficulty: 'easy', duration: 25 },
          { id: 'exp_l1_e2', levelId: 'exp_l1', type: 'picture', word: 'حزين', instruction: 'كيف يشعر هذا الطفل؟', difficulty: 'easy', duration: 25 },
          { id: 'exp_l1_e3', levelId: 'exp_l1', type: 'picture', word: 'غاضب', instruction: 'كيف يشعر هذا الطفل؟', difficulty: 'medium', duration: 25 },
          { id: 'exp_l1_e4', levelId: 'exp_l1', type: 'picture', word: 'خائف', instruction: 'كيف يشعر هذا الطفل؟', difficulty: 'medium', duration: 25 },
          { id: 'exp_l1_e5', levelId: 'exp_l1', type: 'picture', word: 'متفاجئ', instruction: 'كيف يشعر هذا الطفل؟', difficulty: 'hard', duration: 25 },
        ],
      },
      {
        id: 'exp_l2',
        pathId: 'expression',
        level: 2,
        nameAr: 'وصف الأفعال',
        exercises: [
          { id: 'exp_l2_e1', levelId: 'exp_l2', type: 'picture', word: 'يأكل', instruction: 'ماذا يفعل؟', difficulty: 'easy', duration: 25 },
          { id: 'exp_l2_e2', levelId: 'exp_l2', type: 'picture', word: 'يشرب', instruction: 'ماذا يفعل؟', difficulty: 'easy', duration: 25 },
          { id: 'exp_l2_e3', levelId: 'exp_l2', type: 'picture', word: 'يلعب', instruction: 'ماذا يفعل؟', difficulty: 'easy', duration: 25 },
          { id: 'exp_l2_e4', levelId: 'exp_l2', type: 'picture', word: 'ينام', instruction: 'ماذا يفعل؟', difficulty: 'easy', duration: 25 },
          { id: 'exp_l2_e5', levelId: 'exp_l2', type: 'picture', word: 'يقرأ', instruction: 'ماذا يفعل؟', difficulty: 'medium', duration: 25 },
        ],
      },
      {
        id: 'exp_l3',
        pathId: 'expression',
        level: 3,
        nameAr: 'سرد القصص',
        exercises: [
          { id: 'exp_l3_e1', levelId: 'exp_l3', type: 'picture', word: 'قصة الصباح', instruction: 'احكِ ماذا يحدث في الصورة', difficulty: 'medium', duration: 45 },
          { id: 'exp_l3_e2', levelId: 'exp_l3', type: 'picture', word: 'قصة الحديقة', instruction: 'احكِ ماذا يحدث في الصورة', difficulty: 'medium', duration: 45 },
          { id: 'exp_l3_e3', levelId: 'exp_l3', type: 'picture', word: 'قصة المدرسة', instruction: 'احكِ ماذا يحدث في الصورة', difficulty: 'hard', duration: 45 },
        ],
      },
    ],
  },
];

export const CONSULTANTS: Consultant[] = [
  {
    id: 'cons1',
    name: 'د. سارة الأحمد',
    title: 'أخصائية نطق ولغة',
    specialties: ['التأخر اللغوي', 'اضطرابات النطق', 'التوحد'],
    bio: 'خبرة أكثر من 10 سنوات في علاج اضطرابات النطق واللغة لدى الأطفال. حاصلة على الماجستير في علاج النطق من جامعة الملك سعود.',
    rating: 4.9,
    reviewCount: 127,
    pricePerSession: 200,
    availableSlots: [
      { id: 'slot1', date: '2025-12-01', startTime: '10:00', endTime: '11:00', isBooked: false },
      { id: 'slot2', date: '2025-12-01', startTime: '14:00', endTime: '15:00', isBooked: false },
      { id: 'slot3', date: '2025-12-02', startTime: '09:00', endTime: '10:00', isBooked: false },
      { id: 'slot4', date: '2025-12-02', startTime: '16:00', endTime: '17:00', isBooked: false },
    ],
  },
  {
    id: 'cons2',
    name: 'أ. محمد العتيبي',
    title: 'أخصائي نطق ولغة',
    specialties: ['التلعثم', 'اللثغة', 'صعوبات البلع'],
    bio: 'متخصص في علاج التلعثم واضطرابات الطلاقة. خبرة 8 سنوات في العمل مع الأطفال والبالغين.',
    rating: 4.7,
    reviewCount: 89,
    pricePerSession: 180,
    availableSlots: [
      { id: 'slot5', date: '2025-12-01', startTime: '11:00', endTime: '12:00', isBooked: false },
      { id: 'slot6', date: '2025-12-03', startTime: '10:00', endTime: '11:00', isBooked: false },
      { id: 'slot7', date: '2025-12-03', startTime: '15:00', endTime: '16:00', isBooked: false },
    ],
  },
  {
    id: 'cons3',
    name: 'د. نورة السالم',
    title: 'استشارية نطق ولغة',
    specialties: ['التأخر اللغوي', 'التوحد', 'صعوبات التعلم'],
    bio: 'دكتوراه في علوم التواصل. متخصصة في التدخل المبكر للأطفال ذوي التأخر اللغوي.',
    rating: 4.8,
    reviewCount: 156,
    pricePerSession: 250,
    availableSlots: [
      { id: 'slot8', date: '2025-12-02', startTime: '13:00', endTime: '14:00', isBooked: false },
      { id: 'slot9', date: '2025-12-04', startTime: '10:00', endTime: '11:00', isBooked: false },
      { id: 'slot10', date: '2025-12-04', startTime: '14:00', endTime: '15:00', isBooked: false },
    ],
  },
];

export function getPathById(pathId: string): TherapyPath | undefined {
  return THERAPY_PATHS.find(p => p.id === pathId);
}

export function getLevelById(pathId: string, levelId: string) {
  const path = getPathById(pathId);
  return path?.levels.find(l => l.id === levelId);
}

export function getConsultantById(consultantId: string): Consultant | undefined {
  return CONSULTANTS.find(c => c.id === consultantId);
}
