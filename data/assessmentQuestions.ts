import type { AssessmentQuestion, AssessmentModule } from '@/types';

// PROFESSIONAL STANDARDIZED SPEECH & LANGUAGE THERAPY CLINICAL ASSESSMENTS
// Based on clinical protocols used by speech-language pathologists

// ========== LANGUAGE ASSESSMENT (Similar to PPVT, TELD) ==========
const LANGUAGE_ASSESSMENT: AssessmentQuestion[] = [
  // RECEPTIVE VOCABULARY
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
  // EXPRESSIVE VOCABULARY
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
  // SYNTAX/GRAMMAR
  {
    id: 'lang_syn_1',
    question: 'هل يستخدم جملاً من كلمتين (ماما قاعدة، بابا ذاهب)؟',
    category: 'syntax',
    ageGroup: 24,
    options: [
      { id: 'lang_syn_1_a', text: 'نعم، جمل من 3+ كلمات', score: 3 },
      { id: 'lang_syn_1_b', text: 'جمل من كلمتين فقط', score: 2 },
      { id: 'lang_syn_1_c', text: 'أحياناً كلمتين', score: 1 },
      { id: 'lang_syn_1_d', text: 'كلمات مفردة فقط', score: 0 },
    ],
  },
  {
    id: 'lang_syn_2',
    question: 'هل يستخدم صيغة الجمع (كتب، تفاحات، أطفال)؟',
    category: 'syntax',
    ageGroup: 36,
    options: [
      { id: 'lang_syn_2_a', text: 'نعم، بشكل صحيح', score: 3 },
      { id: 'lang_syn_2_b', text: 'أحياناً بشكل صحيح', score: 2 },
      { id: 'lang_syn_2_c', text: 'نادراً بشكل صحيح', score: 1 },
      { id: 'lang_syn_2_d', text: 'لا يستخدم الجمع', score: 0 },
    ],
  },
  // COMPREHENSION
  {
    id: 'lang_comp_1',
    question: 'هل يفهم التعليمات من خطوتين (خذ الكتاب وضعه على الطاولة)؟',
    category: 'comprehension',
    ageGroup: 36,
    options: [
      { id: 'lang_comp_1_a', text: 'نعم، من 3+ خطوات', score: 3 },
      { id: 'lang_comp_1_b', text: 'من خطوتين', score: 2 },
      { id: 'lang_comp_1_c', text: 'خطوة واحدة فقط', score: 1 },
      { id: 'lang_comp_1_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'lang_comp_2',
    question: 'هل يفهم المفاهيم المكانية (في، على، تحت، بجانب)؟',
    category: 'comprehension',
    ageGroup: 30,
    options: [
      { id: 'lang_comp_2_a', text: 'يفهم 4+ مفاهيم', score: 3 },
      { id: 'lang_comp_2_b', text: 'يفهم 2-3 مفاهيم', score: 2 },
      { id: 'lang_comp_2_c', text: 'يفهم 1 مفهوم', score: 1 },
      { id: 'lang_comp_2_d', text: 'لا يفهم', score: 0 },
    ],
  },
];

// ========== ARTICULATION ASSESSMENT (Similar to GFTA-3) ==========
const ARTICULATION_ASSESSMENT: AssessmentQuestion[] = [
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
    question: 'انطق حرف الراء في وسط الكلمة (جرح، طريق)؟',
    category: 'articulation',
    ageGroup: 48,
    options: [
      { id: 'art_2_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_2_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_2_c', text: 'يستبدله بحرف آخر', score: 1 },
      { id: 'art_2_d', text: 'لا ينطقه', score: 0 },
    ],
  },
  {
    id: 'art_3',
    question: 'انطق حرف السين - هل ينطقه بوضوح (سمك، سماء، أرس)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_3_a', text: 'نعم، في جميع الأماكن', score: 3 },
      { id: 'art_3_b', text: 'في معظم الأماكن', score: 2 },
      { id: 'art_3_c', text: 'في بعض الأماكن فقط', score: 1 },
      { id: 'art_3_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_4',
    question: 'انطق حرف الشين (شمس، رشة)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_4_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_4_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_4_c', text: 'يستبدله بسين أو صاد', score: 1 },
      { id: 'art_4_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_5',
    question: 'انطق حرف الثاء (ثوب، ثلج، أثر)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_5_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_5_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_5_c', text: 'يستبدله بتاء أو سين', score: 1 },
      { id: 'art_5_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_6',
    question: 'انطق حرف الذال (ذهب، ذاكرة، ذيل)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_6_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_6_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_6_c', text: 'يستبدله بدال أو زاي', score: 1 },
      { id: 'art_6_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_7',
    question: 'انطق حرف الضاد (ضفدع، ضار، أرض)؟',
    category: 'articulation',
    ageGroup: 54,
    options: [
      { id: 'art_7_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_7_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_7_c', text: 'يستبدله بدال أو ظاء', score: 1 },
      { id: 'art_7_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_8',
    question: 'انطق حرف الظاء (ظهر، ظل، ظبي)؟',
    category: 'articulation',
    ageGroup: 54,
    options: [
      { id: 'art_8_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_8_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_8_c', text: 'يستبدله بذال أو ضاد', score: 1 },
      { id: 'art_8_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_9',
    question: 'انطق حرف الصاد (صقر، صحراء، رص)؟',
    category: 'articulation',
    ageGroup: 42,
    options: [
      { id: 'art_9_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'art_9_b', text: 'بعض الصعوبة', score: 2 },
      { id: 'art_9_c', text: 'يستبدله بسين', score: 1 },
      { id: 'art_9_d', text: 'لا ينطقه بوضوح', score: 0 },
    ],
  },
  {
    id: 'art_10',
    question: 'انطق كلمات بأصوات متقاربة (سمعت/شمعت، ذهب/زهب)؟',
    category: 'articulation',
    ageGroup: 48,
    options: [
      { id: 'art_10_a', text: 'يفرق بوضوح بينها', score: 3 },
      { id: 'art_10_b', text: 'يفرق بينها مع بعض الأخطاء', score: 2 },
      { id: 'art_10_c', text: 'يخلط بينها أحياناً', score: 1 },
      { id: 'art_10_d', text: 'يخلط بينها دائماً', score: 0 },
    ],
  },
];

// ========== PHONOLOGY ASSESSMENT (Phonological Processes) ==========
const PHONOLOGY_ASSESSMENT: AssessmentQuestion[] = [
  {
    id: 'phon_1',
    question: 'هل يحذف الأصوات من نهاية الكلمات (قا بدلاً من قاب، ما بدلاً من ماء)؟',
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
    question: 'هل يستبدل الأصوات (ت بدلاً من ك: تتاب بدلاً من كتاب)؟',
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
    question: 'هل يحذف الأصوات الوسطية (ركة بدلاً من رركة - حذف أحد الأصوات المكررة)؟',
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
    question: 'هل ينطق كلمات بأصوات مبسطة (بي بدلاً من قلم)؟',
    category: 'phonology',
    ageGroup: 36,
    options: [
      { id: 'phon_4_a', text: 'نادراً جداً', score: 3 },
      { id: 'phon_4_b', text: 'أحياناً', score: 2 },
      { id: 'phon_4_c', text: 'غالباً', score: 1 },
      { id: 'phon_4_d', text: 'دائماً تقريباً', score: 0 },
    ],
  },
  {
    id: 'phon_5',
    question: 'هل ينطق الأصوات المركبة (جر بدلاً من جرار)؟',
    category: 'phonology',
    ageGroup: 42,
    options: [
      { id: 'phon_5_a', text: 'نعم، بشكل صحيح', score: 3 },
      { id: 'phon_5_b', text: 'مع بعض الأخطاء', score: 2 },
      { id: 'phon_5_c', text: 'غالباً بشكل خاطئ', score: 1 },
      { id: 'phon_5_d', text: 'لا ينطقها', score: 0 },
    ],
  },
];

// ========== FLUENCY ASSESSMENT ==========
const FLUENCY_ASSESSMENT: AssessmentQuestion[] = [
  {
    id: 'flu_1',
    question: 'هل يتردد الطفل أو يكرر أصواتاً عند الكلام (ب-ب-بابا)؟',
    category: 'fluency',
    ageGroup: 36,
    options: [
      { id: 'flu_1_a', text: 'لا، لا يوجد تردد', score: 3 },
      { id: 'flu_1_b', text: 'نادراً جداً (أقل من 1% من الكلام)', score: 2 },
      { id: 'flu_1_c', text: 'أحياناً (1-5% من الكلام)', score: 1 },
      { id: 'flu_1_d', text: 'غالباً (أكثر من 5% من الكلام)', score: 0 },
    ],
  },
  {
    id: 'flu_2',
    question: 'هل يوجد توقفات أو انقطاعات غير طبيعية في الكلام؟',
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
const VOICE_ASSESSMENT: AssessmentQuestion[] = [
  {
    id: 'voice_1',
    question: 'هل صوت الطفل واضح وسليم (بدون بحة أو خشونة)؟',
    category: 'voice',
    ageGroup: 24,
    options: [
      { id: 'voice_1_a', text: 'نعم، صوت طبيعي وواضح', score: 3 },
      { id: 'voice_1_b', text: 'صوت به قليل من الخشونة', score: 2 },
      { id: 'voice_1_c', text: 'صوت به خشونة ملحوظة', score: 1 },
      { id: 'voice_1_d', text: 'صوت به خشونة كبيرة', score: 0 },
    ],
  },
  {
    id: 'voice_2',
    question: 'هل ينطق الطفل بصوت مسموع وعلى مستوى صوت مناسب؟',
    category: 'voice',
    ageGroup: 24,
    options: [
      { id: 'voice_2_a', text: 'نعم، صوت مناسب وسليم', score: 3 },
      { id: 'voice_2_b', text: 'صوت ضعيف جداً أو عالي جداً أحياناً', score: 2 },
      { id: 'voice_2_c', text: 'صوت ضعيف جداً أو عالي جداً غالباً', score: 1 },
      { id: 'voice_2_d', text: 'صوت بحاجة لعلاج', score: 0 },
    ],
  },
];

// ========== HEARING/AUDITORY PROCESSING ==========
const HEARING_ASSESSMENT: AssessmentQuestion[] = [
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
      { id: 'hear_2_a', text: 'نعم، يستجيب بشكل طبيعي', score: 3 },
      { id: 'hear_2_b', text: 'يستجيب ولكن قد يحتاج تكرار', score: 2 },
      { id: 'hear_2_c', text: 'يستجيب فقط للأصوات العالية', score: 1 },
      { id: 'hear_2_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'hear_3',
    question: 'هل يفرق الطفل بين الأصوات المختلفة (جرس، صوت، موسيقى)؟',
    category: 'hearing',
    ageGroup: 24,
    options: [
      { id: 'hear_3_a', text: 'نعم، بشكل واضح', score: 3 },
      { id: 'hear_3_b', text: 'نعم، مع بعض الصعوبة', score: 2 },
      { id: 'hear_3_c', text: 'أحياناً فقط', score: 1 },
      { id: 'hear_3_d', text: 'لا يفرق', score: 0 },
    ],
  },
];

// ========== PRAGMATIC/SOCIAL COMMUNICATION ==========
const PRAGMATIC_ASSESSMENT: AssessmentQuestion[] = [
  {
    id: 'prag_1',
    question: 'هل يستخدم الطفل الكلام للطلب والتواصل الاجتماعي؟',
    category: 'pragmatics',
    ageGroup: 18,
    options: [
      { id: 'prag_1_a', text: 'نعم، بشكل فعال', score: 3 },
      { id: 'prag_1_b', text: 'نعم، مع بعض الصعوبة', score: 2 },
      { id: 'prag_1_c', text: 'محدود جداً', score: 1 },
      { id: 'prag_1_d', text: 'لا يستخدم الكلام', score: 0 },
    ],
  },
  {
    id: 'prag_2',
    question: 'هل يحافظ الطفل على التواصل البصري عند الحديث؟',
    category: 'pragmatics',
    ageGroup: 24,
    options: [
      { id: 'prag_2_a', text: 'نعم، دائماً تقريباً', score: 3 },
      { id: 'prag_2_b', text: 'في معظم الأحيان', score: 2 },
      { id: 'prag_2_c', text: 'أحياناً', score: 1 },
      { id: 'prag_2_d', text: 'نادراً أو لا يحافظ', score: 0 },
    ],
  },
  {
    id: 'prag_3',
    question: 'هل يفهم الطفل اللطف والأدب في الكلام (من فضلك، شكراً، آسف)؟',
    category: 'pragmatics',
    ageGroup: 36,
    options: [
      { id: 'prag_3_a', text: 'نعم، يستخدم هذه الكلمات بوعي', score: 3 },
      { id: 'prag_3_b', text: 'يعرفها ولكن لا يستخدمها دائماً', score: 2 },
      { id: 'prag_3_c', text: 'يعرف بعضها فقط', score: 1 },
      { id: 'prag_3_d', text: 'لا يعرفها أو لا يستخدمها', score: 0 },
    ],
  },
];

// ========== COMBINE ALL ASSESSMENTS ==========
export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  ...LANGUAGE_ASSESSMENT,
  ...ARTICULATION_ASSESSMENT,
  ...PHONOLOGY_ASSESSMENT,
  ...FLUENCY_ASSESSMENT,
  ...VOICE_ASSESSMENT,
  ...HEARING_ASSESSMENT,
  ...PRAGMATIC_ASSESSMENT,
];

// ========== ASSESSMENT CATEGORIES METADATA ==========
export const ASSESSMENT_CATEGORIES = {
  language: {
    nameAr: 'تقييم اللغة',
    nameEn: 'Language Assessment',
    subcategories: {
      receptive_vocabulary: 'المفردات الاستقبالية',
      expressive_vocabulary: 'المفردات التعبيرية',
      syntax: 'الصيغة الصحيحة',
      comprehension: 'الفهم واللغة الاستقبالية',
    },
  },
  articulation: {
    nameAr: 'تقييم النطق',
    nameEn: 'Articulation Assessment',
    subcategories: {
      articulation: 'وضوح النطق والأصوات',
    },
  },
  phonology: {
    nameAr: 'تقييم الأصوات',
    nameEn: 'Phonology Assessment',
    subcategories: {
      phonology: 'العمليات الصوتية',
    },
  },
  fluency: {
    nameAr: 'تقييم الطلاقة',
    nameEn: 'Fluency Assessment',
    subcategories: {
      fluency: 'طلاقة الكلام',
    },
  },
  voice: {
    nameAr: 'تقييم الصوت',
    nameEn: 'Voice Assessment',
    subcategories: {
      voice: 'خصائص الصوت',
    },
  },
  hearing: {
    nameAr: 'تقييم السمع',
    nameEn: 'Hearing Assessment',
    subcategories: {
      hearing: 'المعالجة السمعية',
    },
  },
  pragmatics: {
    nameAr: 'تقييم التواصل الاجتماعي',
    nameEn: 'Pragmatic Communication Assessment',
    subcategories: {
      pragmatics: 'المهارات البراجماتية',
    },
  },
};

// ========== SCORING & ANALYSIS FUNCTIONS ==========
export function calculateLanguageAge(answers: { questionId: string; score: number }[]): {
  languageAge: number;
  categoryScores: {
    [key: string]: number;
  };
  assessmentResults: {
    language: number;
    articulation: number;
    phonology: number;
    fluency: number;
    voice: number;
    hearing: number;
    pragmatics: number;
  };
} {
  const categoryTotals: Record<string, { score: number; count: number }> = {};

  // Initialize all categories
  Object.keys(ASSESSMENT_CATEGORIES).forEach(cat => {
    Object.keys(ASSESSMENT_CATEGORIES[cat as keyof typeof ASSESSMENT_CATEGORIES].subcategories).forEach(subcat => {
      categoryTotals[subcat] = { score: 0, count: 0 };
    });
  });

  answers.forEach(answer => {
    const question = ASSESSMENT_QUESTIONS.find(q => q.id === answer.questionId);
    if (question && categoryTotals[question.category]) {
      categoryTotals[question.category].score += answer.score;
      categoryTotals[question.category].count += 1;
    }
  });

  // Calculate averages and group by main assessment type
  const categoryScores: { [key: string]: number } = {};
  const assessmentResults = {
    language: 0,
    articulation: 0,
    phonology: 0,
    fluency: 0,
    voice: 0,
    hearing: 0,
    pragmatics: 0,
  };

  Object.entries(categoryTotals).forEach(([category, data]) => {
    categoryScores[category] = data.count > 0 ? Math.round((data.score / (data.count * 3)) * 100) : 0;

    // Aggregate to main assessment
    if (category.includes('vocabulary') || category === 'syntax' || category === 'comprehension') {
      assessmentResults.language = Math.max(assessmentResults.language, categoryScores[category]);
    } else if (category === 'articulation') {
      assessmentResults.articulation = categoryScores[category];
    } else if (category === 'phonology') {
      assessmentResults.phonology = categoryScores[category];
    } else if (category === 'fluency') {
      assessmentResults.fluency = categoryScores[category];
    } else if (category === 'voice') {
      assessmentResults.voice = categoryScores[category];
    } else if (category === 'hearing') {
      assessmentResults.hearing = categoryScores[category];
    } else if (category === 'pragmatics') {
      assessmentResults.pragmatics = categoryScores[category];
    }
  });

  // Calculate language age (simplified)
  const avgScore = Object.values(assessmentResults).reduce((a, b) => a + b, 0) / 7;
  const languageAge = Math.round(avgScore / 10) + 1;

  return {
    languageAge,
    categoryScores,
    assessmentResults,
  };
}

export function getRecommendedPath(assessmentResults: {
  language: number;
  articulation: number;
  phonology: number;
  fluency: number;
  voice: number;
  hearing: number;
  pragmatics: number;
}): string {
  // Determine which therapy path is needed based on scores
  const scores = Object.entries(assessmentResults).sort((a, b) => a[1] - b[1]);
  
  const lowestArea = scores[0][0];
  const lowestScore = scores[0][1];

  if (lowestScore < 50) {
    // Significant delay detected
    if (lowestArea === 'articulation' || lowestArea === 'phonology') {
      return 'lisp';
    } else if (lowestArea === 'language') {
      return 'language_delay';
    } else if (lowestArea === 'fluency') {
      return 'fluency';
    } else if (lowestArea === 'pragmatics') {
      return 'expression';
    } else if (lowestArea === 'hearing') {
      return 'hearing_rehab';
    }
  }

  return 'language_delay'; // Default
}

export function getRecommendedPathOld(categoryScores: { [key: string]: number }): string {
  return getRecommendedPath({
    language: categoryScores['receptive_vocabulary'] || 0,
    articulation: categoryScores['articulation'] || 0,
    phonology: categoryScores['phonology'] || 0,
    fluency: categoryScores['fluency'] || 0,
    voice: categoryScores['voice'] || 0,
    hearing: categoryScores['hearing'] || 0,
    pragmatics: categoryScores['pragmatics'] || 0,
  });
}
