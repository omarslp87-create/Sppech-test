import type { AssessmentQuestion, AssessmentModule } from '@/types';

// PROFESSIONAL STANDARDIZED SPEECH & LANGUAGE THERAPY CLINICAL ASSESSMENTS
// Based on clinical protocols used by speech-language pathologists

// ========== LANGUAGE RECEPTIVE ASSESSMENT ==========
const LANGUAGE_RECEPTIVE_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'lang_rv_1',
    question: 'هل يشير الطفل إلى أجزاء الجسم عند السؤال (الرأس، الأنف، الأذن)؟',
    category: 'receptive_vocabulary',
    ageGroup: 18,
    options: [
      { id: 'lang_rv_1_a', text: 'نعم، جميع الأجزاء بدقة', score: 3 },
      { id: 'lang_rv_1_b', text: 'معظم الأجزاء', score: 2 },
      { id: 'lang_rv_1_c', text: 'بعض الأجزاء', score: 1 },
      { id: 'lang_rv_1_d', text: 'لا يشير', score: 0 },
    ],
  },
  {
    id: 'lang_rv_2',
    question: 'هل يفهم ويستجيب لأسماء الأشياء المألوفة (كرة، كلب، ماء)؟',
    category: 'receptive_vocabulary',
    ageGroup: 18,
    options: [
      { id: 'lang_rv_2_a', text: 'يفهم 10+ أشياء', score: 3 },
      { id: 'lang_rv_2_b', text: 'يفهم 5-9 أشياء', score: 2 },
      { id: 'lang_rv_2_c', text: 'يفهم 1-4 أشياء', score: 1 },
      { id: 'lang_rv_2_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'lang_rv_3',
    question: 'هل يفهم الأفعال البسيطة (قف، اجلس، امسك)؟',
    category: 'receptive_vocabulary',
    ageGroup: 24,
    options: [
      { id: 'lang_rv_3_a', text: 'يفهم 5+ أفعال', score: 3 },
      { id: 'lang_rv_3_b', text: 'يفهم 3-4 أفعال', score: 2 },
      { id: 'lang_rv_3_c', text: 'يفهم 1-2 فعل', score: 1 },
      { id: 'lang_rv_3_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'lang_rv_4',
    question: 'هل يفهم الصفات البسيطة (كبير، صغير، ساخن، بارد)؟',
    category: 'receptive_vocabulary',
    ageGroup: 30,
    options: [
      { id: 'lang_rv_4_a', text: 'يفهم 4+ صفات', score: 3 },
      { id: 'lang_rv_4_b', text: 'يفهم 2-3 صفات', score: 2 },
      { id: 'lang_rv_4_c', text: 'يفهم 1 صفة', score: 1 },
      { id: 'lang_rv_4_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'lang_rv_5',
    question: 'هل يفهم التعليمات من خطوتين (خذ الكتاب وضعه على الطاولة)؟',
    category: 'comprehension',
    ageGroup: 36,
    options: [
      { id: 'lang_rv_5_a', text: 'نعم، من 3+ خطوات', score: 3 },
      { id: 'lang_rv_5_b', text: 'من خطوتين', score: 2 },
      { id: 'lang_rv_5_c', text: 'خطوة واحدة فقط', score: 1 },
      { id: 'lang_rv_5_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'lang_rv_6',
    question: 'هل يفهم المفاهيم المكانية (في، على، تحت، بجانب)؟',
    category: 'comprehension',
    ageGroup: 30,
    options: [
      { id: 'lang_rv_6_a', text: 'يفهم 4+ مفاهيم', score: 3 },
      { id: 'lang_rv_6_b', text: 'يفهم 2-3 مفاهيم', score: 2 },
      { id: 'lang_rv_6_c', text: 'يفهم 1 مفهوم', score: 1 },
      { id: 'lang_rv_6_d', text: 'لا يفهم', score: 0 },
    ],
  },
];

// ========== LANGUAGE EXPRESSIVE ASSESSMENT ==========
const LANGUAGE_EXPRESSIVE_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'lang_ev_1',
    question: 'كم كلمة ذات معنى ينطقها الطفل تقريباً؟',
    category: 'expressive_vocabulary',
    ageGroup: 18,
    options: [
      { id: 'lang_ev_1_a', text: '50+ كلمة', score: 3 },
      { id: 'lang_ev_1_b', text: '20-49 كلمة', score: 2 },
      { id: 'lang_ev_1_c', text: '5-19 كلمة', score: 1 },
      { id: 'lang_ev_1_d', text: 'أقل من 5 كلمات', score: 0 },
    ],
  },
  {
    id: 'lang_ev_2',
    question: 'هل يستخدم الكلمات للتعبير عن الاحتياجات (ماء، ماما، لا)؟',
    category: 'expressive_vocabulary',
    ageGroup: 24,
    options: [
      { id: 'lang_ev_2_a', text: 'يستخدم 10+ كلمات للتعبير', score: 3 },
      { id: 'lang_ev_2_b', text: 'يستخدم 5-9 كلمات', score: 2 },
      { id: 'lang_ev_2_c', text: 'يستخدم 1-4 كلمات', score: 1 },
      { id: 'lang_ev_2_d', text: 'لا يستخدم كلمات', score: 0 },
    ],
  },
  {
    id: 'lang_ev_3',
    question: 'هل يستخدم جملاً من كلمتين (ماما قاعدة، بابا ذاهب)؟',
    category: 'syntax',
    ageGroup: 24,
    options: [
      { id: 'lang_ev_3_a', text: 'نعم، جمل من 3+ كلمات', score: 3 },
      { id: 'lang_ev_3_b', text: 'جمل من كلمتين فقط', score: 2 },
      { id: 'lang_ev_3_c', text: 'أحياناً كلمتين', score: 1 },
      { id: 'lang_ev_3_d', text: 'كلمات مفردة فقط', score: 0 },
    ],
  },
  {
    id: 'lang_ev_4',
    question: 'هل يستخدم صيغة الجمع (كتب، تفاحات، أطفال)؟',
    category: 'syntax',
    ageGroup: 36,
    options: [
      { id: 'lang_ev_4_a', text: 'نعم، بشكل صحيح', score: 3 },
      { id: 'lang_ev_4_b', text: 'أحياناً بشكل صحيح', score: 2 },
      { id: 'lang_ev_4_c', text: 'نادراً بشكل صحيح', score: 1 },
      { id: 'lang_ev_4_d', text: 'لا يستخدم الجمع', score: 0 },
    ],
  },
  {
    id: 'lang_ev_5',
    question: 'هل يستطيع سرد قصة بسيطة أو حدث حصل معه؟',
    category: 'expression',
    ageGroup: 48,
    options: [
      { id: 'lang_ev_5_a', text: 'نعم، بتفاصيل جيدة', score: 3 },
      { id: 'lang_ev_5_b', text: 'نعم، لكن بشكل مبسط', score: 2 },
      { id: 'lang_ev_5_c', text: 'يحاول لكن بصعوبة', score: 1 },
      { id: 'lang_ev_5_d', text: 'لا يستطيع', score: 0 },
    ],
  },
  {
    id: 'lang_ev_6',
    question: 'هل يستطيع وصف صورة أو مشهد؟',
    category: 'expression',
    ageGroup: 42,
    options: [
      { id: 'lang_ev_6_a', text: 'نعم، بتفاصيل', score: 3 },
      { id: 'lang_ev_6_b', text: 'يذكر العناصر الرئيسية', score: 2 },
      { id: 'lang_ev_6_c', text: 'يذكر شيء أو اثنين', score: 1 },
      { id: 'lang_ev_6_d', text: 'لا يستطيع', score: 0 },
    ],
  },
];

// ========== ARTICULATION ASSESSMENT ==========
const ARTICULATION_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'art_1',
    question: 'انطق حرف الراء - هل تنطقه بوضوح في بداية الكلمة (رمان، رياح)؟',
    category: 'articulation',
    ageGroup: 48,
    options: [
      { id: 'art_1_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_1_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_1_c', text: 'يستبدله بحرف آخر', score: 1 },
      { id: 'art_1_d', text: 'لا ينطقه', score: 0 },
    ],
  },
  {
    id: 'art_2',
    question: 'انطق حرف السين - هل ينطقه بوضوح (سمك، سماء)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_2_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_2_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_2_c', text: 'يستبدله', score: 1 },
      { id: 'art_2_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_3',
    question: 'انطق حرف الشين (شمس، رشة)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_3_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_3_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_3_c', text: 'يستبدله', score: 1 },
      { id: 'art_3_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_4',
    question: 'انطق حرف الثاء (ثوب، ثلج)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_4_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_4_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_4_c', text: 'يستبدله', score: 1 },
      { id: 'art_4_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_5',
    question: 'انطق حرف الذال (ذهب، ذاكرة)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_5_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_5_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_5_c', text: 'يستبدله', score: 1 },
      { id: 'art_5_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_6',
    question: 'انطق حرف الضاد (ضفدع، ضار)؟',
    category: 'articulation',
    ageGroup: 54,
    options: [
      { id: 'art_6_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_6_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_6_c', text: 'يستبدله', score: 1 },
      { id: 'art_6_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
];

// ========== PHONOLOGY ASSESSMENT ==========
const PHONOLOGY_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'phon_1',
    question: 'هل يحذف الأصوات من نهاية الكلمات (قا بدلاً من قاب)؟',
    category: 'phonology',
    ageGroup: 24,
    options: [
      { id: 'phon_1_a', text: 'نادراً جداً', score: 3 },
      { id: 'phon_1_b', text: 'أحياناً', score: 2 },
      { id: 'phon_1_c', text: 'غالباً', score: 1 },
      { id: 'phon_1_d', text: 'دائماً تقريباً', score: 0 },
    ],
  },
  {
    id: 'phon_2',
    question: 'هل يستبدل الأصوات (ت بدلاً من ك)؟',
    category: 'phonology',
    ageGroup: 30,
    options: [
      { id: 'phon_2_a', text: 'نادراً جداً', score: 3 },
      { id: 'phon_2_b', text: 'أحياناً', score: 2 },
      { id: 'phon_2_c', text: 'غالباً', score: 1 },
      { id: 'phon_2_d', text: 'دائماً تقريباً', score: 0 },
    ],
  },
  {
    id: 'phon_3',
    question: 'هل يحذف الأصوات الوسطية أو الأصوات المكررة؟',
    category: 'phonology',
    ageGroup: 36,
    options: [
      { id: 'phon_3_a', text: 'نادراً جداً', score: 3 },
      { id: 'phon_3_b', text: 'أحياناً', score: 2 },
      { id: 'phon_3_c', text: 'غالباً', score: 1 },
      { id: 'phon_3_d', text: 'دائماً تقريباً', score: 0 },
    ],
  },
  {
    id: 'phon_4',
    question: 'هل ينطق كلمات بأصوات مبسطة?',
    category: 'phonology',
    ageGroup: 36,
    options: [
      { id: 'phon_4_a', text: 'نادراً جداً', score: 3 },
      { id: 'phon_4_b', text: 'أحياناً', score: 2 },
      { id: 'phon_4_c', text: 'غالباً', score: 1 },
      { id: 'phon_4_d', text: 'دائماً تقريباً', score: 0 },
    ],
  },
];

// ========== FLUENCY ASSESSMENT ==========
const FLUENCY_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'flu_1',
    question: 'هل يتردد الطفل أو يكرر أصواتاً عند الكلام؟',
    category: 'fluency',
    ageGroup: 36,
    options: [
      { id: 'flu_1_a', text: 'لا، لا يوجد تردد', score: 3 },
      { id: 'flu_1_b', text: 'نادراً جداً', score: 2 },
      { id: 'flu_1_c', text: 'أحياناً', score: 1 },
      { id: 'flu_1_d', text: 'غالباً', score: 0 },
    ],
  },
  {
    id: 'flu_2',
    question: 'هل يوجد توقفات غير طبيعية في الكلام؟',
    category: 'fluency',
    ageGroup: 36,
    options: [
      { id: 'flu_2_a', text: 'لا، كلام سلس', score: 3 },
      { id: 'flu_2_b', text: 'نادراً جداً', score: 2 },
      { id: 'flu_2_c', text: 'أحياناً', score: 1 },
      { id: 'flu_2_d', text: 'غالباً', score: 0 },
    ],
  },
];

// ========== VOICE ASSESSMENT ==========
const VOICE_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'voice_1',
    question: 'هل صوت الطفل واضح وسليم (بدون بحة)؟',
    category: 'voice',
    ageGroup: 24,
    options: [
      { id: 'voice_1_a', text: 'نعم، صوت طبيعي', score: 3 },
      { id: 'voice_1_b', text: 'قليل من الخشونة', score: 2 },
      { id: 'voice_1_c', text: 'خشونة ملحوظة', score: 1 },
      { id: 'voice_1_d', text: 'خشونة كبيرة', score: 0 },
    ],
  },
  {
    id: 'voice_2',
    question: 'هل ينطق الطفل بصوت مسموع على مستوى صوت مناسب؟',
    category: 'voice',
    ageGroup: 24,
    options: [
      { id: 'voice_2_a', text: 'نعم، مناسب', score: 3 },
      { id: 'voice_2_b', text: 'أحياناً ضعيف أو عالي', score: 2 },
      { id: 'voice_2_c', text: 'غالباً ضعيف أو عالي', score: 1 },
      { id: 'voice_2_d', text: 'بحاجة لعلاج', score: 0 },
    ],
  },
];

// ========== HEARING ASSESSMENT ==========
const HEARING_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'hear_1',
    question: 'هل يستجيب الطفل عند سماع اسمه؟',
    category: 'hearing',
    ageGroup: 12,
    options: [
      { id: 'hear_1_a', text: 'نعم، دائماً', score: 3 },
      { id: 'hear_1_b', text: 'في معظم الأحيان', score: 2 },
      { id: 'hear_1_c', text: 'أحياناً', score: 1 },
      { id: 'hear_1_d', text: 'نادراً أو لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'hear_2',
    question: 'هل يستجيب الطفل للأصوات والأصوات المحيطة؟',
    category: 'hearing',
    ageGroup: 12,
    options: [
      { id: 'hear_2_a', text: 'نعم، طبيعي', score: 3 },
      { id: 'hear_2_b', text: 'يستجيب مع تكرار', score: 2 },
      { id: 'hear_2_c', text: 'للأصوات العالية فقط', score: 1 },
      { id: 'hear_2_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'hear_3',
    question: 'هل يفرق الطفل بين الأصوات المختلفة؟',
    category: 'hearing',
    ageGroup: 24,
    options: [
      { id: 'hear_3_a', text: 'نعم، بشكل واضح', score: 3 },
      { id: 'hear_3_b', text: 'نعم، مع صعوبة', score: 2 },
      { id: 'hear_3_c', text: 'أحياناً فقط', score: 1 },
      { id: 'hear_3_d', text: 'لا يفرق', score: 0 },
    ],
  },
];

// ========== PRAGMATICS ASSESSMENT ==========
const PRAGMATICS_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'prag_1',
    question: 'هل يستخدم الطفل الكلام للطلب والتواصل؟',
    category: 'pragmatics',
    ageGroup: 18,
    options: [
      { id: 'prag_1_a', text: 'نعم، فعال', score: 3 },
      { id: 'prag_1_b', text: 'نعم، مع صعوبة', score: 2 },
      { id: 'prag_1_c', text: 'محدود جداً', score: 1 },
      { id: 'prag_1_d', text: 'لا يستخدم', score: 0 },
    ],
  },
  {
    id: 'prag_2',
    question: 'هل يحافظ الطفل على التواصل البصري؟',
    category: 'pragmatics',
    ageGroup: 24,
    options: [
      { id: 'prag_2_a', text: 'نعم، دائماً', score: 3 },
      { id: 'prag_2_b', text: 'في معظم الأحيان', score: 2 },
      { id: 'prag_2_c', text: 'أحياناً', score: 1 },
      { id: 'prag_2_d', text: 'نادراً', score: 0 },
    ],
  },
  {
    id: 'prag_3',
    question: 'هل يفهم الطفل اللطف والأدب (من فضلك، شكراً)؟',
    category: 'pragmatics',
    ageGroup: 36,
    options: [
      { id: 'prag_3_a', text: 'نعم، يستخدم بوعي', score: 3 },
      { id: 'prag_3_b', text: 'يعرفها لكن لا يستخدمها دائماً', score: 2 },
      { id: 'prag_3_c', text: 'يعرف بعضها', score: 1 },
      { id: 'prag_3_d', text: 'لا يعرفها', score: 0 },
    ],
  },
];

// ========== ASSESSMENT MODULES (Separate assessments for selection) ==========
export const ASSESSMENT_MODULES: AssessmentModule[] = [
  {
    id: 'language_receptive',
    nameAr: 'تقييم اللغة - الاستقبالية',
    nameEn: 'Language Receptive Assessment',
    descriptionAr: 'قياس فهم واستقبال اللغة',
    descriptionEn: 'Measure language comprehension',
    icon: 'ear',
    color: '#FF6B9D',
    questions: LANGUAGE_RECEPTIVE_QUESTIONS,
  },
  {
    id: 'language_expressive',
    nameAr: 'تقييم اللغة - التعبيرية',
    nameEn: 'Language Expressive Assessment',
    descriptionAr: 'قياس التعبير والكلام',
    descriptionEn: 'Measure speech expression',
    icon: 'mic',
    color: '#4ECDC4',
    questions: LANGUAGE_EXPRESSIVE_QUESTIONS,
  },
  {
    id: 'articulation',
    nameAr: 'تقييم النطق',
    nameEn: 'Articulation Assessment',
    descriptionAr: 'تقييم وضوح النطق والأصوات',
    descriptionEn: 'Assess sound production clarity',
    icon: 'volume-2',
    color: '#FFD93D',
    questions: ARTICULATION_QUESTIONS,
  },
  {
    id: 'phonology',
    nameAr: 'تقييم الأصوات',
    nameEn: 'Phonology Assessment',
    descriptionAr: 'تحليل العمليات الصوتية',
    descriptionEn: 'Analyze phonological processes',
    icon: 'radio',
    color: '#6BCB77',
    questions: PHONOLOGY_QUESTIONS,
  },
  {
    id: 'fluency',
    nameAr: 'تقييم الطلاقة',
    nameEn: 'Fluency Assessment',
    descriptionAr: 'قياس طلاقة وسلاسة الكلام',
    descriptionEn: 'Measure speech fluency',
    icon: 'zap',
    color: '#FF8A65',
    questions: FLUENCY_QUESTIONS,
  },
  {
    id: 'voice',
    nameAr: 'تقييم الصوت',
    nameEn: 'Voice Assessment',
    descriptionAr: 'تقييم خصائص الصوت والنبرة',
    descriptionEn: 'Assess voice quality',
    icon: 'speaker',
    color: '#AB47BC',
    questions: VOICE_QUESTIONS,
  },
  {
    id: 'hearing',
    nameAr: 'تقييم السمع',
    nameEn: 'Hearing Assessment',
    descriptionAr: 'قياس المعالجة السمعية',
    descriptionEn: 'Assess auditory processing',
    icon: 'headphones',
    color: '#29B6F6',
    questions: HEARING_QUESTIONS,
  },
  {
    id: 'pragmatics',
    nameAr: 'تقييم التواصل الاجتماعي',
    nameEn: 'Pragmatic Communication',
    descriptionAr: 'قياس مهارات التواصل الاجتماعي',
    descriptionEn: 'Assess social communication',
    icon: 'users',
    color: '#EC407A',
    questions: PRAGMATICS_QUESTIONS,
  },
];

export function calculateAssessmentScore(answers: { questionId: string; score: number }[]): {
  score: number;
  categoryScores: { [key: string]: number };
} {
  if (answers.length === 0) return { score: 0, categoryScores: {} };

  const categoryTotals: Record<string, { score: number; count: number }> = {};
  let totalScore = 0;
  let totalQuestions = 0;

  answers.forEach(answer => {
    totalScore += answer.score;
    totalQuestions += 1;
  });

  const score = totalQuestions > 0 ? Math.round((totalScore / (totalQuestions * 3)) * 100) : 0;

  return {
    score,
    categoryScores: {},
  };
}
