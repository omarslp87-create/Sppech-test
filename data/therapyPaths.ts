import type { TherapyPath, Consultant } from '@/types';
import { ARABIC_LETTERS } from '@/types';

// Extensive exercise library for all therapy paths
export const THERAPY_PATHS: TherapyPath[] = [
  // ========== ARTICULATION/LISP THERAPY (علاج اللدغات) ==========
  {
    id: 'lisp',
    nameAr: 'علاج اللدغات والتشويه',
    nameEn: 'Articulation & Lisp Therapy',
    description: 'تمارين متقدمة لعلاج تشويه الحروف والنطق غير الصحيح',
    category: 'articulation',
    icon: 'message-circle',
    color: '#FF6B9D',
    levels: [
      {
        id: 'lisp_l1',
        pathId: 'lisp',
        level: 1,
        nameAr: 'حروف سهلة',
        exercises: [
          { id: 'lisp_l1_e1', levelId: 'lisp_l1', type: 'letter', letter: 'ا', word: 'ابراهيم', instruction: 'انطق حرف الالف مع كلمة', difficulty: 'easy', duration: 30, imageCategory: 'letters' },
          { id: 'lisp_l1_e2', levelId: 'lisp_l1', type: 'letter', letter: 'م', word: 'ماء', instruction: 'انطق حرف الميم بوضوح', difficulty: 'easy', duration: 30, imageCategory: 'letters' },
          { id: 'lisp_l1_e3', levelId: 'lisp_l1', type: 'letter', letter: 'ن', word: 'نعم', instruction: 'انطق حرف النون', difficulty: 'easy', duration: 30, imageCategory: 'letters' },
          { id: 'lisp_l1_e4', levelId: 'lisp_l1', type: 'letter', letter: 'ب', word: 'بيت', instruction: 'انطق حرف الباء', difficulty: 'easy', duration: 30, imageCategory: 'letters' },
          { id: 'lisp_l1_e5', levelId: 'lisp_l1', type: 'letter', letter: 'ل', word: 'لسان', instruction: 'انطق حرف اللام بشكل صحيح', difficulty: 'medium', duration: 30, imageCategory: 'letters' },
        ],
      },
      {
        id: 'lisp_l2',
        pathId: 'lisp',
        level: 2,
        nameAr: 'حروف متقدمة',
        exercises: [
          { id: 'lisp_l2_e1', levelId: 'lisp_l2', type: 'letter', letter: 'س', word: 'سمع', instruction: 'انطق السين بدقة - من الأسنان', difficulty: 'medium', duration: 35, imageCategory: 'letters' },
          { id: 'lisp_l2_e2', levelId: 'lisp_l2', type: 'letter', letter: 'ش', word: 'شمس', instruction: 'انطق الشين مع تقريب الشفاه', difficulty: 'medium', duration: 35, imageCategory: 'letters' },
          { id: 'lisp_l2_e3', levelId: 'lisp_l2', type: 'letter', letter: 'ث', word: 'ثوب', instruction: 'ضع اللسان بين الأسنان - انطق الثاء', difficulty: 'medium', duration: 35, imageCategory: 'letters' },
          { id: 'lisp_l2_e4', levelId: 'lisp_l2', type: 'letter', letter: 'ذ', word: 'ذهب', instruction: 'انطق الذال بوضوح', difficulty: 'medium', duration: 35, imageCategory: 'letters' },
          { id: 'lisp_l2_e5', levelId: 'lisp_l2', type: 'letter', letter: 'ز', word: 'زيت', instruction: 'انطق الزاي بدقة', difficulty: 'medium', duration: 35, imageCategory: 'letters' },
        ],
      },
      {
        id: 'lisp_l3',
        pathId: 'lisp',
        level: 3,
        nameAr: 'حروف معقدة',
        exercises: [
          { id: 'lisp_l3_e1', levelId: 'lisp_l3', type: 'letter', letter: 'ر', word: 'رمان', instruction: 'انطق الراء مع اهتزاز اللسان قليلاً', difficulty: 'hard', duration: 40, imageCategory: 'letters' },
          { id: 'lisp_l3_e2', levelId: 'lisp_l3', type: 'letter', letter: 'غ', word: 'غرب', instruction: 'انطق الغين من الحلق', difficulty: 'hard', duration: 40, imageCategory: 'letters' },
          { id: 'lisp_l3_e3', levelId: 'lisp_l3', type: 'letter', letter: 'خ', word: 'خبز', instruction: 'انطق الخاء من الحلق مثل الغين', difficulty: 'hard', duration: 40, imageCategory: 'letters' },
          { id: 'lisp_l3_e4', levelId: 'lisp_l3', type: 'letter', letter: 'ح', word: 'حب', instruction: 'انطق الحاء من الحلق برفق', difficulty: 'hard', duration: 40, imageCategory: 'letters' },
          { id: 'lisp_l3_e5', levelId: 'lisp_l3', type: 'letter', letter: 'ع', word: 'عنب', instruction: 'انطق العين من الحلق', difficulty: 'hard', duration: 40, imageCategory: 'letters' },
        ],
      },
      {
        id: 'lisp_l4',
        pathId: 'lisp',
        level: 4,
        nameAr: 'كلمات وجمل',
        exercises: [
          { id: 'lisp_l4_e1', levelId: 'lisp_l4', type: 'picture', word: 'أنا أحب النطق', instruction: 'انطق الجملة بوضوح وببطء', difficulty: 'hard', duration: 45, imageCategory: 'speech' },
          { id: 'lisp_l4_e2', levelId: 'lisp_l4', type: 'picture', word: 'السمع والنطق مهمان', instruction: 'كرر الجملة ثلاث مرات', difficulty: 'hard', duration: 45, imageCategory: 'speech' },
          { id: 'lisp_l4_e3', levelId: 'lisp_l4', type: 'picture', word: 'أنا أتعلم النطق الصحيح', instruction: 'اقرأ الجملة ببطء', difficulty: 'hard', duration: 45, imageCategory: 'speech' },
          { id: 'lisp_l4_e4', levelId: 'lisp_l4', type: 'picture', word: 'أسرتي تساعدني', instruction: 'انطق مع أهلك', difficulty: 'hard', duration: 45, imageCategory: 'speech' },
        ],
      },
    ],
  },

  // ========== LANGUAGE DELAY THERAPY (التأخر اللغوي) ==========
  {
    id: 'delay',
    nameAr: 'علاج التأخر اللغوي',
    nameEn: 'Language Delay Therapy',
    description: 'تمارين شاملة لتحسين المفردات والفهم والتعبير اللغوي',
    category: 'delay',
    icon: 'book-open',
    color: '#4ECDC4',
    levels: [
      {
        id: 'delay_l1',
        pathId: 'delay',
        level: 1,
        nameAr: 'الكلمات الأولى (6 أشهر - سنة)',
        exercises: [
          { id: 'delay_l1_e1', levelId: 'delay_l1', type: 'picture', word: 'ماما', instruction: 'من تراه؟ قل ماما', difficulty: 'easy', duration: 20, imageCategory: 'family' },
          { id: 'delay_l1_e2', levelId: 'delay_l1', type: 'picture', word: 'بابا', instruction: 'من هذا؟ قل بابا', difficulty: 'easy', duration: 20, imageCategory: 'family' },
          { id: 'delay_l1_e3', levelId: 'delay_l1', type: 'picture', word: 'ماء', instruction: 'ماذا تريد؟ ماء', difficulty: 'easy', duration: 20, imageCategory: 'objects' },
          { id: 'delay_l1_e4', levelId: 'delay_l1', type: 'picture', word: 'طعام', instruction: 'ما هذا؟ طعام', difficulty: 'easy', duration: 20, imageCategory: 'food' },
          { id: 'delay_l1_e5', levelId: 'delay_l1', type: 'picture', word: 'كرة', instruction: 'ما هذا؟ كرة', difficulty: 'easy', duration: 20, imageCategory: 'toys' },
        ],
      },
      {
        id: 'delay_l2',
        pathId: 'delay',
        level: 2,
        nameAr: 'الحيوانات (12-18 شهر)',
        exercises: [
          { id: 'delay_l2_e1', levelId: 'delay_l2', type: 'picture', word: 'قطة', instruction: 'ما صوت القطة؟', difficulty: 'easy', duration: 25, imageCategory: 'animals' },
          { id: 'delay_l2_e2', levelId: 'delay_l2', type: 'picture', word: 'كلب', instruction: 'ما صوت الكلب؟ الجو', difficulty: 'easy', duration: 25, imageCategory: 'animals' },
          { id: 'delay_l2_e3', levelId: 'delay_l2', type: 'picture', word: 'طائر', instruction: 'ما صوت الطائر؟', difficulty: 'easy', duration: 25, imageCategory: 'animals' },
          { id: 'delay_l2_e4', levelId: 'delay_l2', type: 'picture', word: 'سمكة', instruction: 'أين تعيش السمكة؟', difficulty: 'medium', duration: 25, imageCategory: 'animals' },
          { id: 'delay_l2_e5', levelId: 'delay_l2', type: 'picture', word: 'أسد', instruction: 'ما صوت الأسد؟', difficulty: 'medium', duration: 25, imageCategory: 'animals' },
          { id: 'delay_l2_e6', levelId: 'delay_l2', type: 'picture', word: 'بطة', instruction: 'ما صوت البطة؟', difficulty: 'medium', duration: 25, imageCategory: 'animals' },
        ],
      },
      {
        id: 'delay_l3',
        pathId: 'delay',
        level: 3,
        nameAr: 'الألوان والأشكال (18-24 شهر)',
        exercises: [
          { id: 'delay_l3_e1', levelId: 'delay_l3', type: 'picture', word: 'أحمر', instruction: 'ما لون هذا؟', difficulty: 'easy', duration: 20, imageCategory: 'colors' },
          { id: 'delay_l3_e2', levelId: 'delay_l3', type: 'picture', word: 'أزرق', instruction: 'ما لون هذا؟', difficulty: 'easy', duration: 20, imageCategory: 'colors' },
          { id: 'delay_l3_e3', levelId: 'delay_l3', type: 'picture', word: 'أخضر', instruction: 'ما لون هذا؟', difficulty: 'easy', duration: 20, imageCategory: 'colors' },
          { id: 'delay_l3_e4', levelId: 'delay_l3', type: 'picture', word: 'أصفر', instruction: 'ما لون هذا؟', difficulty: 'medium', duration: 20, imageCategory: 'colors' },
          { id: 'delay_l3_e5', levelId: 'delay_l3', type: 'picture', word: 'دائرة', instruction: 'ما اسم هذا الشكل؟', difficulty: 'medium', duration: 20, imageCategory: 'shapes' },
          { id: 'delay_l3_e6', levelId: 'delay_l3', type: 'picture', word: 'مربع', instruction: 'ما اسم هذا الشكل؟', difficulty: 'medium', duration: 20, imageCategory: 'shapes' },
        ],
      },
      {
        id: 'delay_l4',
        pathId: 'delay',
        level: 4,
        nameAr: 'أجزاء الجسم (2-3 سنوات)',
        exercises: [
          { id: 'delay_l4_e1', levelId: 'delay_l4', type: 'picture', word: 'رأس', instruction: 'أين رأسك؟', difficulty: 'easy', duration: 25, imageCategory: 'body' },
          { id: 'delay_l4_e2', levelId: 'delay_l4', type: 'picture', word: 'عيون', instruction: 'أين عيناك؟', difficulty: 'easy', duration: 25, imageCategory: 'body' },
          { id: 'delay_l4_e3', levelId: 'delay_l4', type: 'picture', word: 'أنف', instruction: 'أين أنفك؟', difficulty: 'easy', duration: 25, imageCategory: 'body' },
          { id: 'delay_l4_e4', levelId: 'delay_l4', type: 'picture', word: 'يد', instruction: 'أين يدك؟', difficulty: 'medium', duration: 25, imageCategory: 'body' },
          { id: 'delay_l4_e5', levelId: 'delay_l4', type: 'picture', word: 'قدم', instruction: 'أين قدمك؟', difficulty: 'medium', duration: 25, imageCategory: 'body' },
          { id: 'delay_l4_e6', levelId: 'delay_l4', type: 'picture', word: 'أذن', instruction: 'أين أذنك؟', difficulty: 'medium', duration: 25, imageCategory: 'body' },
        ],
      },
      {
        id: 'delay_l5',
        pathId: 'delay',
        level: 5,
        nameAr: 'الأطعمة والمشروبات (2.5-3.5 سنوات)',
        exercises: [
          { id: 'delay_l5_e1', levelId: 'delay_l5', type: 'picture', word: 'تمر', instruction: 'هل تحب التمر؟', difficulty: 'easy', duration: 25, imageCategory: 'food' },
          { id: 'delay_l5_e2', levelId: 'delay_l5', type: 'picture', word: 'تفاح', instruction: 'هذا تفاح', difficulty: 'easy', duration: 25, imageCategory: 'food' },
          { id: 'delay_l5_e3', levelId: 'delay_l5', type: 'picture', word: 'عصير', instruction: 'هل تريد عصير؟', difficulty: 'easy', duration: 25, imageCategory: 'drinks' },
          { id: 'delay_l5_e4', levelId: 'delay_l5', type: 'picture', word: 'حليب', instruction: 'الحليب مفيد جداً', difficulty: 'medium', duration: 25, imageCategory: 'drinks' },
          { id: 'delay_l5_e5', levelId: 'delay_l5', type: 'picture', word: 'خبز', instruction: 'نأكل الخبز كل يوم', difficulty: 'medium', duration: 25, imageCategory: 'food' },
          { id: 'delay_l5_e6', levelId: 'delay_l5', type: 'picture', word: 'جبن', instruction: 'الجبن لذيذ', difficulty: 'medium', duration: 25, imageCategory: 'food' },
        ],
      },
    ],
  },

  // ========== HEARING REHABILITATION (التأهيل السمعي) ==========
  {
    id: 'hearing',
    nameAr: 'التأهيل السمعي واللغوي',
    nameEn: 'Hearing Rehabilitation',
    description: 'تمارين متخصصة للأطفال الصم وضعاف السمع',
    category: 'hearing',
    icon: 'headphones',
    color: '#FFD93D',
    levels: [
      {
        id: 'hearing_l1',
        pathId: 'hearing',
        level: 1,
        nameAr: 'التعرف على الأصوات (مستوى 1)',
        exercises: [
          { id: 'hearing_l1_e1', levelId: 'hearing_l1', type: 'audio', word: 'صوت عالي', instruction: 'استمع للصوت العالي وقل ها', difficulty: 'easy', duration: 30, imageCategory: 'sounds' },
          { id: 'hearing_l1_e2', levelId: 'hearing_l1', type: 'audio', word: 'صوت منخفض', instruction: 'استمع للصوت المنخفض وقل آه', difficulty: 'easy', duration: 30, imageCategory: 'sounds' },
          { id: 'hearing_l1_e3', levelId: 'hearing_l1', type: 'audio', word: 'صفير', instruction: 'استمع للصفير وكرره', difficulty: 'medium', duration: 30, imageCategory: 'sounds' },
          { id: 'hearing_l1_e4', levelId: 'hearing_l1', type: 'audio', word: 'طرق', instruction: 'استمع لصوت الطرق', difficulty: 'medium', duration: 30, imageCategory: 'sounds' },
        ],
      },
      {
        id: 'hearing_l2',
        pathId: 'hearing',
        level: 2,
        nameAr: 'تمييز الأصوات المختلفة',
        exercises: [
          { id: 'hearing_l2_e1', levelId: 'hearing_l2', type: 'audio', word: 'ا', instruction: 'استمع وكرر صوت الالف', difficulty: 'easy', duration: 35, imageCategory: 'letters' },
          { id: 'hearing_l2_e2', levelId: 'hearing_l2', type: 'audio', word: 'ي', instruction: 'استمع وكرر صوت الياء', difficulty: 'easy', duration: 35, imageCategory: 'letters' },
          { id: 'hearing_l2_e3', levelId: 'hearing_l2', type: 'audio', word: 'و', instruction: 'استمع وكرر صوت الواو', difficulty: 'easy', duration: 35, imageCategory: 'letters' },
          { id: 'hearing_l2_e4', levelId: 'hearing_l2', type: 'audio', word: 'بابا', instruction: 'استمع وكرر كلمة بابا', difficulty: 'medium', duration: 35, imageCategory: 'words' },
          { id: 'hearing_l2_e5', levelId: 'hearing_l2', type: 'audio', word: 'ماما', instruction: 'استمع وكرر كلمة ماما', difficulty: 'medium', duration: 35, imageCategory: 'words' },
        ],
      },
      {
        id: 'hearing_l3',
        pathId: 'hearing',
        level: 3,
        nameAr: 'الكلمات الأساسية',
        exercises: [
          { id: 'hearing_l3_e1', levelId: 'hearing_l3', type: 'audio', word: 'ماء', instruction: 'استمع وأشر للصورة: ماء', difficulty: 'medium', duration: 40, imageCategory: 'objects' },
          { id: 'hearing_l3_e2', levelId: 'hearing_l3', type: 'audio', word: 'طعام', instruction: 'استمع وأشر للصورة: طعام', difficulty: 'medium', duration: 40, imageCategory: 'food' },
          { id: 'hearing_l3_e3', levelId: 'hearing_l3', type: 'audio', word: 'كرة', instruction: 'استمع وأشر للصورة: كرة', difficulty: 'medium', duration: 40, imageCategory: 'toys' },
          { id: 'hearing_l3_e4', levelId: 'hearing_l3', type: 'audio', word: 'حذاء', instruction: 'استمع وأشر للصورة: حذاء', difficulty: 'hard', duration: 40, imageCategory: 'clothes' },
        ],
      },
      {
        id: 'hearing_l4',
        pathId: 'hearing',
        level: 4,
        nameAr: 'فهم الجمل البسيطة',
        exercises: [
          { id: 'hearing_l4_e1', levelId: 'hearing_l4', type: 'audio', word: 'أين الماء؟', instruction: 'استمع واشرح الأمر', difficulty: 'hard', duration: 45, imageCategory: 'comprehension' },
          { id: 'hearing_l4_e2', levelId: 'hearing_l4', type: 'audio', word: 'خذ الكرة', instruction: 'استمع واتبع الأمر', difficulty: 'hard', duration: 45, imageCategory: 'comprehension' },
          { id: 'hearing_l4_e3', levelId: 'hearing_l4', type: 'audio', word: 'هل تريد طعام؟', instruction: 'استمع وأجب نعم أو لا', difficulty: 'hard', duration: 45, imageCategory: 'comprehension' },
        ],
      },
    ],
  },

  // ========== EXPRESSIVE LANGUAGE THERAPY (التعبير اللغوي) ==========
  {
    id: 'expression',
    nameAr: 'تنمية التعبير اللغوي',
    nameEn: 'Expressive Language Therapy',
    description: 'تمارين لتحسين القدرة على التعبير والحوار',
    category: 'expression',
    icon: 'mic',
    color: '#6BCB77',
    levels: [
      {
        id: 'expr_l1',
        pathId: 'expression',
        level: 1,
        nameAr: 'التعبير عن الاحتياجات',
        exercises: [
          { id: 'expr_l1_e1', levelId: 'expr_l1', type: 'picture', word: 'أنا جوعان', instruction: 'كيف تقول أنك جوعان؟', difficulty: 'easy', duration: 30, imageCategory: 'feelings' },
          { id: 'expr_l1_e2', levelId: 'expr_l1', type: 'picture', word: 'أنا عطشان', instruction: 'كيف تقول أنك عطشان؟', difficulty: 'easy', duration: 30, imageCategory: 'feelings' },
          { id: 'expr_l1_e3', levelId: 'expr_l1', type: 'picture', word: 'أنا تعبان', instruction: 'كيف تقول أنك متعب؟', difficulty: 'medium', duration: 30, imageCategory: 'feelings' },
          { id: 'expr_l1_e4', levelId: 'expr_l1', type: 'picture', word: 'أنا أريد اللعب', instruction: 'عبر عن رغبتك في اللعب', difficulty: 'medium', duration: 30, imageCategory: 'activities' },
        ],
      },
      {
        id: 'expr_l2',
        pathId: 'expression',
        level: 2,
        nameAr: 'وصف الأشياء',
        exercises: [
          { id: 'expr_l2_e1', levelId: 'expr_l2', type: 'picture', word: 'هذا أحمر', instruction: 'صف اللون والشيء', difficulty: 'medium', duration: 35, imageCategory: 'objects' },
          { id: 'expr_l2_e2', levelId: 'expr_l2', type: 'picture', word: 'الكرة كبيرة', instruction: 'وصف حجم الكرة', difficulty: 'medium', duration: 35, imageCategory: 'objects' },
          { id: 'expr_l2_e3', levelId: 'expr_l2', type: 'picture', word: 'القطة جميلة', instruction: 'وصف الحيوان بصفة', difficulty: 'medium', duration: 35, imageCategory: 'animals' },
          { id: 'expr_l2_e4', levelId: 'expr_l2', type: 'picture', word: 'التفاح حلو وأحمر', instruction: 'وصف الطعام بعدة صفات', difficulty: 'hard', duration: 35, imageCategory: 'food' },
        ],
      },
      {
        id: 'expr_l3',
        pathId: 'expression',
        level: 3,
        nameAr: 'الحوار والأسئلة',
        exercises: [
          { id: 'expr_l3_e1', levelId: 'expr_l3', type: 'picture', word: 'ما اسمك؟', instruction: 'أجب على السؤال: ما اسمك؟', difficulty: 'medium', duration: 40, imageCategory: 'conversation' },
          { id: 'expr_l3_e2', levelId: 'expr_l3', type: 'picture', word: 'كم سنك؟', instruction: 'أجب عن عمرك', difficulty: 'medium', duration: 40, imageCategory: 'conversation' },
          { id: 'expr_l3_e3', levelId: 'expr_l3', type: 'picture', word: 'أين تعيش؟', instruction: 'أجب: أنا أعيش في...', difficulty: 'hard', duration: 40, imageCategory: 'conversation' },
          { id: 'expr_l3_e4', levelId: 'expr_l3', type: 'picture', word: 'ماذا تحب؟', instruction: 'أجب عن هواياتك', difficulty: 'hard', duration: 40, imageCategory: 'conversation' },
        ],
      },
    ],
  },
];

// Consultants
export const CONSULTANTS: Consultant[] = [
  {
    id: 'c1',
    name: 'أ.د. سارة الأحمد',
    title: 'أخصائية نطق وتخاطب',
    description: 'متخصصة في علاج النطق والأطفال',
    image: 'https://via.placeholder.com/200?text=Dr+Sarah',
    rating: 4.8,
    reviews: 125,
    price: 100,
    availability: ['Monday', 'Tuesday', 'Wednesday'],
    bio: 'خبرة 15 سنة في مجال النطق والتخاطب',
  },
  {
    id: 'c2',
    name: 'د. محمود علي',
    title: 'أخصائي سمعيات',
    description: 'متخصص في التأهيل السمعي',
    image: 'https://via.placeholder.com/200?text=Dr+Mahmoud',
    rating: 4.9,
    reviews: 98,
    price: 120,
    availability: ['Tuesday', 'Thursday', 'Friday'],
    bio: 'خبرة في تأهيل الأطفال الصم وضعاف السمع',
  },
  {
    id: 'c3',
    name: 'أ. فاطمة محمد',
    title: 'أخصائية لغة عربية تطبيقية',
    description: 'متخصصة في التأخر اللغوي',
    image: 'https://via.placeholder.com/200?text=Fatima',
    rating: 4.7,
    reviews: 156,
    price: 80,
    availability: ['Monday', 'Wednesday', 'Saturday'],
    bio: 'متخصصة في علاج التأخر اللغوي والتعبير',
  },
];

export function getPathById(pathId: string): TherapyPath | undefined {
  return THERAPY_PATHS.find(p => p.id === pathId);
}

export function getLevelById(pathId: string, levelId: string): TherapyLevel | undefined {
  const path = getPathById(pathId);
  return path?.levels.find(l => l.id === levelId);
}

const CATEGORY_IMAGES: { [key: string]: any } = {
  letters: require('../assets/exercise-images/professional_arabic_letters_therapy_cards.png'),
  animals: require('../assets/exercise-images/professional_animal_therapy_flashcards.png'),
  food: require('../assets/exercise-images/professional_food_therapy_flashcards.png'),
  body: require('../assets/exercise-images/professional_body_parts_therapy_cards.png'),
  colors: require('../assets/exercise-images/professional_color_therapy_flashcards.png'),
  shapes: require('../assets/exercise-images/professional_shapes_therapy_flashcards.png'),
  family: require('../assets/exercise-images/professional_family_therapy_flashcards.png'),
  objects: require('../assets/exercise-images/professional_household_objects_therapy_cards.png'),
  toys: require('../assets/exercise-images/professional_household_objects_therapy_cards.png'),
  drinks: require('../assets/exercise-images/professional_food_therapy_flashcards.png'),
  clothes: require('../assets/exercise-images/professional_household_objects_therapy_cards.png'),
  speech: require('../assets/exercise-images/professional_family_therapy_flashcards.png'),
  comprehension: require('../assets/exercise-images/professional_shapes_therapy_flashcards.png'),
  conversation: require('../assets/exercise-images/professional_family_therapy_flashcards.png'),
  feelings: require('../assets/exercise-images/professional_shapes_therapy_flashcards.png'),
  activities: require('../assets/exercise-images/professional_animal_therapy_flashcards.png'),
  sounds: require('../assets/exercise-images/professional_shapes_therapy_flashcards.png'),
  words: require('../assets/exercise-images/professional_animal_therapy_flashcards.png'),
};

export function getCategoryImage(category: string): any {
  return CATEGORY_IMAGES[category] || CATEGORY_IMAGES.objects;
}
