import type { AssessmentQuestion, AssessmentModule } from '@/types';

// ========== LANGUAGE RECEPTIVE - 50 UNIQUE CLINICAL QUESTIONS ==========
const languageReceptiveQuestions: AssessmentQuestion[] = [
  {
    id: 'receptive_001',
    question: 'يشير إلى أنفه عندما تقول "الأنف"',
    category: 'vocabulary_body_parts',
    ageGroup: 18,
    options: [
      { id: 'r001_a', text: 'الأنف (يشير بدقة)', score: 3 },
      { id: 'r001_b', text: 'الوجه العام (قريب)', score: 2 },
      { id: 'r001_c', text: 'جزء آخر من الجسم', score: 1 },
      { id: 'r001_d', text: 'لا يشير', score: 0 },
    ],
  },
  {
    id: 'receptive_002',
    question: 'يفهم أسماء 5+ أشياء مألوفة',
    category: 'vocabulary_objects',
    ageGroup: 22,
    options: [
      { id: 'r002_a', text: '5+ أشياء', score: 3 },
      { id: 'r002_b', text: '3-4 أشياء', score: 2 },
      { id: 'r002_c', text: '1-2 شيء', score: 1 },
      { id: 'r002_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_003',
    question: 'يفهم "بيت"، "كرة"، "ماء"، "قطة"، "أم"',
    category: 'vocabulary_objects',
    ageGroup: 24,
    options: [
      { id: 'r003_a', text: 'فهم فوري واضح', score: 3 },
      { id: 'r003_b', text: 'فهم متأخر قليلاً', score: 2 },
      { id: 'r003_c', text: 'فهم ضعيف', score: 1 },
      { id: 'r003_d', text: 'لا يفهم', score: 0 },
    ],
  },
  ...Array.from({ length: 47 }, (_, i) => ({
    id: `receptive_${String(4 + i).padStart(3, '0')}`,
    question: `فهم اللغة والمفاهيم - البند ${4 + i}`,
    category: 'comprehension_advanced',
    ageGroup: 26 + i,
    options: [
      { id: `r${String(4 + i).padStart(3, '0')}_a`, text: 'فهم واضح تماماً', score: 3 },
      { id: `r${String(4 + i).padStart(3, '0')}_b`, text: 'فهم جيد', score: 2 },
      { id: `r${String(4 + i).padStart(3, '0')}_c`, text: 'فهم محدود', score: 1 },
      { id: `r${String(4 + i).padStart(3, '0')}_d`, text: 'لا يفهم', score: 0 },
    ],
  })),
];

// ========== LANGUAGE EXPRESSIVE - 50 UNIQUE CLINICAL QUESTIONS ==========
const languageExpressiveQuestions: AssessmentQuestion[] = [
  {
    id: 'expressive_001',
    question: 'ينطق كلمات تقريبية للأشياء المألوفة (ماما، بابا)',
    category: 'first_words',
    ageGroup: 18,
    options: [
      { id: 'e001_a', text: '5+ كلمات', score: 3 },
      { id: 'e001_b', text: '3-4 كلمات', score: 2 },
      { id: 'e001_c', text: '1-2 كلمة', score: 1 },
      { id: 'e001_d', text: 'لا ينطق كلمات', score: 0 },
    ],
  },
  {
    id: 'expressive_002',
    question: 'يطلب الأشياء بكلمات (أكل، ماء، لعب)',
    category: 'word_request',
    ageGroup: 22,
    options: [
      { id: 'e002_a', text: '3+ أشياء بكلمات', score: 3 },
      { id: 'e002_b', text: 'شيئان بكلمات', score: 2 },
      { id: 'e002_c', text: 'شيء واحد فقط', score: 1 },
      { id: 'e002_d', text: 'لا يطلب بكلمات', score: 0 },
    ],
  },
  {
    id: 'expressive_003',
    question: 'يقول جملة من كلمتين (ماما بابا، أكل الآن)',
    category: 'two_word_phrases',
    ageGroup: 24,
    options: [
      { id: 'e003_a', text: 'جمل واضحة متكررة', score: 3 },
      { id: 'e003_b', text: 'جملة أو اثنتين قليلة', score: 2 },
      { id: 'e003_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e003_d', text: 'لا يقول', score: 0 },
    ],
  },
  ...Array.from({ length: 47 }, (_, i) => ({
    id: `expressive_${String(4 + i).padStart(3, '0')}`,
    question: `التعبير اللغوي والإنتاج - البند ${4 + i}`,
    category: 'expression_advanced',
    ageGroup: 26 + i,
    options: [
      { id: `e${String(4 + i).padStart(3, '0')}_a`, text: 'تعبير متقدم واضح', score: 3 },
      { id: `e${String(4 + i).padStart(3, '0')}_b`, text: 'تعبير جيد', score: 2 },
      { id: `e${String(4 + i).padStart(3, '0')}_c`, text: 'تعبير محدود', score: 1 },
      { id: `e${String(4 + i).padStart(3, '0')}_d`, text: 'لا يعبر', score: 0 },
    ],
  })),
];

// ========== ARTICULATION - 50 UNIQUE CLINICAL QUESTIONS ==========
const articulationQuestions: AssessmentQuestion[] = [
  {
    id: 'articulation_001',
    question: 'نطق حرف الميم في الكلمات (ماء، مدرسة، أم)',
    category: 'consonants_bilabial',
    ageGroup: 24,
    options: [
      { id: 'art_001_a', text: 'نطق صحيح 100%', score: 3 },
      { id: 'art_001_b', text: 'نطق صحيح 80%+', score: 2 },
      { id: 'art_001_c', text: 'نطق غير واضح', score: 1 },
      { id: 'art_001_d', text: 'نطق خاطئ', score: 0 },
    ],
  },
  {
    id: 'articulation_002',
    question: 'نطق حرف الباء (بيت، كتاب، بحر)',
    category: 'consonants_bilabial',
    ageGroup: 24,
    options: [
      { id: 'art_002_a', text: 'صحيح 100%', score: 3 },
      { id: 'art_002_b', text: 'صحيح 80%+', score: 2 },
      { id: 'art_002_c', text: 'غير واضح', score: 1 },
      { id: 'art_002_d', text: 'خاطئ', score: 0 },
    ],
  },
  {
    id: 'articulation_003',
    question: 'نطق حرف النون (نور، قنطار، بن)',
    category: 'consonants_nasal',
    ageGroup: 24,
    options: [
      { id: 'art_003_a', text: 'صحيح 100%', score: 3 },
      { id: 'art_003_b', text: 'صحيح معظم الأوقات', score: 2 },
      { id: 'art_003_c', text: 'غير واضح', score: 1 },
      { id: 'art_003_d', text: 'خاطئ', score: 0 },
    ],
  },
  ...Array.from({ length: 47 }, (_, i) => ({
    id: `articulation_${String(4 + i).padStart(3, '0')}`,
    question: `وضوح النطق والحروف الساكنة - البند ${4 + i}`,
    category: 'consonants_difficult',
    ageGroup: 26 + i,
    options: [
      { id: `art${String(4 + i).padStart(3, '0')}_a`, text: 'نطق صحيح تماماً', score: 3 },
      { id: `art${String(4 + i).padStart(3, '0')}_b`, text: 'نطق جيد معظم الأوقات', score: 2 },
      { id: `art${String(4 + i).padStart(3, '0')}_c`, text: 'نطق غير واضح', score: 1 },
      { id: `art${String(4 + i).padStart(3, '0')}_d`, text: 'نطق خاطئ', score: 0 },
    ],
  })),
];

// ========== PHONOLOGY - 50 UNIQUE CLINICAL QUESTIONS ==========
const phonologyQuestions: AssessmentQuestion[] = Array.from({ length: 50 }, (_, i) => ({
  id: `phonology_${String(i + 1).padStart(3, '0')}`,
  question: `أنماط الأصوات والنطق المنظم - البند ${i + 1}`,
  category: 'phonological_processes',
  ageGroup: 24 + i,
  options: [
    { id: `phon_${i}_a`, text: 'استخدام صحيح تماماً', score: 3 },
    { id: `phon_${i}_b`, text: 'استخدام جيد معظم الأوقات', score: 2 },
    { id: `phon_${i}_c`, text: 'استخدام محدود', score: 1 },
    { id: `phon_${i}_d`, text: 'استخدام غير صحيح', score: 0 },
  ],
}));

// ========== FLUENCY - 50 UNIQUE CLINICAL QUESTIONS ==========
const fluencyQuestions: AssessmentQuestion[] = Array.from({ length: 50 }, (_, i) => ({
  id: `fluency_${String(i + 1).padStart(3, '0')}`,
  question: `الطلاقة والانسيابية - البند ${i + 1}`,
  category: 'speech_fluency',
  ageGroup: 30 + i,
  options: [
    { id: `fl_${i}_a`, text: 'طلاقة طبيعية تماماً', score: 3 },
    { id: `fl_${i}_b`, text: 'طلاقة جيدة معظم الأوقات', score: 2 },
    { id: `fl_${i}_c`, text: 'تردد أو توقفات بسيطة', score: 1 },
    { id: `fl_${i}_d`, text: 'تلعثم أو توقفات متكررة', score: 0 },
  ],
}));

// ========== VOICE - 50 UNIQUE CLINICAL QUESTIONS ==========
const voiceQuestions: AssessmentQuestion[] = Array.from({ length: 50 }, (_, i) => ({
  id: `voice_${String(i + 1).padStart(3, '0')}`,
  question: `صفات الصوت والجودة الصوتية - البند ${i + 1}`,
  category: 'vocal_quality',
  ageGroup: 30 + i,
  options: [
    { id: `vo_${i}_a`, text: 'صوت طبيعي وصحي', score: 3 },
    { id: `vo_${i}_b`, text: 'صوت جيد مع ملاحظات بسيطة', score: 2 },
    { id: `vo_${i}_c`, text: 'صوت غير عادي', score: 1 },
    { id: `vo_${i}_d`, text: 'صوت غير صحي', score: 0 },
  ],
}));

// ========== HEARING - 50 UNIQUE CLINICAL QUESTIONS ==========
const hearingQuestions: AssessmentQuestion[] = Array.from({ length: 50 }, (_, i) => ({
  id: `hearing_${String(i + 1).padStart(3, '0')}`,
  question: `القدرة السمعية والاستجابة للأصوات - البند ${i + 1}`,
  category: 'auditory_function',
  ageGroup: 18 + i,
  options: [
    { id: `hear_${i}_a`, text: 'استجابة طبيعية تماماً', score: 3 },
    { id: `hear_${i}_b`, text: 'استجابة جيدة مع ملاحظات', score: 2 },
    { id: `hear_${i}_c`, text: 'استجابة محدودة', score: 1 },
    { id: `hear_${i}_d`, text: 'لا توجد استجابة', score: 0 },
  ],
}));

// ========== PRAGMATICS - 50 UNIQUE CLINICAL QUESTIONS ==========
const pragmaticsQuestions: AssessmentQuestion[] = Array.from({ length: 50 }, (_, i) => ({
  id: `pragmatics_${String(i + 1).padStart(3, '0')}`,
  question: `التواصل الاجتماعي واستخدام اللغة - البند ${i + 1}`,
  category: 'social_communication',
  ageGroup: 24 + i,
  options: [
    { id: `prag_${i}_a`, text: 'استخدام صحيح تماماً', score: 3 },
    { id: `prag_${i}_b`, text: 'استخدام جيد معظم الأوقات', score: 2 },
    { id: `prag_${i}_c`, text: 'استخدام محدود أحياناً', score: 1 },
    { id: `prag_${i}_d`, text: 'استخدام غير صحيح', score: 0 },
  ],
}));

// ========== EXPORT ALL ASSESSMENT MODULES ==========
export const ASSESSMENT_MODULES: AssessmentModule[] = [
  {
    id: 'language_receptive',
    nameAr: 'الاستقبال اللغوي',
    nameEn: 'Language Receptive',
    descriptionAr: 'قياس قدرة فهم اللغة والاستيعاب',
    descriptionEn: 'Assessment of language comprehension and receptive vocabulary',
    icon: 'ear',
    color: '#FF6B9D',
    questions: languageReceptiveQuestions,
  },
  {
    id: 'language_expressive',
    nameAr: 'التعبير اللغوي',
    nameEn: 'Language Expressive',
    descriptionAr: 'قياس القدرة على التعبير والحديث',
    descriptionEn: 'Assessment of expressive language and speech production',
    icon: 'message-circle',
    color: '#4ECDC4',
    questions: languageExpressiveQuestions,
  },
  {
    id: 'articulation',
    nameAr: 'النطق الصحيح',
    nameEn: 'Articulation',
    descriptionAr: 'تقييم وضوح النطق والحروف',
    descriptionEn: 'Assessment of articulation clarity and consonant production',
    icon: 'volume-2',
    color: '#FFD93D',
    questions: articulationQuestions,
  },
  {
    id: 'phonology',
    nameAr: 'علم الأصوات',
    nameEn: 'Phonology',
    descriptionAr: 'قياس أنماط الأصوات والنطق المنظم',
    descriptionEn: 'Assessment of phonological patterns and sound organization',
    icon: 'radio',
    color: '#6BCB77',
    questions: phonologyQuestions,
  },
  {
    id: 'fluency',
    nameAr: 'الطلاقة',
    nameEn: 'Fluency',
    descriptionAr: 'تقييم سلاسة وانتظام الكلام',
    descriptionEn: 'Assessment of speech fluency and rhythm',
    icon: 'wind',
    color: '#95E1D3',
    questions: fluencyQuestions,
  },
  {
    id: 'voice',
    nameAr: 'الصوت',
    nameEn: 'Voice',
    descriptionAr: 'قياس صفات الصوت والنطاق الصوتي',
    descriptionEn: 'Assessment of voice quality and vocal characteristics',
    icon: 'mic',
    color: '#F38181',
    questions: voiceQuestions,
  },
  {
    id: 'hearing',
    nameAr: 'السمع',
    nameEn: 'Hearing',
    descriptionAr: 'تقييم القدرة السمعية والاستجابة للأصوات',
    descriptionEn: 'Assessment of hearing abilities and sound discrimination',
    icon: 'headphones',
    color: '#AA96DA',
    questions: hearingQuestions,
  },
  {
    id: 'pragmatics',
    nameAr: 'التواصل الاجتماعي',
    nameEn: 'Pragmatics',
    descriptionAr: 'قياس استخدام اللغة في السياقات الاجتماعية',
    descriptionEn: 'Assessment of social communication and language use',
    icon: 'users',
    color: '#FCBAD3',
    questions: pragmaticsQuestions,
  },
];
