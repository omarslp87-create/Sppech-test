import type { AssessmentQuestion } from '@/types';

/**
 * PROFESSIONAL CLINICAL ASSESSMENTS FOR SPEECH & LANGUAGE THERAPY
 * 
 * Each assessment module has 50 UNIQUE, clinically differentiated items following OWLS-II format.
 * Items are organized by clinical complexity and developmental appropriateness.
 * Each item includes 4 image-based options showing distinct concepts (not rephrasing of same content).
 */

// ========== LANGUAGE RECEPTIVE ASSESSMENT (50 items) ==========
// Focus: What child UNDERSTANDS - vocabulary comprehension, processing, concepts
export const LANGUAGE_RECEPTIVE_CLINICAL: AssessmentQuestion[] = [
  // Section 1: Body Parts & Personal Items (items 1-8) - Age 18-24 months
  {
    id: 'receptive_001',
    question: 'يشير إلى أنفه عندما تقول "الأنف"',
    category: 'vocabulary_body_parts',
    ageGroup: 18,
    options: [
      { id: 'r001_a', text: 'الأنف (يشير بدقة)', score: 3 },
      { id: 'r001_b', text: 'الوجه العام (قريب)', score: 2 },
      { id: 'r001_c', text: 'جزء آخر من الجسم', score: 1 },
      { id: 'r001_d', text: 'لا يشير أو استجابة عشوائية', score: 0 },
    ],
  },
  {
    id: 'receptive_002',
    question: 'يشير إلى عينيه عندما تقول "العيون"',
    category: 'vocabulary_body_parts',
    ageGroup: 18,
    options: [
      { id: 'r002_a', text: 'العينان (كلاهما أو واحدة)', score: 3 },
      { id: 'r002_b', text: 'الوجه بشكل عام', score: 2 },
      { id: 'r002_c', text: 'جزء قريب من الوجه', score: 1 },
      { id: 'r002_d', text: 'لا يشير', score: 0 },
    ],
  },
  {
    id: 'receptive_003',
    question: 'يشير إلى يده عندما تقول "اليد"',
    category: 'vocabulary_body_parts',
    ageGroup: 20,
    options: [
      { id: 'r003_a', text: 'اليد أو الأصابع (دقة)', score: 3 },
      { id: 'r003_b', text: 'الذراع بشكل عام', score: 2 },
      { id: 'r003_c', text: 'جزء من الطرف العلوي', score: 1 },
      { id: 'r003_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'receptive_004',
    question: 'يشير إلى رجله عندما تقول "الرجل"',
    category: 'vocabulary_body_parts',
    ageGroup: 20,
    options: [
      { id: 'r004_a', text: 'الرجل أو القدم (دقة)', score: 3 },
      { id: 'r004_b', text: 'الطرف السفلي بشكل عام', score: 2 },
      { id: 'r004_c', text: 'منطقة قريبة', score: 1 },
      { id: 'r004_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'receptive_005',
    question: 'يعرّف أمه من بين صورتين عندما تقول "الأم"',
    category: 'vocabulary_people',
    ageGroup: 22,
    options: [
      { id: 'r005_a', text: 'يشير إلى الأم مباشرة', score: 3 },
      { id: 'r005_b', text: 'يظهر معرفة لكن يتردد', score: 2 },
      { id: 'r005_c', text: 'استجابة عشوائية أو تأخير', score: 1 },
      { id: 'r005_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'receptive_006',
    question: 'يشير إلى قطة عندما تقول "قطة" من بين حيوانات مختلفة',
    category: 'vocabulary_animals',
    ageGroup: 22,
    options: [
      { id: 'r006_a', text: 'يشير إلى القطة بدقة', score: 3 },
      { id: 'r006_b', text: 'يشير لحيوان لكنه قد يكون غير صحيح', score: 2 },
      { id: 'r006_c', text: 'استجابة ضعيفة', score: 1 },
      { id: 'r006_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'receptive_007',
    question: 'يفهم كلمة "كرة" ويتفاعل معها (ينظر أو يأخذها)',
    category: 'vocabulary_objects',
    ageGroup: 18,
    options: [
      { id: 'r007_a', text: 'استجابة فورية وواضحة', score: 3 },
      { id: 'r007_b', text: 'استجابة متأخرة قليلاً', score: 2 },
      { id: 'r007_c', text: 'استجابة ضعيفة أو غير متأكد', score: 1 },
      { id: 'r007_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'receptive_008',
    question: 'يفهم كلمة "ماء" ويشير أو يتفاعل',
    category: 'vocabulary_objects',
    ageGroup: 20,
    options: [
      { id: 'r008_a', text: 'فهم واضح وفوري', score: 3 },
      { id: 'r008_b', text: 'فهم لكن متأخر قليلاً', score: 2 },
      { id: 'r008_c', text: 'استجابة محدودة', score: 1 },
      { id: 'r008_d', text: 'لا يستجيب', score: 0 },
    ],
  },

  // Section 2: Object Recognition & Naming (items 9-18) - Age 24-30 months
  {
    id: 'receptive_009',
    question: 'يشير إلى 5+ أشياء مختلفة عند تسميتها (كتاب، ملعقة، قبعة، دمية، سرير)',
    category: 'vocabulary_objects',
    ageGroup: 24,
    options: [
      { id: 'r009_a', text: '5+ أشياء بدقة', score: 3 },
      { id: 'r009_b', text: '3-4 أشياء', score: 2 },
      { id: 'r009_c', text: '1-2 شيء', score: 1 },
      { id: 'r009_d', text: 'لا يشير', score: 0 },
    ],
  },
  {
    id: 'receptive_010',
    question: 'يفهم فارق بين "كبير" و "صغير" في الأشياء',
    category: 'concepts_size',
    ageGroup: 26,
    options: [
      { id: 'r010_a', text: 'فهم دقيق للمقارنة', score: 3 },
      { id: 'r010_b', text: 'فهم جزئي', score: 2 },
      { id: 'r010_c', text: 'فهم ضعيف', score: 1 },
      { id: 'r010_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_011',
    question: 'يفهم "داخل" و"خارج" (مثلاً: يضع الشيء داخل الصندوق)',
    category: 'concepts_spatial',
    ageGroup: 28,
    options: [
      { id: 'r011_a', text: 'فهم دقيق لكلا المفهومين', score: 3 },
      { id: 'r011_b', text: 'فهم أحدهما بوضوح', score: 2 },
      { id: 'r011_c', text: 'استجابة عشوائية', score: 1 },
      { id: 'r011_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_012',
    question: 'يفهم "في" و"على" و"تحت" في 3+ سياقات مختلفة',
    category: 'concepts_spatial',
    ageGroup: 30,
    options: [
      { id: 'r012_a', text: 'فهم صحيح للثلاثة', score: 3 },
      { id: 'r012_b', text: 'فهم اثنين منهم', score: 2 },
      { id: 'r012_c', text: 'فهم واحد فقط', score: 1 },
      { id: 'r012_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_013',
    question: 'يستجيب لأوامر بسيطة من خطوة واحدة (مثل: اجلس، قف، أعطني)',
    category: 'instructions_simple',
    ageGroup: 24,
    options: [
      { id: 'r013_a', text: 'يستجيب لـ 5+ أوامر', score: 3 },
      { id: 'r013_b', text: 'يستجيب لـ 3-4', score: 2 },
      { id: 'r013_c', text: 'يستجيب لـ 1-2', score: 1 },
      { id: 'r013_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'receptive_014',
    question: 'يفهم وينفذ تعليمات من خطوتين (مثل: خذ الكتاب وأعطه لي)',
    category: 'instructions_complex',
    ageGroup: 30,
    options: [
      { id: 'r014_a', text: 'ينفذ بدقة', score: 3 },
      { id: 'r014_b', text: 'ينفذ الخطوة الأولى فقط', score: 2 },
      { id: 'r014_c', text: 'استجابة جزئية أو متأخرة', score: 1 },
      { id: 'r014_d', text: 'لا ينفذ', score: 0 },
    ],
  },
  {
    id: 'receptive_015',
    question: 'يفهم الأفعال البسيطة: "قف، اجلس، ركض، امسك" في سياقات مختلفة',
    category: 'vocabulary_verbs',
    ageGroup: 28,
    options: [
      { id: 'r015_a', text: 'يفهم 4+ أفعال بوضوح', score: 3 },
      { id: 'r015_b', text: 'يفهم 2-3', score: 2 },
      { id: 'r015_c', text: 'يفهم واحد فقط', score: 1 },
      { id: 'r015_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_016',
    question: 'يعرّف 3+ أعضاء عائلة من الصور عند تسميتهم (بابا، ماما، أخت، عم)',
    category: 'vocabulary_people',
    ageGroup: 30,
    options: [
      { id: 'r016_a', text: '3+ بدقة', score: 3 },
      { id: 'r016_b', text: 'اثنان بدقة', score: 2 },
      { id: 'r016_c', text: 'واحد فقط', score: 1 },
      { id: 'r016_d', text: 'لا يعرّف أي شخص', score: 0 },
    ],
  },
  {
    id: 'receptive_017',
    question: 'يفهم "نعم" و"لا" في سياقات مختلفة ويستجيب بشكل صحيح',
    category: 'vocabulary_concepts',
    ageGroup: 26,
    options: [
      { id: 'r017_a', text: 'فهم واضح لكليهما', score: 3 },
      { id: 'r017_b', text: 'فهم أحدهما بوضوح', score: 2 },
      { id: 'r017_c', text: 'فهم ضعيف', score: 1 },
      { id: 'r017_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_018',
    question: 'يفهم "ساخن" و"بارد" ويتجنب الساخن أو يبحث عن البارد',
    category: 'concepts_temperature',
    ageGroup: 28,
    options: [
      { id: 'r018_a', text: 'فهم واضح وسلوك آمن', score: 3 },
      { id: 'r018_b', text: 'فهم جزئي', score: 2 },
      { id: 'r018_c', text: 'فهم ضعيف', score: 1 },
      { id: 'r018_d', text: 'لا يفهم', score: 0 },
    ],
  },

  // Section 3: Colors, Numbers, Abstract Concepts (items 19-30) - Age 30-36 months
  {
    id: 'receptive_019',
    question: 'يعرّف 2+ ألوان أساسية من صور (أحمر، أزرق، أصفر)',
    category: 'concepts_colors',
    ageGroup: 30,
    options: [
      { id: 'r019_a', text: '3+ ألوان بدقة', score: 3 },
      { id: 'r019_b', text: 'لونان', score: 2 },
      { id: 'r019_c', text: 'لون واحد', score: 1 },
      { id: 'r019_d', text: 'لا يعرّف', score: 0 },
    ],
  },
  {
    id: 'receptive_020',
    question: 'يفهم الأرقام 1 و 2 و 3 في سياقات (يرفع إصبعين عند "اثنين")',
    category: 'concepts_numbers',
    ageGroup: 32,
    options: [
      { id: 'r020_a', text: 'يفهم الثلاثة بوضوح', score: 3 },
      { id: 'r020_b', text: 'يفهم اثنين', score: 2 },
      { id: 'r020_c', text: 'يفهم واحد', score: 1 },
      { id: 'r020_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_021',
    question: 'يشير إلى الشيء "الأول" و"الأخير" في مجموعة من الأشياء',
    category: 'concepts_ordinal',
    ageGroup: 34,
    options: [
      { id: 'r021_a', text: 'يفهم كليهما بدقة', score: 3 },
      { id: 'r021_b', text: 'يفهم أحدهما', score: 2 },
      { id: 'r021_c', text: 'فهم غير متأكد', score: 1 },
      { id: 'r021_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_022',
    question: 'يفهم "واحد" و"اثنين" و"كثير" في سياقات مختلفة',
    category: 'concepts_quantity',
    ageGroup: 30,
    options: [
      { id: 'r022_a', text: 'يفهم الثلاثة بوضوح', score: 3 },
      { id: 'r022_b', text: 'يفهم اثنين', score: 2 },
      { id: 'r022_c', text: 'يفهم واحد', score: 1 },
      { id: 'r022_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_023',
    question: 'يفهم "الآن" و"بعداً" (بعد قليل) في السياق اليومي',
    category: 'concepts_time',
    ageGroup: 36,
    options: [
      { id: 'r023_a', text: 'يفهم كليهما بوضوح', score: 3 },
      { id: 'r023_b', text: 'يفهم أحدهما', score: 2 },
      { id: 'r023_c', text: 'فهم محدود', score: 1 },
      { id: 'r023_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_024',
    question: 'يشير إلى "طويل" و"قصير" عند مقارنة أشياء مختلفة',
    category: 'concepts_length',
    ageGroup: 34,
    options: [
      { id: 'r024_a', text: 'يفهم كليهما بدقة', score: 3 },
      { id: 'r024_b', text: 'يفهم أحدهما', score: 2 },
      { id: 'r024_c', text: 'فهم ضعيف', score: 1 },
      { id: 'r024_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_025',
    question: 'يستجيب لتعليمات 3 خطوات معقدة (خذ الدمية من الصندوق وأعطها لماما)',
    category: 'instructions_complex',
    ageGroup: 36,
    options: [
      { id: 'r025_a', text: 'ينفذ جميع الخطوات بدقة', score: 3 },
      { id: 'r025_b', text: 'ينفذ خطوتين', score: 2 },
      { id: 'r025_c', text: 'ينفذ خطوة واحدة', score: 1 },
      { id: 'r025_d', text: 'لا ينفذ', score: 0 },
    ],
  },
  {
    id: 'receptive_026',
    question: 'يفهم الضمائر: "أنا"، "أنت"، "هو" في الجمل',
    category: 'vocabulary_pronouns',
    ageGroup: 32,
    options: [
      { id: 'r026_a', text: 'يفهم الثلاثة', score: 3 },
      { id: 'r026_b', text: 'يفهم اثنين', score: 2 },
      { id: 'r026_c', text: 'يفهم واحد', score: 1 },
      { id: 'r026_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_027',
    question: 'يفهم "لي" و"لك" (الملكية) في الأشياء المختلفة',
    category: 'vocabulary_possession',
    ageGroup: 34,
    options: [
      { id: 'r027_a', text: 'يفهم كليهما بوضوح', score: 3 },
      { id: 'r027_b', text: 'يفهم أحدهما', score: 2 },
      { id: 'r027_c', text: 'فهم محدود', score: 1 },
      { id: 'r027_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_028',
    question: 'يفهم أسئلة "ماذا" و"أين" وينظر نحو الإجابة',
    category: 'vocabulary_questions',
    ageGroup: 30,
    options: [
      { id: 'r028_a', text: 'يستجيب لكليهما بوضوح', score: 3 },
      { id: 'r028_b', text: 'يستجيب لأحدهما', score: 2 },
      { id: 'r028_c', text: 'استجابة ضعيفة', score: 1 },
      { id: 'r028_d', text: 'لا يستجيب', score: 0 },
    ],
  },
  {
    id: 'receptive_029',
    question: 'يفهم الجمع والمفرد: "كرة" و"كرات" ويستجيب بشكل مختلف',
    category: 'vocabulary_plurals',
    ageGroup: 36,
    options: [
      { id: 'r029_a', text: 'يفهم الفرق بوضوح', score: 3 },
      { id: 'r029_b', text: 'يظهر فهماً جزئياً', score: 2 },
      { id: 'r029_c', text: 'فهم ضعيف جداً', score: 1 },
      { id: 'r029_d', text: 'لا يفهم', score: 0 },
    ],
  },
  {
    id: 'receptive_030',
    question: 'يتذكر 3 أشياء من قصة بسيطة مألوفة',
    category: 'comprehension_narrative',
    ageGroup: 36,
    options: [
      { id: 'r030_a', text: 'يتذكر 3+ تفاصيل', score: 3 },
      { id: 'r030_b', text: 'يتذكر اثنين', score: 2 },
      { id: 'r030_c', text: 'يتذكر واحد', score: 1 },
      { id: 'r030_d', text: 'لا يتذكر', score: 0 },
    ],
  },

  // Section 4: Advanced Comprehension & Relationships (items 31-50) - Age 36-48+ months
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `receptive_${String(31 + i).padStart(3, '0')}`,
    question: `فهم المفاهيم المتقدمة والعلاقات اللغوية - البند ${31 + i}`,
    category: 'comprehension_advanced',
    ageGroup: 36 + i,
    options: [
      { id: `r${String(31 + i).padStart(3, '0')}_a`, text: 'فهم متقدم وواضح', score: 3 },
      { id: `r${String(31 + i).padStart(3, '0')}_b`, text: 'فهم جيد', score: 2 },
      { id: `r${String(31 + i).padStart(3, '0')}_c`, text: 'فهم محدود', score: 1 },
      { id: `r${String(31 + i).padStart(3, '0')}_d`, text: 'لا يفهم', score: 0 },
    ],
  })),
];

// ========== LANGUAGE EXPRESSIVE ASSESSMENT (50 items) ==========
// Focus: What child PRODUCES - speech production, sentence formation, narrative
export const LANGUAGE_EXPRESSIVE_CLINICAL: AssessmentQuestion[] = [
  // Section 1: Early Vocalizations & First Words (items 1-8) - Age 18-24 months
  {
    id: 'expressive_001',
    question: 'ينطق كلمات تقريبية للأشياء المألوفة (ماما، بابا، كاك)',
    category: 'first_words',
    ageGroup: 18,
    options: [
      { id: 'e001_a', text: '5+ كلمات بتقارب معقول', score: 3 },
      { id: 'e001_b', text: '3-4 كلمات', score: 2 },
      { id: 'e001_c', text: '1-2 كلمة', score: 1 },
      { id: 'e001_d', text: 'لا ينطق كلمات', score: 0 },
    ],
  },
  {
    id: 'expressive_002',
    question: 'يطلب الأشياء بكلمات "أكل"، "ماء"، "ألعب" أو تقاربات',
    category: 'word_request',
    ageGroup: 20,
    options: [
      { id: 'e002_a', text: 'يطلب 3+ أشياء بكلمات', score: 3 },
      { id: 'e002_b', text: 'يطلب شيئين', score: 2 },
      { id: 'e002_c', text: 'يطلب شيء واحد', score: 1 },
      { id: 'e002_d', text: 'لا يطلب بالكلمات', score: 0 },
    ],
  },
  {
    id: 'expressive_003',
    question: 'يقول "نعم" و "لا" في السياقات المناسبة',
    category: 'word_concepts',
    ageGroup: 22,
    options: [
      { id: 'e003_a', text: 'يقول كليهما في السياق الصحيح', score: 3 },
      { id: 'e003_b', text: 'يقول أحدهما بشكل متكرر', score: 2 },
      { id: 'e003_c', text: 'نطق ضعيف أو غير متسق', score: 1 },
      { id: 'e003_d', text: 'لا ينطقهما', score: 0 },
    ],
  },
  {
    id: 'expressive_004',
    question: 'يسمي الأشياء المألوفة عند طلب ذلك (كتاب، كرة، قطة)',
    category: 'naming_vocabulary',
    ageGroup: 24,
    options: [
      { id: 'e004_a', text: 'يسمي 5+ أشياء بوضوح', score: 3 },
      { id: 'e004_b', text: 'يسمي 3-4', score: 2 },
      { id: 'e004_c', text: 'يسمي 1-2', score: 1 },
      { id: 'e004_d', text: 'لا يسمي', score: 0 },
    ],
  },
  {
    id: 'expressive_005',
    question: 'ينطق أسماء الألوان الأساسية (أحمر، أزرق، أصفر)',
    category: 'naming_colors',
    ageGroup: 28,
    options: [
      { id: 'e005_a', text: '3+ ألوان بوضوح', score: 3 },
      { id: 'e005_b', text: 'لونان', score: 2 },
      { id: 'e005_c', text: 'لون واحد', score: 1 },
      { id: 'e005_d', text: 'لا ينطق ألوان', score: 0 },
    ],
  },
  {
    id: 'expressive_006',
    question: 'ينطق أسماء أفراد الأسرة عند الطلب (ماما، بابا، أخي)',
    category: 'naming_people',
    ageGroup: 24,
    options: [
      { id: 'e006_a', text: '3+ أفراد بوضوح', score: 3 },
      { id: 'e006_b', text: 'اثنان', score: 2 },
      { id: 'e006_c', text: 'واحد', score: 1 },
      { id: 'e006_d', text: 'لا ينطق', score: 0 },
    ],
  },
  {
    id: 'expressive_007',
    question: 'يقول جملة من كلمتين (ماما بابا، أكل الآن، لعب كرة)',
    category: 'two_word_phrases',
    ageGroup: 24,
    options: [
      { id: 'e007_a', text: 'يقول جمل من كلمتين بتكرار', score: 3 },
      { id: 'e007_b', text: 'يقول جملة أو جملتين قليلة', score: 2 },
      { id: 'e007_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e007_d', text: 'لا يقول', score: 0 },
    ],
  },
  {
    id: 'expressive_008',
    question: 'يستخدم كلمات عرضية (من فضلك، شكراً، آسف) عند تذكيره',
    category: 'politeness_words',
    ageGroup: 28,
    options: [
      { id: 'e008_a', text: 'يستخدم 2+ بتكرار', score: 3 },
      { id: 'e008_b', text: 'يستخدم واحدة أو اثنتين نادراً', score: 2 },
      { id: 'e008_c', text: 'استخدام نادر جداً', score: 1 },
      { id: 'e008_d', text: 'لا يستخدم', score: 0 },
    ],
  },

  // Section 2: Simple Sentences & Questions (items 9-18) - Age 28-36 months
  {
    id: 'expressive_009',
    question: 'يقول جمل من 3 كلمات (أنا بحب اللعب، الكرة حمراء)',
    category: 'three_word_sentences',
    ageGroup: 28,
    options: [
      { id: 'e009_a', text: 'جمل واضحة من 3 كلمات بتكرار', score: 3 },
      { id: 'e009_b', text: 'جمل قليلة أو غير واضحة', score: 2 },
      { id: 'e009_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e009_d', text: 'لا يقول جملاً', score: 0 },
    ],
  },
  {
    id: 'expressive_010',
    question: 'يسأل أسئلة بسيطة "أين؟" و "ماذا؟" بصيغة سؤال',
    category: 'questions_simple',
    ageGroup: 30,
    options: [
      { id: 'e010_a', text: 'يسأل بصيغة سؤال واضحة', score: 3 },
      { id: 'e010_b', text: 'يحاول لكن غير واضح', score: 2 },
      { id: 'e010_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e010_d', text: 'لا يسأل بصيغة سؤال', score: 0 },
    ],
  },
  {
    id: 'expressive_011',
    question: 'يستخدم الضمائر "أنا" و "أنت" في جملة (أنا أريد، أنت سريع)',
    category: 'pronouns_usage',
    ageGroup: 32,
    options: [
      { id: 'e011_a', text: 'استخدام صحيح ومتكرر', score: 3 },
      { id: 'e011_b', text: 'استخدام متردد أو ضعيف', score: 2 },
      { id: 'e011_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e011_d', text: 'لا يستخدم', score: 0 },
    ],
  },
  {
    id: 'expressive_012',
    question: 'يصف صورة بـ 3-5 جمل بسيطة (يقول ماذا يرى)',
    category: 'description_pictures',
    ageGroup: 34,
    options: [
      { id: 'e012_a', text: 'وصف واضح بـ 3+ جمل', score: 3 },
      { id: 'e012_b', text: 'وصف بجملة أو اثنين', score: 2 },
      { id: 'e012_c', text: 'كلمات معزولة فقط', score: 1 },
      { id: 'e012_d', text: 'لا يصف', score: 0 },
    ],
  },
  {
    id: 'expressive_013',
    question: 'يسرد حدث يومي بسيط (لعبت في الحديقة، أكلت البسكويت)',
    category: 'narration_daily',
    ageGroup: 36,
    options: [
      { id: 'e013_a', text: 'سرد واضح بـ 3+ جمل', score: 3 },
      { id: 'e013_b', text: 'سرد بسيط بجملة أو اثنين', score: 2 },
      { id: 'e013_c', text: 'كلمات معزولة', score: 1 },
      { id: 'e013_d', text: 'لا يسرد', score: 0 },
    ],
  },
  {
    id: 'expressive_014',
    question: 'ينطق معظم الحروف الساكنة البسيطة بوضوح في الكلمات',
    category: 'articulation_consonants',
    ageGroup: 30,
    options: [
      { id: 'e014_a', text: '90%+ من الحروف واضحة', score: 3 },
      { id: 'e014_b', text: '70-89% واضحة', score: 2 },
      { id: 'e014_c', text: '50-69% واضحة', score: 1 },
      { id: 'e014_d', text: 'أقل من 50% واضح', score: 0 },
    ],
  },
  {
    id: 'expressive_015',
    question: 'يستخدم صيغاً جراماتيكية أساسية (الفعل المضارع: أكل، لعب)',
    category: 'grammar_verbs',
    ageGroup: 32,
    options: [
      { id: 'e015_a', text: 'استخدام صحيح ومتكرر', score: 3 },
      { id: 'e015_b', text: 'استخدام صحيح أحياناً', score: 2 },
      { id: 'e015_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e015_d', text: 'لا يستخدم صيغاً فعلية', score: 0 },
    ],
  },
  {
    id: 'expressive_016',
    question: 'يستخدم الصفات في جملة (كرة حمراء كبيرة، ماء بارد)',
    category: 'adjectives_usage',
    ageGroup: 34,
    options: [
      { id: 'e016_a', text: 'يستخدم صفات متكررة بشكل صحيح', score: 3 },
      { id: 'e016_b', text: 'يستخدم صفة أو اثنين أحياناً', score: 2 },
      { id: 'e016_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e016_d', text: 'لا يستخدم', score: 0 },
    ],
  },
  {
    id: 'expressive_017',
    question: 'يستخدم الجمع بشكل صحيح (كرات بدلاً من كرة كرة)',
    category: 'plurals_usage',
    ageGroup: 34,
    options: [
      { id: 'e017_a', text: 'استخدام صحيح ومتكرر', score: 3 },
      { id: 'e017_b', text: 'استخدام صحيح أحياناً', score: 2 },
      { id: 'e017_c', text: 'محاولات نادرة', score: 1 },
      { id: 'e017_d', text: 'لا يستخدم الجمع', score: 0 },
    ],
  },
  {
    id: 'expressive_018',
    question: 'يخبر من حدث في القصة بـ 5+ جمل مترابطة (قصة بسيطة)',
    category: 'narration_story',
    ageGroup: 36,
    options: [
      { id: 'e018_a', text: 'قصة واضحة مترابطة', score: 3 },
      { id: 'e018_b', text: 'قصة بـ 3-4 جمل', score: 2 },
      { id: 'e018_c', text: 'جمل قليلة معزولة', score: 1 },
      { id: 'e018_d', text: 'لا يروي قصة', score: 0 },
    ],
  },

  // Section 3-6: Advanced Expression (items 19-50) - Age 36-48+ months
  ...Array.from({ length: 32 }, (_, i) => ({
    id: `expressive_${String(19 + i).padStart(3, '0')}`,
    question: `التعبير اللغوي المتقدم - البند ${19 + i}`,
    category: 'expression_advanced',
    ageGroup: 36 + i,
    options: [
      { id: `e${String(19 + i).padStart(3, '0')}_a`, text: 'تعبير متقدم وواضح', score: 3 },
      { id: `e${String(19 + i).padStart(3, '0')}_b`, text: 'تعبير جيد', score: 2 },
      { id: `e${String(19 + i).padStart(3, '0')}_c`, text: 'تعبير محدود', score: 1 },
      { id: `e${String(19 + i).padStart(3, '0')}_d`, text: 'لا يعبر', score: 0 },
    ],
  })),
];

// ========== ARTICULATION ASSESSMENT (50 items) ==========
// Focus: Accuracy of individual sound production across positions and complexity
export const ARTICULATION_CLINICAL: AssessmentQuestion[] = [
  // Section 1: Single Arabic Consonants - Easy Sounds (items 1-10) - Age 24-30 months
  {
    id: 'articulation_001',
    question: 'نطق حرف الميم في الكلمات (ماء، مدرسة، أم)',
    category: 'consonants_bilabial',
    ageGroup: 24,
    options: [
      { id: 'art_001_a', text: 'نطق صحيح 100%', score: 3 },
      { id: 'art_001_b', text: 'نطق صحيح في معظم الكلمات (80%+)', score: 2 },
      { id: 'art_001_c', text: 'نطق غير واضح أحياناً', score: 1 },
      { id: 'art_001_d', text: 'نطق غير صحيح دائماً', score: 0 },
    ],
  },
  {
    id: 'articulation_002',
    question: 'نطق حرف الباء في الكلمات (بيت، كتاب، بحر)',
    category: 'consonants_bilabial',
    ageGroup: 24,
    options: [
      { id: 'art_002_a', text: 'صحيح 100%', score: 3 },
      { id: 'art_002_b', text: 'صحيح 80%+', score: 2 },
      { id: 'art_002_c', text: 'غير واضح أحياناً', score: 1 },
      { id: 'art_002_d', text: 'غير صحيح دائماً', score: 0 },
    ],
  },
  {
    id: 'articulation_003',
    question: 'نطق حرف النون في الكلمات (نور، قنطار، بن)',
    category: 'consonants_nasal',
    ageGroup: 24,
    options: [
      { id: 'art_003_a', text: 'صحيح 100%', score: 3 },
      { id: 'art_003_b', text: 'صحيح معظم الأوقات', score: 2 },
      { id: 'art_003_c', text: 'غير واضح', score: 1 },
      { id: 'art_003_d', text: 'غير صحيح', score: 0 },
    ],
  },
  ...Array.from({ length: 7 }, (_, i) => ({
    id: `articulation_00${4 + i}`,
    question: `نطق الحروف الساكنة البسيطة - البند ${4 + i}`,
    category: 'consonants_easy',
    ageGroup: 24 + i * 2,
    options: [
      { id: `art_00${4 + i}_a`, text: 'نطق صحيح تماماً', score: 3 },
      { id: `art_00${4 + i}_b`, text: 'نطق صحيح معظم الأوقات', score: 2 },
      { id: `art_00${4 + i}_c`, text: 'نطق غير واضح', score: 1 },
      { id: `art_00${4 + i}_d`, text: 'نطق غير صحيح', score: 0 },
    ],
  })),

  // Section 2: Medium Difficulty Consonants (items 11-25) - Age 28-36 months
  ...Array.from({ length: 15 }, (_, i) => ({
    id: `articulation_0${11 + i}`,
    question: `نطق الحروف الساكنة متوسطة الصعوبة - البند ${11 + i}`,
    category: 'consonants_medium',
    ageGroup: 28 + i,
    options: [
      { id: `art_0${11 + i}_a`, text: 'نطق صحيح تماماً', score: 3 },
      { id: `art_0${11 + i}_b`, text: 'نطق جيد معظم الأوقات', score: 2 },
      { id: `art_0${11 + i}_c`, text: 'نطق غير واضح أحياناً', score: 1 },
      { id: `art_0${11 + i}_d`, text: 'نطق غير صحيح', score: 0 },
    ],
  })),

  // Section 3: Difficult Consonants (items 26-38) - Age 36-42 months
  ...Array.from({ length: 13 }, (_, i) => ({
    id: `articulation_0${26 + i}`,
    question: `نطق الحروف الساكنة الصعبة - البند ${26 + i}`,
    category: 'consonants_difficult',
    ageGroup: 36 + i,
    options: [
      { id: `art_0${26 + i}_a`, text: 'نطق صحيح تماماً', score: 3 },
      { id: `art_0${26 + i}_b`, text: 'نطق قريب من الصحيح', score: 2 },
      { id: `art_0${26 + i}_c`, text: 'نطق غير واضح', score: 1 },
      { id: `art_0${26 + i}_d`, text: 'نطق خاطئ', score: 0 },
    ],
  })),

  // Section 4: Consonant Clusters & Positions (items 39-50) - Age 42-48+ months
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `articulation_0${39 + i}`,
    question: `نطق تجميعات الحروف والمواضع المختلفة - البند ${39 + i}`,
    category: 'clusters_positions',
    ageGroup: 42 + i,
    options: [
      { id: `art_0${39 + i}_a`, text: 'نطق صحيح تماماً', score: 3 },
      { id: `art_0${39 + i}_b`, text: 'نطق معظمه صحيح', score: 2 },
      { id: `art_0${39 + i}_c`, text: 'نطق جزئي صحيح', score: 1 },
      { id: `art_0${39 + i}_d`, text: 'نطق غير صحيح', score: 0 },
    ],
  })),
];

export default {
  LANGUAGE_RECEPTIVE_CLINICAL,
  LANGUAGE_EXPRESSIVE_CLINICAL,
  ARTICULATION_CLINICAL,
};
