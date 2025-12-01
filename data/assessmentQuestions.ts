import type { AssessmentQuestion, AssessmentModule } from '@/types';
import { CLINICAL_IMAGES } from '@/constants/clinicalImages';

// ===== 1. LANGUAGE RECEPTIVE: Word-to-Picture Matching =====
// REAL CLINICAL METHOD: Clinician says a word, child points to matching picture from 4 options
// Content: Semantically distinct pictures (not phonetically similar)
const languageReceptiveQuestions: AssessmentQuestion[] = [
  // Item 1: Vocabulary - Common objects
  { 
    id: 'r001', 
    question: 'أشر إلى الصورة: الكتاب', 
    category: 'object_vocabulary', 
    ageGroup: 18, 
    options: [
      { id: 'r001_a', text: 'كتاب', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_blue },
      { id: 'r001_b', text: 'قلم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_red },
      { id: 'r001_c', text: 'طاولة', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_yellow },
      { id: 'r001_d', text: 'كرسي', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }
    ] 
  },
  { 
    id: 'r002', 
    question: 'أشر إلى الصورة: التفاحة', 
    category: 'food_vocabulary', 
    ageGroup: 20, 
    options: [
      { id: 'r002_a', text: 'عصير', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog },
      { id: 'r002_b', text: 'تفاحة', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_cat },
      { id: 'r002_c', text: 'خبز', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_bird },
      { id: 'r002_d', text: 'جبن', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }
    ] 
  },
  { 
    id: 'r003', 
    question: 'أشر إلى الصورة: الأسد', 
    category: 'animal_vocabulary', 
    ageGroup: 20, 
    options: [
      { id: 'r003_a', text: 'قرد', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_head },
      { id: 'r003_b', text: 'أسد', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_hand },
      { id: 'r003_c', text: 'فيل', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_foot },
      { id: 'r003_d', text: 'نمر', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_ear }
    ] 
  },
  { 
    id: 'r004', 
    question: 'أشر إلى الصورة: الأنف', 
    category: 'body_parts', 
    ageGroup: 22, 
    options: [
      { id: 'r004_a', text: 'العين', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_red },
      { id: 'r004_b', text: 'الأنف', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_blue },
      { id: 'r004_c', text: 'الأذن', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_yellow },
      { id: 'r004_d', text: 'الفم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }
    ] 
  },
  { 
    id: 'r005', 
    question: 'أشر إلى الصورة: الشمس', 
    category: 'nature_concepts', 
    ageGroup: 24, 
    options: [
      { id: 'r005_a', text: 'القمر', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog },
      { id: 'r005_b', text: 'النجم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_cat },
      { id: 'r005_c', text: 'الشمس', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_bird },
      { id: 'r005_d', text: 'السحابة', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }
    ] 
  },
  { 
    id: 'r006', 
    question: 'أشر إلى الصورة: يركض', 
    category: 'action_verb', 
    ageGroup: 24, 
    options: [
      { id: 'r006_a', text: 'يجلس', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_head },
      { id: 'r006_b', text: 'ينام', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_hand },
      { id: 'r006_c', text: 'يركض', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_foot },
      { id: 'r006_d', text: 'يأكل', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_ear }
    ] 
  },
  { 
    id: 'r007', 
    question: 'أشر إلى الصورة: أحمر', 
    category: 'color_concept', 
    ageGroup: 26, 
    options: [
      { id: 'r007_a', text: 'أزرق', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_red },
      { id: 'r007_b', text: 'أحمر', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_blue },
      { id: 'r007_c', text: 'أصفر', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_yellow },
      { id: 'r007_d', text: 'أخضر', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }
    ] 
  },
  { 
    id: 'r008', 
    question: 'أشر إلى الصورة: الكبير', 
    category: 'size_concept', 
    ageGroup: 26, 
    options: [
      { id: 'r008_a', text: 'الصغير', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog },
      { id: 'r008_b', text: 'الكبير', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_cat },
      { id: 'r008_c', text: 'الطويل', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_bird },
      { id: 'r008_d', text: 'القصير', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }
    ] 
  },
  { 
    id: 'r009', 
    question: 'أشر إلى الصورة: على', 
    category: 'spatial_preposition', 
    ageGroup: 28, 
    options: [
      { id: 'r009_a', text: 'تحت', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_red },
      { id: 'r009_b', text: 'داخل', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_blue },
      { id: 'r009_c', text: 'على', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_yellow },
      { id: 'r009_d', text: 'بجانب', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }
    ] 
  },
  { 
    id: 'r010', 
    question: 'أشر إلى الصورة: الجمع (كتب)', 
    category: 'plural_form', 
    ageGroup: 28, 
    options: [
      { id: 'r010_a', text: 'كتاب واحد', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_head },
      { id: 'r010_b', text: 'كتب عديدة', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_hand },
      { id: 'r010_c', text: 'قلم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_foot },
      { id: 'r010_d', text: 'طاولة', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_ear }
    ] 
  },
  { 
    id: 'r011', 
    question: 'أشر إلى الصورة: الأمس', 
    category: 'temporal_concept', 
    ageGroup: 30, 
    options: [
      { id: 'r011_a', text: 'اليوم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_red },
      { id: 'r011_b', text: 'الأمس', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_blue },
      { id: 'r011_c', text: 'غداً', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_yellow },
      { id: 'r011_d', text: 'الآن', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }
    ] 
  },
  { 
    id: 'r012', 
    question: 'أشر إلى الصورة: يلعب بـ (الكرة)', 
    category: 'functional_relationship', 
    ageGroup: 30, 
    options: [
      { id: 'r012_a', text: 'يشرب من الكوب', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog },
      { id: 'r012_b', text: 'يلعب بالكرة', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_cat },
      { id: 'r012_c', text: 'يجلس على الكرسي', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_bird },
      { id: 'r012_d', text: 'يأكل التفاح', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }
    ] 
  },
];

// ===== 2. LANGUAGE EXPRESSIVE: Picture Elicitation with Utterance Complexity Scoring =====
// REAL CLINICAL METHOD: Show picture, child speaks spontaneously, score utterance length/complexity
// Scoring: 0 = no response, 1 = word/phrase, 2 = simple sentence, 3 = complex/multi-word
const languageExpressiveQuestions: AssessmentQuestion[] = [
  { 
    id: 'e001', 
    question: 'ماذا ترى في هذه الصورة؟ (صورة: طفل يلعب بكرة)',
    category: 'single_word_naming',
    ageGroup: 18,
    options: [
      { id: 'e001_a', text: 'بدون إجابة أو صوت عشوائي', score: 0, imageUrl: CLINICAL_IMAGES.expressive_action_sitting },
      { id: 'e001_b', text: 'كلمة واحدة: "كرة"', score: 1, imageUrl: CLINICAL_IMAGES.expressive_action_running },
      { id: 'e001_c', text: 'عبارة بسيطة: "طفل كرة"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_action_jumping },
      { id: 'e001_d', text: 'جملة: "الطفل يلعب بالكرة"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_action_standing }
    ]
  },
  { 
    id: 'e002', 
    question: 'أخبرني: ماذا تفعل عندما تكون جائعاً؟',
    category: 'functional_statement',
    ageGroup: 24,
    options: [
      { id: 'e002_a', text: 'بدون إجابة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_person_head },
      { id: 'e002_b', text: 'كلمة: "آكل"', score: 1, imageUrl: CLINICAL_IMAGES.expressive_person_head2 },
      { id: 'e002_c', text: 'عبارة: "أنا آكل"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_person_head3 },
      { id: 'e002_d', text: 'جملة واضحة: "عندما أكون جائعاً أذهب لآكل"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_person_hand }
    ]
  },
  { 
    id: 'e003', 
    question: 'سأريك صورة، قل لي: ماذا يفعل؟ (صورة: شخص يسير)',
    category: 'action_identification',
    ageGroup: 22,
    options: [
      { id: 'e003_a', text: 'لا إجابة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_color_red },
      { id: 'e003_b', text: 'صوت أو كلمة غير صحيحة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_color_blue },
      { id: 'e003_c', text: 'كلمة صحيحة: "يسير"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_color_yellow },
      { id: 'e003_d', text: 'عبارة/جملة: "الرجل يسير"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_color_green }
    ]
  },
  { 
    id: 'e004', 
    question: 'أخبرني عن حديقة اللعب - ماذا موجود هناك؟',
    category: 'descriptive_narrative',
    ageGroup: 28,
    options: [
      { id: 'e004_a', text: 'لا إجابة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_name_dog },
      { id: 'e004_b', text: 'كلمات منفصلة: "أرجوحة، زحليقة"', score: 1, imageUrl: CLINICAL_IMAGES.expressive_name_cat },
      { id: 'e004_c', text: 'عبارات بسيطة: "في الحديقة أرجوحة وزحليقة"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_name_bird },
      { id: 'e004_d', text: 'سرد متصل: "في حديقة اللعب هناك أرجوحات وزحليقات والأطفال يلعبون"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_name_dog2 }
    ]
  },
  { 
    id: 'e005', 
    question: 'انظر - هذا الشيء أحمر. أخبرني: ما لون؟ (أشر إلى شيء آخر)',
    category: 'attribute_expression',
    ageGroup: 26,
    options: [
      { id: 'e005_a', text: 'لا إجابة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_action_sitting },
      { id: 'e005_b', text: 'إجابة غير صحيحة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_action_running },
      { id: 'e005_c', text: 'كلمة اللون صحيحة: "أزرق"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_action_jumping },
      { id: 'e005_d', text: 'جملة: "هذا أزرق" أو "فيه لون أزرق"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_action_standing }
    ]
  },
  { 
    id: 'e006', 
    question: 'سأريك صور قصة (4 صور بتسلسل)، قل لي القصة',
    category: 'sequential_narrative',
    ageGroup: 32,
    options: [
      { id: 'e006_a', text: 'لا قصة - يشرح كل صورة منفصلة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_color_red },
      { id: 'e006_b', text: 'محاولة قصة لكن بدون ربط منطقي بين الأحداث', score: 1, imageUrl: CLINICAL_IMAGES.expressive_color_blue },
      { id: 'e006_c', text: 'قصة بسيطة مع ربط جزئي وحبكة ضعيفة', score: 2, imageUrl: CLINICAL_IMAGES.expressive_color_yellow },
      { id: 'e006_d', text: 'قصة كاملة منطقية مع بداية وسياق ونهاية واضحة', score: 3, imageUrl: CLINICAL_IMAGES.expressive_color_green }
    ]
  },
  { 
    id: 'e007', 
    question: 'استخدم هذه الكلمات في جملة: "يأكل" و "التفاحة"',
    category: 'sentence_formulation',
    ageGroup: 28,
    options: [
      { id: 'e007_a', text: 'عدم القدرة أو كلمات عشوائية', score: 0, imageUrl: CLINICAL_IMAGES.expressive_person_head },
      { id: 'e007_b', text: 'كلمات منفصلة بدون ربط', score: 1, imageUrl: CLINICAL_IMAGES.expressive_person_head2 },
      { id: 'e007_c', text: 'عبارة ناقصة مثل "يأكل التفاح"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_person_head3 },
      { id: 'e007_d', text: 'جملة تام: "الولد يأكل التفاحة"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_person_hand }
    ]
  },
  { 
    id: 'e008', 
    question: 'ماذا يحدث عند امطار؟ (اسأل بطريقة مفتوحة)',
    category: 'complex_reasoning',
    ageGroup: 34,
    options: [
      { id: 'e008_a', text: 'لا إجابة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_action_sitting },
      { id: 'e008_b', text: 'إجابة غير متعلقة أو غريبة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_action_running },
      { id: 'e008_c', text: 'إجابة بسيطة: "تبلل"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_action_jumping },
      { id: 'e008_d', text: 'إجابة معقدة: "المطر يبلل الأرض، الناس يستخدمون المظلة، المشي يصير صعب"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_action_standing }
    ]
  },
  { 
    id: 'e009', 
    question: 'اسأل سؤال مناسب للموقف (بدون موضوع محدد)',
    category: 'social_initiation',
    ageGroup: 30,
    options: [
      { id: 'e009_a', text: 'لا يسأل أو لا يفهم التعليمة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_color_red },
      { id: 'e009_b', text: 'سؤال غير منطقي أو غير ملائم', score: 1, imageUrl: CLINICAL_IMAGES.expressive_color_blue },
      { id: 'e009_c', text: 'سؤال بسيط معقول: "ما اسمك؟"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_color_yellow },
      { id: 'e009_d', text: 'سؤال مناسب وسياقي: "كيف حالك؟" أو "من أين أنت؟"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_color_green }
    ]
  },
  { 
    id: 'e010', 
    question: 'استخدم صيغة الماضي: "أنا _____ أمس" (الفعل)',
    category: 'past_tense_morphology',
    ageGroup: 32,
    options: [
      { id: 'e010_a', text: 'لا إجابة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_person_head },
      { id: 'e010_b', text: 'حاضر بدل ماضي: "أنا ألعب أمس"', score: 1, imageUrl: CLINICAL_IMAGES.expressive_person_head2 },
      { id: 'e010_c', text: 'ماضي غير صحيح: "أنا لعبت أمس" (صيغة خاطئة)', score: 2, imageUrl: CLINICAL_IMAGES.expressive_person_head3 },
      { id: 'e010_d', text: 'ماضي صحيح: "أنا لعبت أمس"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_person_hand }
    ]
  },
  { 
    id: 'e011', 
    question: 'قل لي كل الكلمات التي تبدأ بـ /س/ في دقيقة واحدة',
    category: 'word_retrieval_fluency',
    ageGroup: 32,
    options: [
      { id: 'e011_a', text: 'صفر كلمات', score: 0, imageUrl: CLINICAL_IMAGES.expressive_action_sitting },
      { id: 'e011_b', text: 'كلمة واحدة فقط', score: 1, imageUrl: CLINICAL_IMAGES.expressive_action_running },
      { id: 'e011_c', text: 'كلمتان', score: 2, imageUrl: CLINICAL_IMAGES.expressive_action_jumping },
      { id: 'e011_d', text: '3 كلمات أو أكثر مختلفة', score: 3, imageUrl: CLINICAL_IMAGES.expressive_action_standing }
    ]
  },
  { 
    id: 'e012', 
    question: 'أخبرني: ما الفرق بين "سعيد" و "حزين"؟',
    category: 'concept_explanation',
    ageGroup: 34,
    options: [
      { id: 'e012_a', text: 'لا فهم - لا إجابة أو إجابة غريبة', score: 0, imageUrl: CLINICAL_IMAGES.expressive_color_red },
      { id: 'e012_b', text: 'فهم جزئي - شرح بسيط جداً "واحد بيضحك"', score: 1, imageUrl: CLINICAL_IMAGES.expressive_color_blue },
      { id: 'e012_c', text: 'فهم جيد - شرح معقول "السعيد يضحك والحزين يبكي"', score: 2, imageUrl: CLINICAL_IMAGES.expressive_color_yellow },
      { id: 'e012_d', text: 'فهم عميق - شرح شامل مع أمثلة "السعيد فرحان ويبتسم، الحزين متضايق ويشعر بالحزن"', score: 3, imageUrl: CLINICAL_IMAGES.expressive_color_green }
    ]
  },
];

// ===== 3. ARTICULATION: Single-Word Production with Phoneme Accuracy =====
// REAL CLINICAL METHOD: Show picture of word, child says word, score each phoneme in word position
// Scoring: 0 = incorrect, 1 = distorted, 2 = inconsistent, 3 = correct
const articulationQuestions: AssessmentQuestion[] = [
  // Testing specific Arabic consonants in different positions
  { 
    id: 'art001', 
    question: 'انطق الكلمة: باب (الصوت /ب/ في البداية)',
    category: 'initial_bilabial',
    ageGroup: 24,
    options: [
      { id: 'art001_a', text: 'صحيح تماماً - نطق واضح', score: 3, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b },
      { id: 'art001_b', text: 'تشويه خفيف - صوت قريب لكن غير واضح', score: 2, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m },
      { id: 'art001_c', text: 'استبدال - قال صوت مختلف (مثل "ماب")', score: 1, imageUrl: CLINICAL_IMAGES.articulation_nasal_n },
      { id: 'art001_d', text: 'خطأ واضح - نطق غير صحيح أو لا يستطيع', score: 0, imageUrl: CLINICAL_IMAGES.articulation_fricative_s }
    ]
  },
  { 
    id: 'art002', 
    question: 'انطق الكلمة: سمك (الصوت /س/ في البداية)',
    category: 'initial_fricative',
    ageGroup: 26,
    options: [
      { id: 'art002_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_fricative_s },
      { id: 'art002_b', text: 'تشويه خفيف', score: 2, imageUrl: CLINICAL_IMAGES.articulation_nasal_n },
      { id: 'art002_c', text: 'استبدال - قال "ث" أو صوت آخر', score: 1, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m },
      { id: 'art002_d', text: 'خطأ واضح', score: 0, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b }
    ]
  },
  { 
    id: 'art003', 
    question: 'انطق الكلمة: شمس (الصوت /ش/ في البداية)',
    category: 'initial_postalveolar',
    ageGroup: 26,
    options: [
      { id: 'art003_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_initial },
      { id: 'art003_b', text: 'تشويه خفيف', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial },
      { id: 'art003_c', text: 'استبدال - قال "س" أو صوت آخر', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_final },
      { id: 'art003_d', text: 'خطأ واضح', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }
    ]
  },
  { 
    id: 'art004', 
    question: 'انطق الكلمة: رمل (الصوت /ر/ في البداية)',
    category: 'initial_approximant',
    ageGroup: 26,
    options: [
      { id: 'art004_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_clarity_high },
      { id: 'art004_b', text: 'تشويه خفيف - قريب من الصحيح', score: 2, imageUrl: CLINICAL_IMAGES.articulation_clarity_medium },
      { id: 'art004_c', text: 'استبدال - قال "ل" أو صوت مختلف', score: 1, imageUrl: CLINICAL_IMAGES.articulation_clarity_low },
      { id: 'art004_d', text: 'خطأ واضح - نطق غير صحيح', score: 0, imageUrl: CLINICAL_IMAGES.articulation_clarity_none }
    ]
  },
  { 
    id: 'art005', 
    question: 'انطق الكلمة: لبن (الصوت /ل/ في البداية)',
    category: 'initial_lateral',
    ageGroup: 24,
    options: [
      { id: 'art005_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m },
      { id: 'art005_b', text: 'تشويه خفيف', score: 2, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b },
      { id: 'art005_c', text: 'استبدال - قال "ر" أو صوت آخر', score: 1, imageUrl: CLINICAL_IMAGES.articulation_nasal_n },
      { id: 'art005_d', text: 'خطأ واضح', score: 0, imageUrl: CLINICAL_IMAGES.articulation_fricative_s }
    ]
  },
  { 
    id: 'art006', 
    question: 'انطق الكلمة: كرسي (الصوت /ك/ في البداية)',
    category: 'initial_velar',
    ageGroup: 24,
    options: [
      { id: 'art006_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_initial },
      { id: 'art006_b', text: 'تشويه خفيف', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial },
      { id: 'art006_c', text: 'استبدال - قال "ت" أو صوت مختلف', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_final },
      { id: 'art006_d', text: 'خطأ واضح', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }
    ]
  },
  { 
    id: 'art007', 
    question: 'انطق الكلمة: نملة (الصوت /ن/ في البداية)',
    category: 'initial_nasal',
    ageGroup: 22,
    options: [
      { id: 'art007_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_clarity_high },
      { id: 'art007_b', text: 'تشويه خفيف', score: 2, imageUrl: CLINICAL_IMAGES.articulation_clarity_medium },
      { id: 'art007_c', text: 'استبدال - قال "م" أو صوت آخر', score: 1, imageUrl: CLINICAL_IMAGES.articulation_clarity_low },
      { id: 'art007_d', text: 'خطأ واضح', score: 0, imageUrl: CLINICAL_IMAGES.articulation_clarity_none }
    ]
  },
  { 
    id: 'art008', 
    question: 'انطق الكلمة: درس (الصوت /د/ في البداية، /ر/ في الوسط)',
    category: 'medial_sounds',
    ageGroup: 28,
    options: [
      { id: 'art008_a', text: 'صحيح تماماً - كل الأصوات صحيحة', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_initial },
      { id: 'art008_b', text: 'صوت واحد صحيح فقط', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial },
      { id: 'art008_c', text: 'خطآ في نطق أحد الأصوات', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_final },
      { id: 'art008_d', text: 'خطآ في أكثر من صوت', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }
    ]
  },
  { 
    id: 'art009', 
    question: 'انطق الكلمة: سمك (الصوت /ك/ في النهاية)',
    category: 'final_sound',
    ageGroup: 26,
    options: [
      { id: 'art009_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_clarity_high },
      { id: 'art009_b', text: 'تشويه خفيف', score: 2, imageUrl: CLINICAL_IMAGES.articulation_clarity_medium },
      { id: 'art009_c', text: 'استبدال أو حذف الصوت', score: 1, imageUrl: CLINICAL_IMAGES.articulation_clarity_low },
      { id: 'art009_d', text: 'خطأ واضح', score: 0, imageUrl: CLINICAL_IMAGES.articulation_clarity_none }
    ]
  },
  { 
    id: 'art010', 
    question: 'هل يمكنك تقليد هذا الصوت إذا أريتك كيف؟ (مثال: /ز/)',
    category: 'stimulability',
    ageGroup: 28,
    options: [
      { id: 'art010_a', text: 'يقلد بنجاح بدون مساعدة إضافية', score: 3, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b },
      { id: 'art010_b', text: 'يقلد مع مساعدة بصرية إضافية', score: 2, imageUrl: CLINICAL_IMAGES.articulation_nasal_n },
      { id: 'art010_c', text: 'يقلد مع توجيه فموي (تحديد موضع اللسان)', score: 1, imageUrl: CLINICAL_IMAGES.articulation_fricative_s },
      { id: 'art010_d', text: 'لا يستطيع التقليد حتى مع المساعدة', score: 0, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m }
    ]
  },
  { 
    id: 'art011', 
    question: 'ثبات النطق - عند تكرار نفس الكلمة 3 مرات، هل الخطأ نفسه؟',
    category: 'consistency',
    ageGroup: 28,
    options: [
      { id: 'art011_a', text: 'متسق جداً - نفس الخطأ في كل مرة', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_initial },
      { id: 'art011_b', text: 'معظم الأوقات متسق', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial },
      { id: 'art011_c', text: 'متغير - أخطاء مختلفة في محاولات مختلفة', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_final },
      { id: 'art011_d', text: 'غير متسق جداً - يختلف كل مرة', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }
    ]
  },
  { 
    id: 'art012', 
    question: 'وضوح الكلام العام - في الحوار الطبيعي، كم نسبة فهم كلامه؟',
    category: 'intelligibility',
    ageGroup: 30,
    options: [
      { id: 'art012_a', text: 'واضح جداً - 90-100% يفهمونه بسهولة', score: 3, imageUrl: CLINICAL_IMAGES.articulation_clarity_high },
      { id: 'art012_b', text: 'واضح - 75-89% يفهمونه بشكل عام', score: 2, imageUrl: CLINICAL_IMAGES.articulation_clarity_medium },
      { id: 'art012_c', text: 'غير واضح - 50-74% قد يحتاج تكرار', score: 1, imageUrl: CLINICAL_IMAGES.articulation_clarity_low },
      { id: 'art012_d', text: 'غير واضح جداً - <50% بالكاد يفهمونه', score: 0, imageUrl: CLINICAL_IMAGES.articulation_clarity_none }
    ]
  },
];

// ===== 4. PHONOLOGY: Phonological Processes in Connected Speech =====
// REAL CLINICAL METHOD: Analyze connected speech for PRESENCE of specific phonological processes
// Scoring: BINARY - process present (1) or absent (3), plus frequency noted
const phonologyQuestions: AssessmentQuestion[] = [
  { 
    id: 'phon001', 
    question: 'حذف الصامت النهائي - الطفل يقول "كِ" بدل "كتاب"',
    category: 'final_consonant_deletion',
    ageGroup: 24,
    options: [
      { id: 'ph001_a', text: 'غائب تماماً - الطفل لا يحذف الأصوات النهائية', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern1 },
      { id: 'ph001_b', text: 'نادر جداً - يحذف أحياناً قليلة جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern2 },
      { id: 'ph001_c', text: 'موجود - يحذف بشكل ملحوظ في عدة كلمات', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern3 },
      { id: 'ph001_d', text: 'شائع جداً - يحذف معظم الأصوات النهائية', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern4 }
    ]
  },
  { 
    id: 'phon002', 
    question: 'استبدال الاحتكاك بالانفجار - يقول "ب" أو "ت" بدل "ف" أو "س"',
    category: 'stopping',
    ageGroup: 26,
    options: [
      { id: 'ph002_a', text: 'غائب - الطفل يستخدم الاحتكاكات بشكل صحيح', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern5 },
      { id: 'ph002_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern6 },
      { id: 'ph002_c', text: 'موجود - يحول الاحتكاكات إلى انفجارات في عدة كلمات', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern7 },
      { id: 'ph002_d', text: 'شائع جداً - يفعل هذا باستمرار', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern8 }
    ]
  },
  { 
    id: 'phon003', 
    question: 'استبدال الخلفي بالأمامي (Fronting) - يقول "ت" بدل "ك"',
    category: 'fronting_velars',
    ageGroup: 26,
    options: [
      { id: 'ph003_a', text: 'غائب - ينطق الخلفيات بشكل صحيح', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern9 },
      { id: 'ph003_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern10 },
      { id: 'ph003_c', text: 'موجود - يستبدل الخلفيات بأمامية بشكل ملحوظ', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern11 },
      { id: 'ph003_d', text: 'شائع جداً - يفعل دائماً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern12 }
    ]
  },
  { 
    id: 'phon004', 
    question: 'تقليل المقاطع - يقول "فرولة" بدل "فراولة"',
    category: 'syllable_reduction',
    ageGroup: 28,
    options: [
      { id: 'ph004_a', text: 'غائب - الطفل يحتفظ بجميع المقاطع', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern1 },
      { id: 'ph004_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern2 },
      { id: 'ph004_c', text: 'موجود - يحذف مقاطع في كلمات عديدة', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern3 },
      { id: 'ph004_d', text: 'شائع جداً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern4 }
    ]
  },
  { 
    id: 'phon005', 
    question: 'المشاركة/التماثل (Assimilation) - يقول "بابا" بدل "أبي"',
    category: 'assimilation',
    ageGroup: 26,
    options: [
      { id: 'ph005_a', text: 'غائب - الأصوات مختلفة وواضحة', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern5 },
      { id: 'ph005_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern6 },
      { id: 'ph005_c', text: 'موجود - أصوات متطابقة في كلمات معينة', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern7 },
      { id: 'ph005_d', text: 'شائع جداً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern8 }
    ]
  },
  { 
    id: 'phon006', 
    question: 'تشويه الصوت - يحاول نطق الصوت لكن بطريقة خاطئة (ليس استبدالاً)',
    category: 'distortion',
    ageGroup: 28,
    options: [
      { id: 'ph006_a', text: 'غائب - الأصوات سليمة', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern9 },
      { id: 'ph006_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern10 },
      { id: 'ph006_c', text: 'موجود - نطق مشوه لعدة أصوات', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern11 },
      { id: 'ph006_d', text: 'شائع جداً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern12 }
    ]
  },
  { 
    id: 'phon007', 
    question: 'إضافة صامت (Epenthesis) - يقول "كِلام" بدل "كلام"',
    category: 'epenthesis',
    ageGroup: 30,
    options: [
      { id: 'ph007_a', text: 'غائب - بدون إضافة أصوات', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern1 },
      { id: 'ph007_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern2 },
      { id: 'ph007_c', text: 'موجود - يضيف أصوات في كلمات معينة', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern3 },
      { id: 'ph007_d', text: 'شائع جداً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern4 }
    ]
  },
  { 
    id: 'phon008', 
    question: 'عكس الأصوات/الترتيب (Metathesis) - يقول "لسان" بدل "سانل"',
    category: 'metathesis',
    ageGroup: 32,
    options: [
      { id: 'ph008_a', text: 'غائب - ترتيب الأصوات سليم', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern5 },
      { id: 'ph008_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern6 },
      { id: 'ph008_c', text: 'موجود - يبدل الأصوات ترتيبها أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern7 },
      { id: 'ph008_d', text: 'شائع جداً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern8 }
    ]
  },
  { 
    id: 'phon009', 
    question: 'الجمع بين الصوت المركب/المقطع - مشاكل في مقاطع معقدة',
    category: 'cluster_reduction',
    ageGroup: 30,
    options: [
      { id: 'ph009_a', text: 'غائب - ينطق المقاطع المركبة بشكل صحيح', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern9 },
      { id: 'ph009_b', text: 'نادر جداً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern10 },
      { id: 'ph009_c', text: 'موجود - مشاكل في نطق المقاطع المركبة', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern11 },
      { id: 'ph009_d', text: 'شائع جداً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern12 }
    ]
  },
  { 
    id: 'phon010', 
    question: 'مشاكل النبر والإيقاع - كلام بنبر غريب أو إيقاع معطوب',
    category: 'prosody_stress',
    ageGroup: 32,
    options: [
      { id: 'ph010_a', text: 'طبيعي - نبر وإيقاع سليم', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern1 },
      { id: 'ph010_b', text: 'خفيف - نبر غير دقيق قليلاً', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern2 },
      { id: 'ph010_c', text: 'ملحوظ - مشاكل نبر واضحة', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern3 },
      { id: 'ph010_d', text: 'شديد - نبر وإيقاع معطوب', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern4 }
    ]
  },
  { 
    id: 'phon011', 
    question: 'الحفاظ على التباينات - هل الأصوات المختلفة تبدو مختلفة؟',
    category: 'contrast_preservation',
    ageGroup: 32,
    options: [
      { id: 'ph011_a', text: 'حفاظ ممتاز - جميع الأصوات مختلفة وواضحة', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern5 },
      { id: 'ph011_b', text: 'حفاظ جيد - معظم الأصوات مختلفة', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern6 },
      { id: 'ph011_c', text: 'حفاظ ضعيف - أصوات متشابهة متكررة', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern7 },
      { id: 'ph011_d', text: 'حفاظ ضعيف جداً - معظم الأصوات متشابهة', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern8 }
    ]
  },
  { 
    id: 'phon012', 
    question: 'التأثير على الكلام بشكل عام - كم مشكلة صوتية يوجد إجمالاً؟',
    category: 'overall_phonological_severity',
    ageGroup: 34,
    options: [
      { id: 'ph012_a', text: 'عادي - كلام واضح بدون مشاكل صوتية كبيرة', score: 3, imageUrl: CLINICAL_IMAGES.phonology_pattern9 },
      { id: 'ph012_b', text: 'خفيف - مشاكل صوتية قليلة ملحوظة', score: 2, imageUrl: CLINICAL_IMAGES.phonology_pattern10 },
      { id: 'ph012_c', text: 'معتدل - مشاكل صوتية واضحة', score: 1, imageUrl: CLINICAL_IMAGES.phonology_pattern11 },
      { id: 'ph012_d', text: 'شديد - مشاكل صوتية كثيرة جداً', score: 0, imageUrl: CLINICAL_IMAGES.phonology_pattern12 }
    ]
  },
];

// ===== 5. FLUENCY: Disfluency Counting in Continuous Speech =====
// REAL CLINICAL METHOD: Count specific disfluency types per 100 words in conversation
// Scoring: Frequency rate (per 100 words) + speech rate in WPM
const fluencyQuestions: AssessmentQuestion[] = [
  { 
    id: 'fl001', 
    question: 'تكرارات الأصوات - كم مرة يكرر صوت واحد (مثل "ب-ب-بابا")؟',
    category: 'sound_repetitions',
    ageGroup: 30,
    options: [
      { id: 'f001_a', text: 'صفر في الدقيقة', score: 3, imageUrl: CLINICAL_IMAGES.fluency_smooth1 },
      { id: 'f001_b', text: '1-2 تكرار في الدقيقة', score: 2, imageUrl: CLINICAL_IMAGES.fluency_smooth2 },
      { id: 'f001_c', text: '3-5 تكرارات في الدقيقة', score: 1, imageUrl: CLINICAL_IMAGES.fluency_smooth3 },
      { id: 'f001_d', text: 'أكثر من 5 تكرارات في الدقيقة', score: 0, imageUrl: CLINICAL_IMAGES.fluency_smooth4 }
    ]
  },
  { 
    id: 'fl002', 
    question: 'تكرارات المقاطع - كم مرة يكرر مقطع (مثل "ما-ما-مازة")؟',
    category: 'syllable_repetitions',
    ageGroup: 32,
    options: [
      { id: 'f002_a', text: 'صفر في الدقيقة', score: 3, imageUrl: CLINICAL_IMAGES.fluency_rate1 },
      { id: 'f002_b', text: '1 تكرار في الدقيقة', score: 2, imageUrl: CLINICAL_IMAGES.fluency_rate2 },
      { id: 'f002_c', text: '2-3 تكرارات في الدقيقة', score: 1, imageUrl: CLINICAL_IMAGES.fluency_rate3 },
      { id: 'f002_d', text: 'أكثر من 3 تكرارات في الدقيقة', score: 0, imageUrl: CLINICAL_IMAGES.fluency_rate4 }
    ]
  },
  { 
    id: 'fl003', 
    question: 'استطالات - كم مرة يطيل صوت واحد (مثل "مممممازة")؟',
    category: 'prolongations',
    ageGroup: 30,
    options: [
      { id: 'f003_a', text: 'صفر في الدقيقة', score: 3, imageUrl: CLINICAL_IMAGES.fluency_anxiety1 },
      { id: 'f003_b', text: '1 استطالة في الدقيقة', score: 2, imageUrl: CLINICAL_IMAGES.fluency_anxiety2 },
      { id: 'f003_c', text: '2-3 استطالات في الدقيقة', score: 1, imageUrl: CLINICAL_IMAGES.fluency_anxiety3 },
      { id: 'f003_d', text: 'أكثر من 3 استطالات في الدقيقة', score: 0, imageUrl: CLINICAL_IMAGES.fluency_anxiety4 }
    ]
  },
  { 
    id: 'fl004', 
    question: 'انقطاعات (Blocks) - كم مرة يتوقف فجأة بدون صوت؟',
    category: 'blocks',
    ageGroup: 32,
    options: [
      { id: 'f004_a', text: 'صفر في الدقيقة', score: 3, imageUrl: CLINICAL_IMAGES.fluency_smooth1 },
      { id: 'f004_b', text: '1 انقطاع في الدقيقة', score: 2, imageUrl: CLINICAL_IMAGES.fluency_smooth2 },
      { id: 'f004_c', text: '2-3 انقطاعات في الدقيقة', score: 1, imageUrl: CLINICAL_IMAGES.fluency_smooth3 },
      { id: 'f004_d', text: 'أكثر من 3 انقطاعات في الدقيقة', score: 0, imageUrl: CLINICAL_IMAGES.fluency_smooth4 }
    ]
  },
  { 
    id: 'fl005', 
    question: 'سرعة الكلام - كم كلمة ينطق في الدقيقة الواحدة؟',
    category: 'speech_rate',
    ageGroup: 32,
    options: [
      { id: 'f005_a', text: '150+ كلمة/دقيقة - سرعة طبيعية أو أسرع', score: 3, imageUrl: CLINICAL_IMAGES.fluency_rate1 },
      { id: 'f005_b', text: '130-149 كلمة/دقيقة - قريب من الطبيعي', score: 2, imageUrl: CLINICAL_IMAGES.fluency_rate2 },
      { id: 'f005_c', text: '100-129 كلمة/دقيقة - أبطأ من الطبيعي', score: 1, imageUrl: CLINICAL_IMAGES.fluency_rate3 },
      { id: 'f005_d', text: '<100 كلمة/دقيقة - بطيء جداً', score: 0, imageUrl: CLINICAL_IMAGES.fluency_rate4 }
    ]
  },
  { 
    id: 'fl006', 
    question: 'تأثير التكيف - عند إعادة القراءة، هل يتحسن الكلام؟',
    category: 'adaptation_effect',
    ageGroup: 34,
    options: [
      { id: 'f006_a', text: 'تحسن كبير - تقليل واضح في الأعراض', score: 3, imageUrl: CLINICAL_IMAGES.fluency_anxiety1 },
      { id: 'f006_b', text: 'تحسن معتدل - تقليل بسيط', score: 2, imageUrl: CLINICAL_IMAGES.fluency_anxiety2 },
      { id: 'f006_c', text: 'تحسن طفيف جداً', score: 1, imageUrl: CLINICAL_IMAGES.fluency_anxiety3 },
      { id: 'f006_d', text: 'بدون تحسن', score: 0, imageUrl: CLINICAL_IMAGES.fluency_anxiety4 }
    ]
  },
  { 
    id: 'fl007', 
    question: 'السلوكيات الثانوية - هل يوجد توتر في الوجه/الرقبة؟',
    category: 'secondary_behaviors',
    ageGroup: 32,
    options: [
      { id: 'f007_a', text: 'بدون توتر ظاهر', score: 3, imageUrl: CLINICAL_IMAGES.fluency_smooth1 },
      { id: 'f007_b', text: 'توتر خفيف - ملحوظ قليلاً', score: 2, imageUrl: CLINICAL_IMAGES.fluency_smooth2 },
      { id: 'f007_c', text: 'توتر واضح - مرئي بوضوح', score: 1, imageUrl: CLINICAL_IMAGES.fluency_smooth3 },
      { id: 'f007_d', text: 'توتر شديد - مشاكل حركية واضحة', score: 0, imageUrl: CLINICAL_IMAGES.fluency_smooth4 }
    ]
  },
  { 
    id: 'fl008', 
    question: 'التجنب - هل يتجنب كلمات معينة أو مواقف؟',
    category: 'avoidance',
    ageGroup: 34,
    options: [
      { id: 'f008_a', text: 'بدون تجنب - يحاول كل شيء', score: 3, imageUrl: CLINICAL_IMAGES.fluency_rate1 },
      { id: 'f008_b', text: 'تجنب خفيف - تجنب نادر', score: 2, imageUrl: CLINICAL_IMAGES.fluency_rate2 },
      { id: 'f008_c', text: 'تجنب معتدل - يتجنب كلمات معينة', score: 1, imageUrl: CLINICAL_IMAGES.fluency_rate3 },
      { id: 'f008_d', text: 'تجنب كبير - يتجنب الكثير', score: 0, imageUrl: CLINICAL_IMAGES.fluency_rate4 }
    ]
  },
  { 
    id: 'fl009', 
    question: 'الوعي والقلق - هل يبدو قلقاً من كلامه؟',
    category: 'awareness_anxiety',
    ageGroup: 32,
    options: [
      { id: 'f009_a', text: 'بدون وعي أو قلق - يتحدث بطبيعة', score: 3, imageUrl: CLINICAL_IMAGES.fluency_anxiety1 },
      { id: 'f009_b', text: 'وعي خفيف - قلق نادر', score: 2, imageUrl: CLINICAL_IMAGES.fluency_anxiety2 },
      { id: 'f009_c', text: 'وعي معتدل - قلق واضح أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.fluency_anxiety3 },
      { id: 'f009_d', text: 'وعي كبير - قلق واضح جداً', score: 0, imageUrl: CLINICAL_IMAGES.fluency_anxiety4 }
    ]
  },
  { 
    id: 'fl010', 
    question: 'المراجعات - كم مرة يعيد كلمة أو جملة لتصحيح نفسه؟',
    category: 'revisions',
    ageGroup: 34,
    options: [
      { id: 'f010_a', text: 'نادر - تصحيحات طبيعية فقط', score: 3, imageUrl: CLINICAL_IMAGES.fluency_smooth1 },
      { id: 'f010_b', text: 'خفيف - 1-2 تصحيح في الدقيقة', score: 2, imageUrl: CLINICAL_IMAGES.fluency_smooth2 },
      { id: 'f010_c', text: 'معتدل - 3-5 تصحيحات في الدقيقة', score: 1, imageUrl: CLINICAL_IMAGES.fluency_smooth3 },
      { id: 'f010_d', text: 'متكرر جداً - أكثر من 6 تصحيحات في الدقيقة', score: 0, imageUrl: CLINICAL_IMAGES.fluency_smooth4 }
    ]
  },
  { 
    id: 'fl011', 
    question: 'الكلمات الفارغة (فواصل اللاإرادية) - "أه"، "يعني"، "إحنا"',
    category: 'interjections',
    ageGroup: 34,
    options: [
      { id: 'f011_a', text: 'نادر - استخدام طبيعي', score: 3, imageUrl: CLINICAL_IMAGES.fluency_rate1 },
      { id: 'f011_b', text: 'خفيف - 1-2 في الدقيقة', score: 2, imageUrl: CLINICAL_IMAGES.fluency_rate2 },
      { id: 'f011_c', text: 'معتدل - 3-5 في الدقيقة', score: 1, imageUrl: CLINICAL_IMAGES.fluency_rate3 },
      { id: 'f011_d', text: 'متكرر جداً - أكثر من 6 في الدقيقة', score: 0, imageUrl: CLINICAL_IMAGES.fluency_rate4 }
    ]
  },
  { 
    id: 'fl012', 
    question: 'التأثير الوظيفي - كيف يؤثر على التواصل اليومي والعلاقات الاجتماعية؟',
    category: 'functional_impact',
    ageGroup: 36,
    options: [
      { id: 'f012_a', text: 'بدون تأثير - تواصل طبيعي كامل', score: 3, imageUrl: CLINICAL_IMAGES.fluency_anxiety1 },
      { id: 'f012_b', text: 'تأثير خفيف - يلاحظه قليل من الناس', score: 2, imageUrl: CLINICAL_IMAGES.fluency_anxiety2 },
      { id: 'f012_c', text: 'تأثير معتدل - يقيد التواصل أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.fluency_anxiety3 },
      { id: 'f012_d', text: 'تأثير كبير - يقيد التواصل والحياة الاجتماعية كثيراً', score: 0, imageUrl: CLINICAL_IMAGES.fluency_anxiety4 }
    ]
  },
];

// ===== 6. VOICE: GRBAS Perceptual Voice Quality Parameters =====
// REAL CLINICAL METHOD: Listen to sustained /a/ + conversation, rate Grade, Roughness, Breathiness, Asthenia, Strain
// Scoring: Each parameter 0-3 (0=normal, 1=mild, 2=moderate, 3=severe)
const voiceQuestions: AssessmentQuestion[] = [
  { 
    id: 'vo001', 
    question: 'الدرجة (Grade) - ما مستوى سوء جودة الصوت الكلي؟',
    category: 'voice_grade',
    ageGroup: 30,
    options: [
      { id: 'v001_a', text: '0 - صوت طبيعي تماماً، بدون مشاكل', score: 3, imageUrl: CLINICAL_IMAGES.voice_pitch_normal },
      { id: 'v001_b', text: '1 - شذوذ خفيف، يكاد يلاحظ', score: 2, imageUrl: CLINICAL_IMAGES.voice_pitch_high },
      { id: 'v001_c', text: '2 - شذوذ معتدل، ملحوظ واضح', score: 1, imageUrl: CLINICAL_IMAGES.voice_pitch_low },
      { id: 'v001_d', text: '3 - شذوذ شديد، مشكلة واضحة جداً', score: 0, imageUrl: CLINICAL_IMAGES.voice_pitch_varied }
    ]
  },
  { 
    id: 'vo002', 
    question: 'الخشونة (Roughness) - هل الصوت أجش أو خشن؟',
    category: 'voice_roughness',
    ageGroup: 32,
    options: [
      { id: 'v002_a', text: '0 - سلس تماماً، بدون خشونة', score: 3, imageUrl: CLINICAL_IMAGES.voice_quality_clear },
      { id: 'v002_b', text: '1 - خشونة خفيفة، بالكاد تسمع', score: 2, imageUrl: CLINICAL_IMAGES.voice_quality_breathy },
      { id: 'v002_c', text: '2 - خشونة معتدلة، أجش واضح', score: 1, imageUrl: CLINICAL_IMAGES.voice_quality_hoarse },
      { id: 'v002_d', text: '3 - خشونة شديدة، بحة شديدة', score: 0, imageUrl: CLINICAL_IMAGES.voice_quality_nasal }
    ]
  },
  { 
    id: 'vo003', 
    question: 'الهواء الزائد (Breathiness) - هل يسمع نفس أو هواء في الصوت؟',
    category: 'voice_breathiness',
    ageGroup: 30,
    options: [
      { id: 'v003_a', text: '0 - بدون هواء زائد، مكتوم تماماً', score: 3, imageUrl: CLINICAL_IMAGES.voice_loud_strong },
      { id: 'v003_b', text: '1 - هواء زائد خفيف، بالكاد يسمع', score: 2, imageUrl: CLINICAL_IMAGES.voice_moderate },
      { id: 'v003_c', text: '2 - هواء زائد معتدل، سماع واضح', score: 1, imageUrl: CLINICAL_IMAGES.voice_soft_weak },
      { id: 'v003_d', text: '3 - هواء زائد شديد، همسة واضحة', score: 0, imageUrl: CLINICAL_IMAGES.voice_loud_example }
    ]
  },
  { 
    id: 'vo004', 
    question: 'الإجهاد/الضعف (Asthenia) - هل الصوت ضعيف أو مجهد؟',
    category: 'voice_asthenia',
    ageGroup: 32,
    options: [
      { id: 'v004_a', text: '0 - قوة طبيعية، بدون ضعف', score: 3, imageUrl: CLINICAL_IMAGES.voice_endurance_good },
      { id: 'v004_b', text: '1 - ضعف خفيف، قوة أقل قليلاً', score: 2, imageUrl: CLINICAL_IMAGES.voice_endurance_fair },
      { id: 'v004_c', text: '2 - ضعف معتدل، قوة قليلة', score: 1, imageUrl: CLINICAL_IMAGES.voice_endurance_poor },
      { id: 'v004_d', text: '3 - ضعف شديد، صوت جداً ضعيف', score: 0, imageUrl: CLINICAL_IMAGES.voice_endurance_fatigued }
    ]
  },
  { 
    id: 'vo005', 
    question: 'الإجهاد (Strain) - هل الصوت متوتراً أو مجهوداً؟',
    category: 'voice_strain',
    ageGroup: 32,
    options: [
      { id: 'v005_a', text: '0 - بدون إجهاد، طبيعي تماماً', score: 3, imageUrl: CLINICAL_IMAGES.voice_quality_clear },
      { id: 'v005_b', text: '1 - إجهاد خفيف، توتر قليل', score: 2, imageUrl: CLINICAL_IMAGES.voice_quality_breathy },
      { id: 'v005_c', text: '2 - إجهاد معتدل، توتر واضح', score: 1, imageUrl: CLINICAL_IMAGES.voice_quality_hoarse },
      { id: 'v005_d', text: '3 - إجهاد شديد، صوت متوتر جداً', score: 0, imageUrl: CLINICAL_IMAGES.voice_quality_nasal }
    ]
  },
  { 
    id: 'vo006', 
    question: 'الطبقة (Pitch) - هل الطبقة طبيعية بالنسبة للعمر والجنس؟',
    category: 'voice_pitch_level',
    ageGroup: 32,
    options: [
      { id: 'v006_a', text: 'طبيعية تماماً - طبقة صحيحة للعمر/الجنس', score: 3, imageUrl: CLINICAL_IMAGES.voice_pitch_normal },
      { id: 'v006_b', text: 'قليلة الارتفاع أو الانخفاض', score: 2, imageUrl: CLINICAL_IMAGES.voice_pitch_high },
      { id: 'v006_c', text: 'مرتفعة أو منخفضة بشكل ملحوظ', score: 1, imageUrl: CLINICAL_IMAGES.voice_pitch_low },
      { id: 'v006_d', text: 'غير طبيعية جداً - مشكلة طبقة واضحة', score: 0, imageUrl: CLINICAL_IMAGES.voice_pitch_varied }
    ]
  },
  { 
    id: 'vo007', 
    question: 'الأنفية (Nasality) - هل يخرج هواء من الأنف عند الكلام؟',
    category: 'voice_nasality',
    ageGroup: 32,
    options: [
      { id: 'v007_a', text: 'طبيعي - بدون رنين أنفي', score: 3, imageUrl: CLINICAL_IMAGES.voice_quality_clear },
      { id: 'v007_b', text: 'خفيف - رنين أنفي بسيط', score: 2, imageUrl: CLINICAL_IMAGES.voice_quality_breathy },
      { id: 'v007_c', text: 'معتدل - رنين أنفي ملحوظ', score: 1, imageUrl: CLINICAL_IMAGES.voice_quality_hoarse },
      { id: 'v007_d', text: 'شديد - صوت أنفي كثير', score: 0, imageUrl: CLINICAL_IMAGES.voice_quality_nasal }
    ]
  },
  { 
    id: 'vo008', 
    question: 'تنوع الطبقة (Intonation) - هل الصوت ديناميكي أم رتيب؟',
    category: 'voice_intonation',
    ageGroup: 34,
    options: [
      { id: 'v008_a', text: 'متنوع طبيعياً - صوت حي وديناميكي', score: 3, imageUrl: CLINICAL_IMAGES.voice_pitch_varied },
      { id: 'v008_b', text: 'متنوع قليلاً - أقل ديناميكية', score: 2, imageUrl: CLINICAL_IMAGES.voice_pitch_high },
      { id: 'v008_c', text: 'تنوع محدود - صوت رتيب نسبياً', score: 1, imageUrl: CLINICAL_IMAGES.voice_pitch_low },
      { id: 'v008_d', text: 'رتيب تماماً - بدون تنوع في الطبقة', score: 0, imageUrl: CLINICAL_IMAGES.voice_pitch_normal }
    ]
  },
  { 
    id: 'vo009', 
    question: 'مستوى الصوت (Loudness) - هل الصوت مسموع وكافي؟',
    category: 'voice_loudness',
    ageGroup: 30,
    options: [
      { id: 'v009_a', text: 'طبيعي - سهل الاستماع، مناسب', score: 3, imageUrl: CLINICAL_IMAGES.voice_loud_strong },
      { id: 'v009_b', text: 'ضعيف قليلاً - يحتاج تركيز بسيط', score: 2, imageUrl: CLINICAL_IMAGES.voice_moderate },
      { id: 'v009_c', text: 'ضعيف - صعب الاستماع، يحتاج عناية', score: 1, imageUrl: CLINICAL_IMAGES.voice_soft_weak },
      { id: 'v009_d', text: 'ضعيف جداً - بالكاد مسموع', score: 0, imageUrl: CLINICAL_IMAGES.voice_loud_example }
    ]
  },
  { 
    id: 'vo010', 
    question: 'استقرار الصوت - هل الصوت ثابت أم يتذبذب؟',
    category: 'voice_stability',
    ageGroup: 34,
    options: [
      { id: 'v010_a', text: 'ثابت جداً - لا تذبذب', score: 3, imageUrl: CLINICAL_IMAGES.voice_endurance_good },
      { id: 'v010_b', text: 'معظم الأوقات ثابت - تذبذب نادر', score: 2, imageUrl: CLINICAL_IMAGES.voice_endurance_fair },
      { id: 'v010_c', text: 'تذبذب ملحوظ - عدم استقرار واضح', score: 1, imageUrl: CLINICAL_IMAGES.voice_endurance_poor },
      { id: 'v010_d', text: 'غير مستقر - تذبذب شديد ومتكرر', score: 0, imageUrl: CLINICAL_IMAGES.voice_endurance_fatigued }
    ]
  },
  { 
    id: 'vo011', 
    question: 'تحمل الصوت (Endurance) - هل يستطيع الكلام المستمر بدون إرهاق؟',
    category: 'voice_endurance',
    ageGroup: 34,
    options: [
      { id: 'v011_a', text: 'ممتاز - كلام مستمر طويل بدون تعب', score: 3, imageUrl: CLINICAL_IMAGES.voice_endurance_good },
      { id: 'v011_b', text: 'جيد - تعب خفيف بعد فترة طويلة', score: 2, imageUrl: CLINICAL_IMAGES.voice_endurance_fair },
      { id: 'v011_c', text: 'ضعيف - تعب سريع بعد دقائق', score: 1, imageUrl: CLINICAL_IMAGES.voice_endurance_poor },
      { id: 'v011_d', text: 'شديد - إرهاق صوتي سريع جداً', score: 0, imageUrl: CLINICAL_IMAGES.voice_endurance_fatigued }
    ]
  },
  { 
    id: 'vo012', 
    question: 'التأثير الوظيفي - كم مشكلة الصوت تؤثر على الحياة اليومية؟',
    category: 'voice_functional_impact',
    ageGroup: 36,
    options: [
      { id: 'v012_a', text: 'بدون تأثير - حياة طبيعية كاملة', score: 3, imageUrl: CLINICAL_IMAGES.voice_endurance_good },
      { id: 'v012_b', text: 'تأثير خفيف - مشاكل قليلة نادرة', score: 2, imageUrl: CLINICAL_IMAGES.voice_endurance_fair },
      { id: 'v012_c', text: 'تأثير معتدل - بعض التقيد في الأنشطة', score: 1, imageUrl: CLINICAL_IMAGES.voice_endurance_poor },
      { id: 'v012_d', text: 'تأثير كبير - تقيد كبير في الحياة اليومية', score: 0, imageUrl: CLINICAL_IMAGES.voice_endurance_fatigued }
    ]
  },
];

// ===== 7. HEARING: Behavioral Auditory Observation =====
// REAL CLINICAL METHOD: Observe behavioral responses to sounds at different frequencies/loudness
// Scoring: Response quality and latency
const hearingQuestions: AssessmentQuestion[] = [
  { 
    id: 'hr001', 
    question: 'الاستجابة لأصوات البيئة - كيف يستجيب الطفل للأصوات من حوله؟',
    category: 'environmental_sounds',
    ageGroup: 18,
    options: [
      { id: 'h001_a', text: 'استجابة فورية وثابتة - يستجيب دائماً', score: 3, imageUrl: CLINICAL_IMAGES.hearing_tone1 },
      { id: 'h001_b', text: 'استجابة منتظمة - يستجيب معظم الأحيان', score: 2, imageUrl: CLINICAL_IMAGES.hearing_tone2 },
      { id: 'h001_c', text: 'استجابة غير منتظمة - يستجيب أحياناً فقط', score: 1, imageUrl: CLINICAL_IMAGES.hearing_tone3 },
      { id: 'h001_d', text: 'بدون استجابة واضحة - نادراً أو أبداً', score: 0, imageUrl: CLINICAL_IMAGES.hearing_tone4 }
    ]
  },
  { 
    id: 'hr002', 
    question: 'تحديد مصدر الصوت - عندما يسمع صوت، هل ينظر باتجاهه؟',
    category: 'sound_localization',
    ageGroup: 24,
    options: [
      { id: 'h002_a', text: 'تحديد دقيق وسريع - يشير إلى المصدر مباشرة', score: 3, imageUrl: CLINICAL_IMAGES.hearing_discrimination1 },
      { id: 'h002_b', text: 'تحديد تقريبي - ينظر للمنطقة العامة', score: 2, imageUrl: CLINICAL_IMAGES.hearing_discrimination2 },
      { id: 'h002_c', text: 'تحديد ضعيف أو متأخر - محاولة ضعيفة', score: 1, imageUrl: CLINICAL_IMAGES.hearing_discrimination3 },
      { id: 'h002_d', text: 'لا يحدد المصدر - لا استجابة موجهة', score: 0, imageUrl: CLINICAL_IMAGES.hearing_discrimination4 }
    ]
  },
  { 
    id: 'hr003', 
    question: 'تمييز الأصوات المختلفة - هل يفرق بين /س/ و /ش/ المختلفان؟',
    category: 'phoneme_discrimination',
    ageGroup: 26,
    options: [
      { id: 'h003_a', text: 'تمييز دقيق وسريع - يرد بشكل مختلف', score: 3, imageUrl: CLINICAL_IMAGES.hearing_speech1 },
      { id: 'h003_b', text: 'تمييز معظم الأحيان - عادة يفرق', score: 2, imageUrl: CLINICAL_IMAGES.hearing_speech2 },
      { id: 'h003_c', text: 'تمييز ضعيف أو متأخر - يخطئ أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.hearing_speech3 },
      { id: 'h003_d', text: 'لا تمييز واضح - يعاملها نفس الشيء', score: 0, imageUrl: CLINICAL_IMAGES.hearing_speech4 }
    ]
  },
  { 
    id: 'hr004', 
    question: 'فهم الكلام المسموع - عند سماع كلمات بسيطة، هل يستجيب بشكل صحيح؟',
    category: 'word_comprehension',
    ageGroup: 28,
    options: [
      { id: 'h004_a', text: 'فهم فوري وثابت - يستجيب بدقة دائماً', score: 3, imageUrl: CLINICAL_IMAGES.hearing_processing1 },
      { id: 'h004_b', text: 'فهم معظم الأحيان - عادة يفهم', score: 2, imageUrl: CLINICAL_IMAGES.hearing_processing2 },
      { id: 'h004_c', text: 'فهم ضعيف - يحتاج تكرار متكرر', score: 1, imageUrl: CLINICAL_IMAGES.hearing_processing3 },
      { id: 'h004_d', text: 'فهم ضعيف جداً - نادراً يفهم', score: 0, imageUrl: CLINICAL_IMAGES.hearing_processing4 }
    ]
  },
  { 
    id: 'hr005', 
    question: 'الفهم مع الضوضاء - في بيئة صاخبة، هل يستطيع السماع والفهم؟',
    category: 'speech_in_noise',
    ageGroup: 32,
    options: [
      { id: 'h005_a', text: 'ممتاز - فهم واضح وثابت رغم الضوضاء', score: 3, imageUrl: CLINICAL_IMAGES.hearing_tone1 },
      { id: 'h005_b', text: 'جيد - فهم جيد معظم الوقت', score: 2, imageUrl: CLINICAL_IMAGES.hearing_tone2 },
      { id: 'h005_c', text: 'ضعيف - صعوبة واضحة مع الضوضاء', score: 1, imageUrl: CLINICAL_IMAGES.hearing_tone3 },
      { id: 'h005_d', text: 'شديد - لا يستطيع الفهم مع الضوضاء', score: 0, imageUrl: CLINICAL_IMAGES.hearing_tone4 }
    ]
  },
  { 
    id: 'hr006', 
    question: 'سرعة المعالجة السمعية - بعد سماع شيء، كم يستغرق للاستجابة؟',
    category: 'auditory_latency',
    ageGroup: 30,
    options: [
      { id: 'h006_a', text: 'معالجة فورية - <250ms استجابة فورية', score: 3, imageUrl: CLINICAL_IMAGES.hearing_discrimination1 },
      { id: 'h006_b', text: 'معالجة سريعة - 250-500ms استجابة سريعة', score: 2, imageUrl: CLINICAL_IMAGES.hearing_discrimination2 },
      { id: 'h006_c', text: 'معالجة بطيئة - 500ms-1s تأخير ملحوظ', score: 1, imageUrl: CLINICAL_IMAGES.hearing_discrimination3 },
      { id: 'h006_d', text: 'معالجة بطيئة جداً - >1s تأخير شديد', score: 0, imageUrl: CLINICAL_IMAGES.hearing_discrimination4 }
    ]
  },
  { 
    id: 'hr007', 
    question: 'الانتباه السمعي - هل يركز ويصغي للأصوات المهمة؟',
    category: 'auditory_attention',
    ageGroup: 32,
    options: [
      { id: 'h007_a', text: 'انتباه ممتاز - يركز ويصغي بسهولة دائماً', score: 3, imageUrl: CLINICAL_IMAGES.hearing_speech1 },
      { id: 'h007_b', text: 'انتباه جيد - يركز معظم الوقت', score: 2, imageUrl: CLINICAL_IMAGES.hearing_speech2 },
      { id: 'h007_c', text: 'انتباه ضعيف - يتشتت بسهولة', score: 1, imageUrl: CLINICAL_IMAGES.hearing_speech3 },
      { id: 'h007_d', text: 'انتباه ضعيف جداً - لا يركز', score: 0, imageUrl: CLINICAL_IMAGES.hearing_speech4 }
    ]
  },
  { 
    id: 'hr008', 
    question: 'الذاكرة السمعية - هل يتذكر سلسلة من الأصوات أو الكلمات؟',
    category: 'auditory_memory',
    ageGroup: 34,
    options: [
      { id: 'h008_a', text: 'ممتازة - يتذكر 5+ عناصر بدقة', score: 3, imageUrl: CLINICAL_IMAGES.hearing_processing1 },
      { id: 'h008_b', text: 'جيدة - يتذكر 3-4 عناصر', score: 2, imageUrl: CLINICAL_IMAGES.hearing_processing2 },
      { id: 'h008_c', text: 'ضعيفة - يتذكر عنصرين فقط', score: 1, imageUrl: CLINICAL_IMAGES.hearing_processing3 },
      { id: 'h008_d', text: 'ضعيفة جداً - عنصر واحد أو لا شيء', score: 0, imageUrl: CLINICAL_IMAGES.hearing_processing4 }
    ]
  },
  { 
    id: 'hr009', 
    question: 'تمييز درجة الصوت - هل يفرق بين الأصوات العالية والمنخفضة؟',
    category: 'pitch_discrimination',
    ageGroup: 28,
    options: [
      { id: 'h009_a', text: 'تمييز دقيق وسريع - يفرق بسهولة', score: 3, imageUrl: CLINICAL_IMAGES.hearing_tone1 },
      { id: 'h009_b', text: 'تمييز معظم الأحيان - عادة يفرق', score: 2, imageUrl: CLINICAL_IMAGES.hearing_tone2 },
      { id: 'h009_c', text: 'تمييز ضعيف - أحياناً يخطئ', score: 1, imageUrl: CLINICAL_IMAGES.hearing_tone3 },
      { id: 'h009_d', text: 'بدون تمييز - لا يفرق', score: 0, imageUrl: CLINICAL_IMAGES.hearing_tone4 }
    ]
  },
  { 
    id: 'hr010', 
    question: 'الاستجابة للموسيقى - هل يستجيب ويتفاعل مع الإيقاع أو الموسيقى؟',
    category: 'rhythm_response',
    ageGroup: 30,
    options: [
      { id: 'h010_a', text: 'استجابة ممتازة - يتفاعل واضح (تصفيق، رقص)', score: 3, imageUrl: CLINICAL_IMAGES.hearing_discrimination1 },
      { id: 'h010_b', text: 'استجابة جيدة - يتفاعل أحياناً', score: 2, imageUrl: CLINICAL_IMAGES.hearing_discrimination2 },
      { id: 'h010_c', text: 'استجابة ضعيفة - تفاعل قليل', score: 1, imageUrl: CLINICAL_IMAGES.hearing_discrimination3 },
      { id: 'h010_d', text: 'بدون استجابة - لا تفاعل ظاهر', score: 0, imageUrl: CLINICAL_IMAGES.hearing_discrimination4 }
    ]
  },
  { 
    id: 'hr011', 
    question: 'متابعة محادثة - عندما يتحدث أشخاص متعددين، هل يتابع؟',
    category: 'conversation_tracking',
    ageGroup: 36,
    options: [
      { id: 'h011_a', text: 'متابعة ممتازة - يتابع الحوار بسهولة', score: 3, imageUrl: CLINICAL_IMAGES.hearing_speech1 },
      { id: 'h011_b', text: 'متابعة جيدة - يتابع معظم الحوار', score: 2, imageUrl: CLINICAL_IMAGES.hearing_speech2 },
      { id: 'h011_c', text: 'متابعة ضعيفة - يفقد الخيط الأساسي', score: 1, imageUrl: CLINICAL_IMAGES.hearing_speech3 },
      { id: 'h011_d', text: 'لا يتابع - عاجز عن المتابعة', score: 0, imageUrl: CLINICAL_IMAGES.hearing_speech4 }
    ]
  },
  { 
    id: 'hr012', 
    question: 'الاستجابة للتعليمات المسموعة - عند إعطاؤه تعليمات، هل يتبعها؟',
    category: 'instruction_following',
    ageGroup: 32,
    options: [
      { id: 'h012_a', text: 'يتبع بدقة وسرعة - فهم فوري', score: 3, imageUrl: CLINICAL_IMAGES.hearing_processing1 },
      { id: 'h012_b', text: 'يتبع معظم الأحيان - فهم عام', score: 2, imageUrl: CLINICAL_IMAGES.hearing_processing2 },
      { id: 'h012_c', text: 'يتبع مع صعوبة - يحتاج تكرار', score: 1, imageUrl: CLINICAL_IMAGES.hearing_processing3 },
      { id: 'h012_d', text: 'لا يتبع - صعوبة كبيرة في الفهم', score: 0, imageUrl: CLINICAL_IMAGES.hearing_processing4 }
    ]
  },
];

// ===== 8. PRAGMATICS: Conversational Discourse Analysis =====
// REAL CLINICAL METHOD: Observe spontaneous conversation, assess social language appropriateness
// Scoring: Contextual appropriateness (not frequency) - is behavior suitable for social context?
const pragmaticsQuestions: AssessmentQuestion[] = [
  { 
    id: 'pr001', 
    question: 'تبادل الأدوار - هل ينتظر دوره ويرد بشكل طبيعي في المحادثة؟',
    category: 'turn_taking',
    ageGroup: 24,
    options: [
      { id: 'g001_a', text: 'ممتاز - تبديل طبيعي وسلس دائماً', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_discourse1 },
      { id: 'g001_b', text: 'جيد - تبديل طبيعي معظم الأحيان', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_discourse2 },
      { id: 'g001_c', text: 'ضعيف - ينقطع أحياناً أو ينتظر طويل', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_discourse3 },
      { id: 'g001_d', text: 'شديد - لا يحترم تبادل الأدوار إطلاقاً', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_discourse4 }
    ]
  },
  { 
    id: 'pr002', 
    question: 'الحفاظ على الموضوع - هل يبقى على الموضوع المطروح أم ينحرف؟',
    category: 'topic_maintenance',
    ageGroup: 26,
    options: [
      { id: 'g002_a', text: 'ممتاز - يحافظ على الموضوع دائماً', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_social1 },
      { id: 'g002_b', text: 'جيد - يحافظ معظم الأحيان', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_social2 },
      { id: 'g002_c', text: 'ضعيف - ينحرف عن الموضوع أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_social3 },
      { id: 'g002_d', text: 'شديد - ينحرف باستمرار', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_social4 }
    ]
  },
  { 
    id: 'pr003', 
    question: 'اللغة المجازية والتلميح - هل يفهم الكلام غير المباشر والسياق؟',
    category: 'figurative_language',
    ageGroup: 34,
    options: [
      { id: 'g003_a', text: 'ممتاز - يفهم السخرية والكناية والمجاز', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal1 },
      { id: 'g003_b', text: 'جيد - يفهم التلميحات البسيطة', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal2 },
      { id: 'g003_c', text: 'ضعيف - يفهم الكلام المباشر فقط', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal3 },
      { id: 'g003_d', text: 'شديد - لا يفهم أي كلام غير مباشر', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal4 }
    ]
  },
  { 
    id: 'pr004', 
    question: 'الحساسية الاجتماعية - هل يقرأ الإشارات الاجتماعية الدقيقة؟',
    category: 'social_cues',
    ageGroup: 30,
    options: [
      { id: 'g004_a', text: 'حساس جداً - يفهم الإشارات الخفية', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_discourse1 },
      { id: 'g004_b', text: 'حساس - يفهم الإشارات الواضحة', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_discourse2 },
      { id: 'g004_c', text: 'غير حساس - يفقد الإشارات أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_discourse3 },
      { id: 'g004_d', text: 'غير حساس جداً - لا يقرأ الإشارات', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_discourse4 }
    ]
  },
  { 
    id: 'pr005', 
    question: 'الاتصال البصري - هل يحافظ على تواصل بصري مناسب؟',
    category: 'eye_contact',
    ageGroup: 28,
    options: [
      { id: 'g005_a', text: 'متوازن - اتصال بصري طبيعي ومريح', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_social1 },
      { id: 'g005_b', text: 'جيد - اتصال بصري معظم الوقت', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_social2 },
      { id: 'g005_c', text: 'ضعيف - اتصال بصري قليل أو محرج', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_social3 },
      { id: 'g005_d', text: 'غياب شبه تام - لا اتصال بصري', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_social4 }
    ]
  },
  { 
    id: 'pr006', 
    question: 'الإشارات غير اللفظية - هل يستخدم إيماءات مناسبة للسياق؟',
    category: 'nonverbal_cues',
    ageGroup: 30,
    options: [
      { id: 'g006_a', text: 'غني - إيماءات متنوعة وملائمة دائماً', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal1 },
      { id: 'g006_b', text: 'معقول - إيماءات مناسبة معظماً', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal2 },
      { id: 'g006_c', text: 'محدود - إيماءات قليلة أو غير مناسبة أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal3 },
      { id: 'g006_d', text: 'غياب شبه تام - لا إيماءات أو غير مناسبة', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal4 }
    ]
  },
  { 
    id: 'pr007', 
    question: 'الطلب المهذب - هل يطلب الأشياء بطريقة اجتماعية مناسبة؟',
    category: 'politeness',
    ageGroup: 28,
    options: [
      { id: 'g007_a', text: 'ممتاز - طلب مهذب وملائم دائماً', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_narrative1 },
      { id: 'g007_b', text: 'جيد - طلب مهذب معظم الأحيان', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_narrative2 },
      { id: 'g007_c', text: 'ضعيف - طلب مباشر أحياناً بدون احترام', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_narrative3 },
      { id: 'g007_d', text: 'شديد - طلب مباشر بدون أدب دائماً', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_narrative4 }
    ]
  },
  { 
    id: 'pr008', 
    question: 'الاعتذار والتقدير - هل يستخدمها بشكل طبيعي وملائم؟',
    category: 'social_conventions',
    ageGroup: 30,
    options: [
      { id: 'g008_a', text: 'ممتاز - استخدام طبيعي وملائم دائماً', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_discourse1 },
      { id: 'g008_b', text: 'جيد - استخدام معظم الأحيان', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_discourse2 },
      { id: 'g008_c', text: 'ضعيف - استخدام نادر أو غير مناسب', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_discourse3 },
      { id: 'g008_d', text: 'غياب شبه تام - لا يستخدمها', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_discourse4 }
    ]
  },
  { 
    id: 'pr009', 
    question: 'الفكاهة والسخرية - هل يفهم ويستخدم الفكاهة بشكل ملائم؟',
    category: 'humor',
    ageGroup: 34,
    options: [
      { id: 'g009_a', text: 'ممتاز - يفهم ويستخدم السخرية والفكاهة', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_social1 },
      { id: 'g009_b', text: 'جيد - يفهم النكات البسيطة', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_social2 },
      { id: 'g009_c', text: 'ضعيف - يفهم الفكاهة المباشرة فقط', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_social3 },
      { id: 'g009_d', text: 'شديد - لا يفهم الفكاهة', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_social4 }
    ]
  },
  { 
    id: 'pr010', 
    question: 'السرد القصصي - هل يحكي القصص بطريقة منطقية وتفاعلية؟',
    category: 'narrative_skills',
    ageGroup: 32,
    options: [
      { id: 'g010_a', text: 'ممتاز - قصة منطقية مع تفاصيل وحوار', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal1 },
      { id: 'g010_b', text: 'جيد - قصة واضحة مع بعض التفاعل', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal2 },
      { id: 'g010_c', text: 'ضعيف - قصة بدون تفاعل أو منطق', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal3 },
      { id: 'g010_d', text: 'شديد - لا يستطيع السرد', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_nonverbal4 }
    ]
  },
  { 
    id: 'pr011', 
    question: 'الإجابة الملائمة - هل يجيب بطريقة ملائمة للسياق؟',
    category: 'response_appropriateness',
    ageGroup: 30,
    options: [
      { id: 'g011_a', text: 'ممتاز - إجابات ملائمة دائماً', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_narrative1 },
      { id: 'g011_b', text: 'جيد - إجابات ملائمة معظم الأحيان', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_narrative2 },
      { id: 'g011_c', text: 'ضعيف - إجابات غير ملائمة أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_narrative3 },
      { id: 'g011_d', text: 'شديد - إجابات غير ملائمة دائماً', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_narrative4 }
    ]
  },
  { 
    id: 'pr012', 
    question: 'الكفاءة الاجتماعية العام - ما مستوى التفاعل الاجتماعي الكلي؟',
    category: 'overall_social_competence',
    ageGroup: 36,
    options: [
      { id: 'g012_a', text: 'ممتاز - تفاعل اجتماعي طبيعي وفعال', score: 3, imageUrl: CLINICAL_IMAGES.pragmatics_discourse1 },
      { id: 'g012_b', text: 'جيد - تفاعل مناسب معظم الأحيان', score: 2, imageUrl: CLINICAL_IMAGES.pragmatics_discourse2 },
      { id: 'g012_c', text: 'ضعيف - صعوبات اجتماعية واضحة', score: 1, imageUrl: CLINICAL_IMAGES.pragmatics_discourse3 },
      { id: 'g012_d', text: 'شديد - صعوبات اجتماعية كبيرة', score: 0, imageUrl: CLINICAL_IMAGES.pragmatics_discourse4 }
    ]
  },
];

export const ASSESSMENT_MODULES: AssessmentModule[] = [
  { id: 'language_receptive', nameAr: 'الاستقبال اللغوي', nameEn: 'Language Receptive', descriptionAr: 'فهم اللغة المسموعة', descriptionEn: 'Word-to-Picture Matching', icon: 'list', color: '#FF6B9D', questions: languageReceptiveQuestions },
  { id: 'language_expressive', nameAr: 'التعبير اللغوي', nameEn: 'Language Expressive', descriptionAr: 'إنتاج اللغة', descriptionEn: 'Picture Elicitation', icon: 'message-circle', color: '#4ECDC4', questions: languageExpressiveQuestions },
  { id: 'articulation', nameAr: 'النطق (الأصوات)', nameEn: 'Articulation', descriptionAr: 'دقة الأصوات الفردية', descriptionEn: 'Single-Word Articulation', icon: 'volume-2', color: '#FFD93D', questions: articulationQuestions },
  { id: 'phonology', nameAr: 'الأنماط الصوتية', nameEn: 'Phonology', descriptionAr: 'العمليات الصوتية في الكلام', descriptionEn: 'Phonological Process Analysis', icon: 'radio', color: '#6BCB77', questions: phonologyQuestions },
  { id: 'fluency', nameAr: 'الطلاقة', nameEn: 'Fluency', descriptionAr: 'سلاسة وسرعة الكلام', descriptionEn: 'Disfluency Analysis', icon: 'wind', color: '#95E1D3', questions: fluencyQuestions },
  { id: 'voice', nameAr: 'جودة الصوت', nameEn: 'Voice', descriptionAr: 'خصائص جودة الصوت (GRBAS)', descriptionEn: 'Voice Quality Scale', icon: 'mic', color: '#F38181', questions: voiceQuestions },
  { id: 'hearing', nameAr: 'السمع', nameEn: 'Hearing', descriptionAr: 'الاستجابة السمعية والمعالجة', descriptionEn: 'Auditory Observation', icon: 'headphones', color: '#AA96DA', questions: hearingQuestions },
  { id: 'pragmatics', nameAr: 'التواصل الاجتماعي', nameEn: 'Pragmatics', descriptionAr: 'استخدام اللغة في السياق الاجتماعي', descriptionEn: 'Discourse Analysis', icon: 'users', color: '#FCBAD3', questions: pragmaticsQuestions },
];
