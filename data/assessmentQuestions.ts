import type { AssessmentQuestion, AssessmentModule } from '@/types';
import { CLINICAL_IMAGES } from '@/constants/clinicalImages';

// ===== LANGUAGE RECEPTIVE: COMPREHENSION ABILITY (12 items) =====
const languageReceptiveQuestions: AssessmentQuestion[] = [
  { id: 'r001', question: 'يشير إلى أنفه عند القول "الأنف"', category: 'vocabulary_body_parts', ageGroup: 18, options: [{ id: 'r001_a', text: 'يشير بدقة', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_head }, { id: 'r001_b', text: 'إشارة تقريبية', score: 2, imageUrl: CLINICAL_IMAGES.receptive_body_hand }, { id: 'r001_c', text: 'إشارة خاطئة', score: 1, imageUrl: CLINICAL_IMAGES.receptive_body_foot }, { id: 'r001_d', text: 'لا يشير', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_ear }] },
  { id: 'r002', question: 'يفهم 5+ أسماء أشياء مألوفة (الكلب، القط، الطائر)', category: 'vocabulary_objects', ageGroup: 22, options: [{ id: 'r002_a', text: '5+ أشياء', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_dog }, { id: 'r002_b', text: '3-4 أشياء', score: 2, imageUrl: CLINICAL_IMAGES.receptive_animal_cat }, { id: 'r002_c', text: '1-2 شيء', score: 1, imageUrl: CLINICAL_IMAGES.receptive_animal_bird }, { id: 'r002_d', text: 'لا يفهم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }] },
  { id: 'r003', question: 'يستجيب لأوامر بسيطة (قف، اجلس)', category: 'instructions_simple', ageGroup: 24, options: [{ id: 'r003_a', text: 'فهم فوري', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_head }, { id: 'r003_b', text: 'فهم متأخر', score: 2, imageUrl: CLINICAL_IMAGES.receptive_body_hand }, { id: 'r003_c', text: 'فهم ضعيف', score: 1, imageUrl: CLINICAL_IMAGES.receptive_body_foot }, { id: 'r003_d', text: 'لا يفهم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_ear }] },
  { id: 'r004', question: 'يفهم الفارق بين "كبير" و"صغير"', category: 'concepts_size', ageGroup: 26, options: [{ id: 'r004_a', text: 'فهم واضح', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_dog }, { id: 'r004_b', text: 'فهم جزئي', score: 2, imageUrl: CLINICAL_IMAGES.receptive_animal_cat }, { id: 'r004_c', text: 'فهم ضعيف', score: 1, imageUrl: CLINICAL_IMAGES.receptive_animal_bird }, { id: 'r004_d', text: 'لا يفهم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }] },
  { id: 'r005', question: 'يفهم "في"، "على"، "تحت" (مفاهيم مكانية)', category: 'concepts_spatial', ageGroup: 28, options: [{ id: 'r005_a', text: 'الثلاثة بوضوح', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_head }, { id: 'r005_b', text: 'اثنان فقط', score: 2, imageUrl: CLINICAL_IMAGES.receptive_body_hand }, { id: 'r005_c', text: 'واحد فقط', score: 1, imageUrl: CLINICAL_IMAGES.receptive_body_foot }, { id: 'r005_d', text: 'لا يفهم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_ear }] },
  { id: 'r006', question: 'يفهم تعليمات من خطوتين', category: 'instructions_complex', ageGroup: 30, options: [{ id: 'r006_a', text: 'ينفذ بدقة', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_dog }, { id: 'r006_b', text: 'خطوة واحدة فقط', score: 2, imageUrl: CLINICAL_IMAGES.receptive_animal_cat }, { id: 'r006_c', text: 'فهم جزئي', score: 1, imageUrl: CLINICAL_IMAGES.receptive_animal_bird }, { id: 'r006_d', text: 'لا ينفذ', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }] },
  { id: 'r007', question: 'يعرّف 3+ أعضاء أسرة من الصور', category: 'vocabulary_people', ageGroup: 30, options: [{ id: 'r007_a', text: '3+ بدقة', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_head }, { id: 'r007_b', text: 'اثنان', score: 2, imageUrl: CLINICAL_IMAGES.receptive_body_head }, { id: 'r007_c', text: 'واحد فقط', score: 1, imageUrl: CLINICAL_IMAGES.receptive_body_head }, { id: 'r007_d', text: 'لا يعرّف', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_hand }] },
  { id: 'r008', question: 'يشير إلى 2+ ألوان أساسية (أحمر، أزرق، أصفر، أخضر)', category: 'concepts_colors', ageGroup: 30, options: [{ id: 'r008_a', text: '3+ ألوان', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_red }, { id: 'r008_b', text: 'لونان', score: 2, imageUrl: CLINICAL_IMAGES.receptive_color_blue }, { id: 'r008_c', text: 'لون واحد', score: 1, imageUrl: CLINICAL_IMAGES.receptive_color_yellow }, { id: 'r008_d', text: 'لا يشير', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }] },
  { id: 'r009', question: 'يفهم الأرقام 1، 2، 3 عند الإشارة', category: 'concepts_numbers', ageGroup: 32, options: [{ id: 'r009_a', text: 'الثلاثة', score: 3, imageUrl: CLINICAL_IMAGES.receptive_animal_dog }, { id: 'r009_b', text: 'اثنان', score: 2, imageUrl: CLINICAL_IMAGES.receptive_animal_cat }, { id: 'r009_c', text: 'واحد فقط', score: 1, imageUrl: CLINICAL_IMAGES.receptive_animal_bird }, { id: 'r009_d', text: 'لا يفهم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_animal_dog2 }] },
  { id: 'r010', question: 'يفهم "نعم" و"لا" في السياق المناسب', category: 'vocabulary_concepts', ageGroup: 26, options: [{ id: 'r010_a', text: 'كليهما بوضوح', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_red }, { id: 'r010_b', text: 'أحدهما', score: 2, imageUrl: CLINICAL_IMAGES.receptive_color_blue }, { id: 'r010_c', text: 'فهم ضعيف', score: 1, imageUrl: CLINICAL_IMAGES.receptive_color_yellow }, { id: 'r010_d', text: 'لا يفهم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }] },
  { id: 'r011', question: 'يفهم أسئلة "ماذا" و"أين" البسيطة', category: 'vocabulary_questions', ageGroup: 30, options: [{ id: 'r011_a', text: 'كليهما', score: 3, imageUrl: CLINICAL_IMAGES.receptive_body_head }, { id: 'r011_b', text: 'أحدهما', score: 2, imageUrl: CLINICAL_IMAGES.receptive_body_hand }, { id: 'r011_c', text: 'فهم محدود', score: 1, imageUrl: CLINICAL_IMAGES.receptive_body_foot }, { id: 'r011_d', text: 'لا يفهم', score: 0, imageUrl: CLINICAL_IMAGES.receptive_body_ear }] },
  { id: 'r012', question: 'يتذكر 3+ تفاصيل من قصة مألوفة', category: 'comprehension_narrative', ageGroup: 36, options: [{ id: 'r012_a', text: '3+ تفاصيل', score: 3, imageUrl: CLINICAL_IMAGES.receptive_color_red }, { id: 'r012_b', text: 'اثنان', score: 2, imageUrl: CLINICAL_IMAGES.receptive_color_blue }, { id: 'r012_c', text: 'واحد فقط', score: 1, imageUrl: CLINICAL_IMAGES.receptive_color_yellow }, { id: 'r012_d', text: 'لا يتذكر', score: 0, imageUrl: CLINICAL_IMAGES.receptive_color_green }] },
];

// ===== LANGUAGE EXPRESSIVE: PRODUCTION ABILITY (12 items) =====
const languageExpressiveQuestions: AssessmentQuestion[] = [
  { id: 'e001', question: 'ينطق 5+ كلمات تقريبية (ماما، بابا، كاك، وو)', category: 'first_words', ageGroup: 18, options: [{ id: 'e001_a', text: '5+ كلمات', score: 3, imageUrl: CLINICAL_IMAGES.expressive_name_dog }, { id: 'e001_b', text: '3-4 كلمات', score: 2, imageUrl: CLINICAL_IMAGES.expressive_name_cat }, { id: 'e001_c', text: '1-2 كلمة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_name_bird }, { id: 'e001_d', text: 'لا ينطق', score: 0, imageUrl: CLINICAL_IMAGES.expressive_name_dog2 }] },
  { id: 'e002', question: 'يطلب الأشياء بكلمات (أكل، ماء، لعب)', category: 'word_request', ageGroup: 22, options: [{ id: 'e002_a', text: '3+ أشياء', score: 3, imageUrl: CLINICAL_IMAGES.expressive_action_sitting }, { id: 'e002_b', text: 'شيئان', score: 2, imageUrl: CLINICAL_IMAGES.expressive_action_running }, { id: 'e002_c', text: 'شيء واحد', score: 1, imageUrl: CLINICAL_IMAGES.expressive_action_jumping }, { id: 'e002_d', text: 'لا يطلب', score: 0, imageUrl: CLINICAL_IMAGES.expressive_action_standing }] },
  { id: 'e003', question: 'يقول جملة من كلمتين (ماما بابا، أكل الآن)', category: 'two_word_phrases', ageGroup: 24, options: [{ id: 'e003_a', text: 'جمل واضحة متكررة', score: 3, imageUrl: CLINICAL_IMAGES.expressive_person_head }, { id: 'e003_b', text: 'جملة أو اثنتين', score: 2, imageUrl: CLINICAL_IMAGES.expressive_person_head2 }, { id: 'e003_c', text: 'محاولات نادرة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_person_head3 }, { id: 'e003_d', text: 'لا يقول', score: 0, imageUrl: CLINICAL_IMAGES.expressive_person_hand }] },
  { id: 'e004', question: 'يسمي 5+ أشياء عند الطلب', category: 'naming_vocabulary', ageGroup: 24, options: [{ id: 'e004_a', text: '5+ أشياء', score: 3, imageUrl: CLINICAL_IMAGES.expressive_name_dog }, { id: 'e004_b', text: '3-4 أشياء', score: 2, imageUrl: CLINICAL_IMAGES.expressive_name_cat }, { id: 'e004_c', text: '1-2 شيء', score: 1, imageUrl: CLINICAL_IMAGES.expressive_name_bird }, { id: 'e004_d', text: 'لا يسمي', score: 0, imageUrl: CLINICAL_IMAGES.expressive_name_dog2 }] },
  { id: 'e005', question: 'ينطق أسماء 3+ ألوان أساسية بوضوح', category: 'naming_colors', ageGroup: 28, options: [{ id: 'e005_a', text: '3+ ألوان', score: 3, imageUrl: CLINICAL_IMAGES.expressive_color_red }, { id: 'e005_b', text: 'لونان', score: 2, imageUrl: CLINICAL_IMAGES.expressive_color_blue }, { id: 'e005_c', text: 'لون واحد', score: 1, imageUrl: CLINICAL_IMAGES.expressive_color_yellow }, { id: 'e005_d', text: 'لا ينطق', score: 0, imageUrl: CLINICAL_IMAGES.expressive_color_green }] },
  { id: 'e006', question: 'ينطق أسماء 3+ أفراد أسرة بوضوح', category: 'naming_people', ageGroup: 24, options: [{ id: 'e006_a', text: '3+ أفراد', score: 3, imageUrl: CLINICAL_IMAGES.expressive_person_head }, { id: 'e006_b', text: 'اثنان', score: 2, imageUrl: CLINICAL_IMAGES.expressive_person_head2 }, { id: 'e006_c', text: 'واحد فقط', score: 1, imageUrl: CLINICAL_IMAGES.expressive_person_head3 }, { id: 'e006_d', text: 'لا ينطق', score: 0, imageUrl: CLINICAL_IMAGES.expressive_person_hand }] },
  { id: 'e007', question: 'يقول جمل من 3-5 كلمات بوضوح', category: 'three_word_sentences', ageGroup: 28, options: [{ id: 'e007_a', text: 'جمل واضحة متكررة', score: 3, imageUrl: CLINICAL_IMAGES.expressive_action_sitting }, { id: 'e007_b', text: 'جمل قليلة', score: 2, imageUrl: CLINICAL_IMAGES.expressive_action_running }, { id: 'e007_c', text: 'محاولات نادرة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_action_jumping }, { id: 'e007_d', text: 'لا يقول', score: 0, imageUrl: CLINICAL_IMAGES.expressive_action_standing }] },
  { id: 'e008', question: 'يسأل أسئلة بصيغة "ماذا" أو "أين" بوضوح', category: 'questions_simple', ageGroup: 30, options: [{ id: 'e008_a', text: 'يسأل بصيغة واضحة', score: 3, imageUrl: CLINICAL_IMAGES.expressive_color_red }, { id: 'e008_b', text: 'محاولات قليلة', score: 2, imageUrl: CLINICAL_IMAGES.expressive_color_blue }, { id: 'e008_c', text: 'محاولات نادرة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_color_yellow }, { id: 'e008_d', text: 'لا يسأل', score: 0, imageUrl: CLINICAL_IMAGES.expressive_color_green }] },
  { id: 'e009', question: 'ينطق معظم الحروف الساكنة بوضوح', category: 'articulation_consonants', ageGroup: 30, options: [{ id: 'e009_a', text: '90%+ واضح', score: 3, imageUrl: CLINICAL_IMAGES.expressive_name_dog }, { id: 'e009_b', text: '70-89% واضح', score: 2, imageUrl: CLINICAL_IMAGES.expressive_name_cat }, { id: 'e009_c', text: '50-69% واضح', score: 1, imageUrl: CLINICAL_IMAGES.expressive_name_bird }, { id: 'e009_d', text: 'أقل من 50%', score: 0, imageUrl: CLINICAL_IMAGES.expressive_name_dog2 }] },
  { id: 'e010', question: 'يستخدم الصفات في جملة صحيحة', category: 'adjectives_usage', ageGroup: 34, options: [{ id: 'e010_a', text: 'استخدام متكرر صحيح', score: 3, imageUrl: CLINICAL_IMAGES.expressive_color_red }, { id: 'e010_b', text: 'استخدام أحياناً', score: 2, imageUrl: CLINICAL_IMAGES.expressive_color_blue }, { id: 'e010_c', text: 'محاولات نادرة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_color_yellow }, { id: 'e010_d', text: 'لا يستخدم', score: 0, imageUrl: CLINICAL_IMAGES.expressive_color_green }] },
  { id: 'e011', question: 'يسرد حدث يومي بسيط بـ 3+ جمل مترابطة', category: 'narration_daily', ageGroup: 36, options: [{ id: 'e011_a', text: 'سرد واضح منظم', score: 3, imageUrl: CLINICAL_IMAGES.expressive_action_sitting }, { id: 'e011_b', text: 'سرد بسيط', score: 2, imageUrl: CLINICAL_IMAGES.expressive_action_running }, { id: 'e011_c', text: 'كلمات معزولة', score: 1, imageUrl: CLINICAL_IMAGES.expressive_action_jumping }, { id: 'e011_d', text: 'لا يسرد', score: 0, imageUrl: CLINICAL_IMAGES.expressive_action_standing }] },
  { id: 'e012', question: 'يصف صورة بـ 3-5 جمل ذات معنى', category: 'description_pictures', ageGroup: 34, options: [{ id: 'e012_a', text: 'وصف واضح', score: 3, imageUrl: CLINICAL_IMAGES.expressive_person_head }, { id: 'e012_b', text: 'وصف بسيط', score: 2, imageUrl: CLINICAL_IMAGES.expressive_person_head2 }, { id: 'e012_c', text: 'كلمات فقط', score: 1, imageUrl: CLINICAL_IMAGES.expressive_person_head3 }, { id: 'e012_d', text: 'لا يصف', score: 0, imageUrl: CLINICAL_IMAGES.expressive_person_hand }] },
];

// ===== ARTICULATION: SOUND CLARITY (12 items) =====
const articulationQuestions: AssessmentQuestion[] = [
  { id: 'art001', question: 'نطق حرف الميم في الكلمات (ماء، مدرسة، أم)', category: 'consonants_bilabial', ageGroup: 24, options: [{ id: 'art001_a', text: '100% صحيح', score: 3, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m }, { id: 'art001_b', text: '80%+ صحيح', score: 2, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b }, { id: 'art001_c', text: 'غير واضح', score: 1, imageUrl: CLINICAL_IMAGES.articulation_nasal_n }, { id: 'art001_d', text: 'خاطئ', score: 0, imageUrl: CLINICAL_IMAGES.articulation_fricative_s }] },
  { id: 'art002', question: 'نطق حرف الباء (بيت، كتاب، بحر)', category: 'consonants_bilabial', ageGroup: 24, options: [{ id: 'art002_a', text: '100% صحيح', score: 3, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b }, { id: 'art002_b', text: '80%+ صحيح', score: 2, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m }, { id: 'art002_c', text: 'غير واضح', score: 1, imageUrl: CLINICAL_IMAGES.articulation_nasal_n }, { id: 'art002_d', text: 'خاطئ', score: 0, imageUrl: CLINICAL_IMAGES.articulation_fricative_s }] },
  { id: 'art003', question: 'نطق حرف النون (نور، قنطار، بن)', category: 'consonants_nasal', ageGroup: 24, options: [{ id: 'art003_a', text: '100% صحيح', score: 3, imageUrl: CLINICAL_IMAGES.articulation_nasal_n }, { id: 'art003_b', text: 'معظم الأوقات', score: 2, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m }, { id: 'art003_c', text: 'غير واضح', score: 1, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b }, { id: 'art003_d', text: 'خاطئ', score: 0, imageUrl: CLINICAL_IMAGES.articulation_fricative_s }] },
  { id: 'art004', question: 'نطق حرف السين (سيارة، أساس، سر)', category: 'consonants_fricative', ageGroup: 28, options: [{ id: 'art004_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_fricative_s }, { id: 'art004_b', text: 'جيد معظم الأوقات', score: 2, imageUrl: CLINICAL_IMAGES.articulation_nasal_n }, { id: 'art004_c', text: 'غير واضح', score: 1, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m }, { id: 'art004_d', text: 'خاطئ', score: 0, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b }] },
  { id: 'art005', question: 'نطق حرف الشين (شمس، الشارع، يش)', category: 'consonants_fricative', ageGroup: 28, options: [{ id: 'art005_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_fricative_s }, { id: 'art005_b', text: 'معظم الأوقات', score: 2, imageUrl: CLINICAL_IMAGES.articulation_nasal_n }, { id: 'art005_c', text: 'غير واضح', score: 1, imageUrl: CLINICAL_IMAGES.articulation_bilabial_m }, { id: 'art005_d', text: 'خاطئ', score: 0, imageUrl: CLINICAL_IMAGES.articulation_bilabial_b }] },
  { id: 'art006', question: 'نطق حرف الراء (رقم، عريس، أر)', category: 'consonants_approximant', ageGroup: 28, options: [{ id: 'art006_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_initial }, { id: 'art006_b', text: 'معظم الأوقات', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial }, { id: 'art006_c', text: 'غير واضح', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_final }, { id: 'art006_d', text: 'خاطئ', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }] },
  { id: 'art007', question: 'نطق حرف اللام (لون، ليل، أل)', category: 'consonants_approximant', ageGroup: 26, options: [{ id: 'art007_a', text: 'صحيح تماماً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_clarity_high }, { id: 'art007_b', text: 'معظم الأوقات', score: 2, imageUrl: CLINICAL_IMAGES.articulation_clarity_medium }, { id: 'art007_c', text: 'غير واضح', score: 1, imageUrl: CLINICAL_IMAGES.articulation_clarity_low }, { id: 'art007_d', text: 'خاطئ', score: 0, imageUrl: CLINICAL_IMAGES.articulation_clarity_none }] },
  { id: 'art008', question: 'وضوح الحروف في بداية الكلمة (الحروف الأولى)', category: 'word_position_initial', ageGroup: 30, options: [{ id: 'art008_a', text: '90%+ واضحة', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_initial }, { id: 'art008_b', text: '70-89% واضحة', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial }, { id: 'art008_c', text: '50-69% واضحة', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_final }, { id: 'art008_d', text: 'أقل من 50%', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }] },
  { id: 'art009', question: 'وضوح الحروف في وسط الكلمة (الحروف الوسطى)', category: 'word_position_medial', ageGroup: 30, options: [{ id: 'art009_a', text: '90%+ واضحة', score: 3, imageUrl: CLINICAL_IMAGES.articulation_clarity_high }, { id: 'art009_b', text: '70-89% واضحة', score: 2, imageUrl: CLINICAL_IMAGES.articulation_clarity_medium }, { id: 'art009_c', text: '50-69% واضحة', score: 1, imageUrl: CLINICAL_IMAGES.articulation_clarity_low }, { id: 'art009_d', text: 'أقل من 50%', score: 0, imageUrl: CLINICAL_IMAGES.articulation_clarity_none }] },
  { id: 'art010', question: 'وضوح الحروف في نهاية الكلمة (الحروف الأخيرة)', category: 'word_position_final', ageGroup: 30, options: [{ id: 'art010_a', text: '90%+ واضحة', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_final }, { id: 'art010_b', text: '70-89% واضحة', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial }, { id: 'art010_c', text: '50-69% واضحة', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_initial }, { id: 'art010_d', text: 'أقل من 50%', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }] },
  { id: 'art011', question: 'وضوح الكلمات الطويلة (3+ مقاطع صوتية)', category: 'word_complexity_long', ageGroup: 32, options: [{ id: 'art011_a', text: 'واضح جداً', score: 3, imageUrl: CLINICAL_IMAGES.articulation_clarity_high }, { id: 'art011_b', text: 'واضح معظم الأوقات', score: 2, imageUrl: CLINICAL_IMAGES.articulation_clarity_medium }, { id: 'art011_c', text: 'غير واضح أحياناً', score: 1, imageUrl: CLINICAL_IMAGES.articulation_clarity_low }, { id: 'art011_d', text: 'غير واضح كثيراً', score: 0, imageUrl: CLINICAL_IMAGES.articulation_clarity_none }] },
  { id: 'art012', question: 'التمييز بين الأصوات المتشابهة (ب/ف، س/ش، ت/ط)', category: 'consonant_contrast', ageGroup: 32, options: [{ id: 'art012_a', text: 'تمييز واضح', score: 3, imageUrl: CLINICAL_IMAGES.articulation_position_initial }, { id: 'art012_b', text: 'تمييز معظم الأوقات', score: 2, imageUrl: CLINICAL_IMAGES.articulation_position_medial }, { id: 'art012_c', text: 'تمييز ضعيف', score: 1, imageUrl: CLINICAL_IMAGES.articulation_position_final }, { id: 'art012_d', text: 'لا يميز', score: 0, imageUrl: CLINICAL_IMAGES.articulation_position_example }] },
];

// ===== PHONOLOGY: SOUND PATTERNS (12 items) =====
const phonologyQuestions = Array.from({ length: 12 }, (_, i) => ({
  id: `phon_${String(i + 1).padStart(3, '0')}`,
  question: `أنماط الأصوات - البند ${i + 1}: تحليل النمط الصوتي`,
  category: 'phonological',
  ageGroup: 24 + i * 2,
  options: [
    { id: `p${i}_a`, text: 'ممتاز - نمط صحيح', score: 3, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[i * 2 % Object.values(CLINICAL_IMAGES).length] },
    { id: `p${i}_b`, text: 'جيد - نمط غالباً صحيح', score: 2, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i * 2 + 1) % Object.values(CLINICAL_IMAGES).length] },
    { id: `p${i}_c`, text: 'متوسط - نمط أحياناً خاطئ', score: 1, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i * 3) % Object.values(CLINICAL_IMAGES).length] },
    { id: `p${i}_d`, text: 'ضعيف - نمط دائماً خاطئ', score: 0, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i * 3 + 1) % Object.values(CLINICAL_IMAGES).length] },
  ],
}));

// ===== FLUENCY: SPEECH SMOOTHNESS (12 items) =====
const fluencyQuestions = Array.from({ length: 12 }, (_, i) => ({
  id: `fl_${String(i + 1).padStart(3, '0')}`,
  question: `الطلاقة والانسيابية - البند ${i + 1}: سلاسة الكلام`,
  category: 'fluency',
  ageGroup: 30 + i * 2,
  options: [
    { id: `f${i}_a`, text: 'ممتاز - كلام سلس جداً', score: 3, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[i % Object.values(CLINICAL_IMAGES).length] },
    { id: `f${i}_b`, text: 'جيد - كلام سلس معظماً', score: 2, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 1) % Object.values(CLINICAL_IMAGES).length] },
    { id: `f${i}_c`, text: 'متوسط - بعض التردد', score: 1, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 2) % Object.values(CLINICAL_IMAGES).length] },
    { id: `f${i}_d`, text: 'ضعيف - تردد كبير', score: 0, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 3) % Object.values(CLINICAL_IMAGES).length] },
  ],
}));

// ===== VOICE: VOCAL QUALITY (12 items) =====
const voiceQuestions = Array.from({ length: 12 }, (_, i) => ({
  id: `vo_${String(i + 1).padStart(3, '0')}`,
  question: `صفات الصوت - البند ${i + 1}: جودة الصوت`,
  category: 'voice',
  ageGroup: 30 + i * 2,
  options: [
    { id: `v${i}_a`, text: 'ممتاز - صوت واضح قوي', score: 3, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[i % Object.values(CLINICAL_IMAGES).length] },
    { id: `v${i}_b`, text: 'جيد - صوت واضح معظماً', score: 2, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 1) % Object.values(CLINICAL_IMAGES).length] },
    { id: `v${i}_c`, text: 'متوسط - صوت ضعيف أحياناً', score: 1, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 2) % Object.values(CLINICAL_IMAGES).length] },
    { id: `v${i}_d`, text: 'ضعيف - صوت غير واضح', score: 0, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 3) % Object.values(CLINICAL_IMAGES).length] },
  ],
}));

// ===== HEARING: AUDITORY PROCESSING (12 items) =====
const hearingQuestions = Array.from({ length: 12 }, (_, i) => ({
  id: `hr_${String(i + 1).padStart(3, '0')}`,
  question: `القدرة السمعية - البند ${i + 1}: معالجة سمعية`,
  category: 'hearing',
  ageGroup: 18 + i * 2,
  options: [
    { id: `h${i}_a`, text: 'ممتاز - استجابة فورية', score: 3, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[i % Object.values(CLINICAL_IMAGES).length] },
    { id: `h${i}_b`, text: 'جيد - استجابة صحيحة', score: 2, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 1) % Object.values(CLINICAL_IMAGES).length] },
    { id: `h${i}_c`, text: 'متوسط - استجابة متأخرة', score: 1, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 2) % Object.values(CLINICAL_IMAGES).length] },
    { id: `h${i}_d`, text: 'ضعيف - لا استجابة', score: 0, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 3) % Object.values(CLINICAL_IMAGES).length] },
  ],
}));

// ===== PRAGMATICS: SOCIAL COMMUNICATION (12 items) =====
const pragmaticsQuestions = Array.from({ length: 12 }, (_, i) => ({
  id: `pr_${String(i + 1).padStart(3, '0')}`,
  question: `التواصل الاجتماعي - البند ${i + 1}: استخدام اللغة الاجتماعي`,
  category: 'pragmatics',
  ageGroup: 24 + i * 2,
  options: [
    { id: `g${i}_a`, text: 'ممتاز - تواصل مناسب', score: 3, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[i % Object.values(CLINICAL_IMAGES).length] },
    { id: `g${i}_b`, text: 'جيد - تواصل عادة مناسب', score: 2, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 1) % Object.values(CLINICAL_IMAGES).length] },
    { id: `g${i}_c`, text: 'متوسط - تواصل أحياناً غير مناسب', score: 1, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 2) % Object.values(CLINICAL_IMAGES).length] },
    { id: `g${i}_d`, text: 'ضعيف - تواصل غير مناسب', score: 0, imageUrl: (Object.values(CLINICAL_IMAGES) as string[])[(i + 3) % Object.values(CLINICAL_IMAGES).length] },
  ],
}));

export const ASSESSMENT_MODULES: AssessmentModule[] = [
  { id: 'language_receptive', nameAr: 'الاستقبال اللغوي', nameEn: 'Language Receptive', descriptionAr: 'قياس قدرة فهم وإستيعاب اللغة', descriptionEn: 'Assessment of language comprehension', icon: 'ear', color: '#FF6B9D', questions: languageReceptiveQuestions },
  { id: 'language_expressive', nameAr: 'التعبير اللغوي', nameEn: 'Language Expressive', descriptionAr: 'قياس القدرة على إنتاج وتعبير اللغة', descriptionEn: 'Assessment of expressive language', icon: 'message-circle', color: '#4ECDC4', questions: languageExpressiveQuestions },
  { id: 'articulation', nameAr: 'النطق الصحيح', nameEn: 'Articulation', descriptionAr: 'تقييم وضوح وصحة النطق الصوتي', descriptionEn: 'Assessment of articulation clarity', icon: 'volume-2', color: '#FFD93D', questions: articulationQuestions },
  { id: 'phonology', nameAr: 'علم الأصوات', nameEn: 'Phonology', descriptionAr: 'قياس أنماط الأصوات والتنظيم الصوتي', descriptionEn: 'Assessment of phonological patterns', icon: 'radio', color: '#6BCB77', questions: phonologyQuestions },
  { id: 'fluency', nameAr: 'الطلاقة', nameEn: 'Fluency', descriptionAr: 'تقييم سلاسة وانسيابية الكلام', descriptionEn: 'Assessment of speech fluency', icon: 'wind', color: '#95E1D3', questions: fluencyQuestions },
  { id: 'voice', nameAr: 'الصوت', nameEn: 'Voice', descriptionAr: 'قياس صفات وجودة الصوت الصوتي', descriptionEn: 'Assessment of voice quality', icon: 'mic', color: '#F38181', questions: voiceQuestions },
  { id: 'hearing', nameAr: 'السمع', nameEn: 'Hearing', descriptionAr: 'تقييم القدرة السمعية والمعالجة السمعية', descriptionEn: 'Assessment of hearing abilities', icon: 'headphones', color: '#AA96DA', questions: hearingQuestions },
  { id: 'pragmatics', nameAr: 'التواصل الاجتماعي', nameEn: 'Pragmatics', descriptionAr: 'قياس استخدام اللغة في السياق الاجتماعي', descriptionEn: 'Assessment of social communication', icon: 'users', color: '#FCBAD3', questions: pragmaticsQuestions },
];
