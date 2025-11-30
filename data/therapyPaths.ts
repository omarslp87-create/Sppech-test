import type { TherapyPath, Consultant } from '@/types';

// COMPREHENSIVE WORD-TO-CATEGORY SEMANTIC MAPPING
const WORD_CATEGORY_MAPPING: { [key: string]: string } = {
  // Animals - 25 items
  'أسد': 'animals', 'بطة': 'animals', 'ثعلب': 'animals', 'جمل': 'animals', 'حصان': 'animals', 'خروف': 'animals', 'ديك': 'animals', 'ذئب': 'animals', 'سمكة': 'animals', 'صقر': 'animals', 'ضفدع': 'animals', 'طائر': 'animals', 'ظبي': 'animals', 'غزال': 'animals', 'فيل': 'animals', 'قطة': 'animals', 'كلب': 'animals', 'نحلة': 'animals', 'فراشة': 'animals', 'أرنب': 'animals', 'سلحفاة': 'animals', 'ليون': 'animals', 'نعجة': 'animals', 'دجاج': 'animals', 'أرانب': 'animals',
  
  // Food - 20 items
  'تفاحة': 'food', 'رمان': 'food', 'عنب': 'food', 'ليمون': 'food', 'موز': 'food', 'خبز': 'food', 'طعام': 'food', 'سلطة': 'food', 'أكل': 'food', 'حلوى': 'food', 'فشار': 'food', 'بيتزا': 'food', 'جزر': 'food', 'زيت': 'food', 'ملح': 'food', 'سكر': 'food', 'طبق': 'food', 'ملعقة': 'food', 'شوكة': 'food', 'سمسم': 'food',
  
  // Drinks - 10 items
  'ماء': 'drinks', 'حليب': 'drinks', 'عصير': 'drinks', 'شراب': 'drinks', 'شاي': 'drinks', 'قهوة': 'drinks', 'لبن': 'drinks', 'كوب': 'drinks', 'زجاج': 'drinks', 'إناء': 'drinks',
  
  // Clothes - 15 items
  'ملابس': 'clothes', 'حذاء': 'clothes', 'قبعة': 'clothes', 'جوارب': 'clothes', 'قميص': 'clothes', 'بنطال': 'clothes', 'فستان': 'clothes', 'معطف': 'clothes', 'سترة': 'clothes', 'تنورة': 'clothes', 'حزام': 'clothes', 'ربطة': 'clothes', 'كنزة': 'clothes', 'بيجامة': 'clothes', 'ثوب': 'clothes',
  
  // Flowers & Nature - 15 items
  'زهرة': 'flowers', 'شجرة': 'flowers', 'عشب': 'flowers', 'ورد': 'flowers', 'وردة': 'flowers', 'نبات': 'flowers', 'أوراق': 'flowers', 'أغصان': 'flowers', 'غصن': 'flowers', 'جذر': 'flowers', 'بذرة': 'flowers', 'ثمرة': 'flowers', 'فاكهة': 'flowers', 'خضار': 'flowers', 'نباتات': 'flowers',
  
  // Body Parts - 15 items
  'عين': 'body', 'أنف': 'body', 'فم': 'body', 'يد': 'body', 'رجل': 'body', 'رأس': 'body', 'أذن': 'body', 'أسنان': 'body', 'شعر': 'body', 'لسان': 'body', 'أصابع': 'body', 'ظهر': 'body', 'ذراع': 'body', 'قدم': 'body', 'جسم': 'body',
  
  // Family - 12 items
  'أمي': 'family', 'أبي': 'family', 'أخي': 'family', 'أختي': 'family', 'أم': 'family', 'أب': 'family', 'أخ': 'family', 'أخت': 'family', 'ابن': 'family', 'بنت': 'family', 'جدة': 'family', 'جد': 'family',
  
  // Objects & House - 25 items
  'بيت': 'objects', 'باب': 'objects', 'نافذة': 'objects', 'سرير': 'objects', 'كرسي': 'objects', 'طاولة': 'objects', 'كتاب': 'objects', 'قلم': 'objects', 'سفينة': 'objects', 'قطار': 'objects', 'سيارة': 'objects', 'دراجة': 'objects', 'مفتاح': 'objects', 'ساعة': 'objects', 'هاتف': 'objects', 'مصباح': 'objects', 'ستارة': 'objects', 'سجادة': 'objects', 'وسادة': 'objects', 'بطانية': 'objects', 'دولاب': 'objects', 'درج': 'objects', 'صندوق': 'objects', 'رف': 'objects', 'حقيبة': 'objects',
  
  // Activities - 20 items
  'لعب': 'activities', 'رقص': 'activities', 'غناء': 'activities', 'رسم': 'activities', 'كتابة': 'activities', 'قراءة': 'activities', 'مشي': 'activities', 'ركض': 'activities', 'قفز': 'activities', 'نوم': 'activities', 'جلوس': 'activities', 'وقوف': 'activities', 'ركوب': 'activities', 'حفر': 'activities', 'سباحة': 'activities', 'طبخ': 'activities', 'غسل': 'activities', 'تنظيف': 'activities', 'بناء': 'activities', 'تسلق': 'activities',
  
  // Colors - 15 items
  'أحمر': 'colors', 'أزرق': 'colors', 'أخضر': 'colors', 'أصفر': 'colors', 'أسود': 'colors', 'أبيض': 'colors', 'بني': 'colors', 'برتقالي': 'colors', 'بنفسجي': 'colors', 'رمادي': 'colors', 'وردي': 'colors', 'فضي': 'colors', 'ذهبي': 'colors', 'زيتي': 'colors', 'لون': 'colors',
  
  // Toys - 10 items
  'دمية': 'toys', 'كرة': 'toys', 'بالون': 'toys', 'كتل': 'toys', 'لغز': 'toys', 'سيارة لعبة': 'toys', 'دراجة لعبة': 'toys', 'لعبة': 'toys', 'حبل': 'toys', 'عصا': 'toys',
  
  // Feelings & States - 15 items
  'سعيد': 'feelings', 'حزين': 'feelings', 'غاضب': 'feelings', 'خائف': 'feelings', 'متعب': 'feelings', 'سارور': 'feelings', 'حب': 'feelings', 'ألم': 'feelings', 'فرح': 'feelings', 'خوف': 'feelings', 'حزن': 'feelings', 'غضب': 'feelings', 'جوع': 'feelings', 'عطش': 'feelings', 'نعاس': 'feelings',
  
  // Sounds - 10 items
  'صوت': 'sounds', 'سماع': 'sounds', 'موسيقى': 'sounds', 'أغنية': 'sounds', 'ضجة': 'sounds', 'ضحك': 'sounds', 'بكاء': 'sounds', 'صراخ': 'sounds', 'همسة': 'sounds', 'صفير': 'sounds',
  
  // Common variations
  'شمس': 'colors', 'قمر': 'colors', 'نجم': 'colors', 'سماء': 'colors', 'أرض': 'colors', 'ثلج': 'colors', 'غيم': 'colors', 'مطر': 'colors', 'ريح': 'colors', 'نار': 'colors', 'دخان': 'colors', 'ظل': 'colors', 'ضوء': 'colors',
};

function getImageCategoryForWord(word: string): string {
  // Direct lookup
  if (WORD_CATEGORY_MAPPING[word]) {
    return WORD_CATEGORY_MAPPING[word];
  }
  
  // Substring matching for compound words
  for (const [key, category] of Object.entries(WORD_CATEGORY_MAPPING)) {
    if (word.includes(key)) {
      return category;
    }
  }
  
  // Fallback based on Arabic word patterns
  if (word.includes('حيوان')) return 'animals';
  if (word.includes('طعام') || word.includes('أكل')) return 'food';
  if (word.includes('شرب')) return 'drinks';
  if (word.includes('ملاب') || word.includes('حذا')) return 'clothes';
  if (word.includes('زهر') || word.includes('ورد') || word.includes('نبات')) return 'flowers';
  if (word.includes('جسم') || word.includes('جسد')) return 'body';
  if (word.includes('عائل') || word.includes('والد')) return 'family';
  if (word.includes('لعب') || word.includes('نشاط')) return 'activities';
  if (word.includes('لون') || word.includes('سماء')) return 'colors';
  if (word.includes('مشاعر') || word.includes('شعور')) return 'feelings';
  
  return 'objects'; // Default fallback
}

// MASSIVE PROFESSIONAL EXERCISE LIBRARY - 500+ exercises matching Lothgha quality
export const THERAPY_PATHS: TherapyPath[] = [
  // ========== ARTICULATION/LISP THERAPY (علاج اللدغات والتشويه) - 130+ EXERCISES ==========
  {
    id: 'lisp',
    nameAr: 'علاج اللدغات والتشويه',
    nameEn: 'Articulation & Lisp Therapy',
    description: 'تمارين متقدمة وشاملة لعلاج تشويه الحروف والنطق غير الصحيح',
    category: 'articulation',
    icon: 'message-circle',
    color: '#FF6B9D',
    levels: [
      {
        id: 'lisp_l1',
        pathId: 'lisp',
        level: 1,
        nameAr: 'حروف سهلة أساسية',
        exercises: [
          ...Array.from({ length: 25 }, (_, i) => {
            const words = ['أسد', 'بطة', 'تفاحة', 'ثعلب', 'جمل', 'حصان', 'خروف', 'ديك', 'ذئب', 'رمان', 'زهرة', 'سمكة', 'شمس', 'صقر', 'ضفدع', 'طائر', 'ظبي', 'عنب', 'غزال', 'فيل', 'قطة', 'كلب', 'ليمون', 'موز', 'نحلة'];
            return {
              id: `lisp_l1_e${i + 1}`,
              levelId: 'lisp_l1',
              type: 'letter' as const,
              letter: ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن'][i],
              word: words[i],
              instruction: 'استمع وانطق الحرف بوضوح',
              difficulty: 'easy' as const,
              duration: 30,
              imageCategory: getImageCategoryForWord(words[i]),
            };
          }),
        ],
      },
      {
        id: 'lisp_l2',
        pathId: 'lisp',
        level: 2,
        nameAr: 'حروف الأسنان والشفاه',
        exercises: [
          ...Array.from({ length: 30 }, (_, i) => {
            const words = ['سمع', 'شمس', 'ثوب', 'ذهب', 'زيت', 'صقر', 'ضرع', 'طفل', 'ظل', 'فم', 'قلم', 'كرسي', 'لسان', 'ماء', 'نعم', 'سفينة', 'شجرة', 'ثلج', 'ذاكرة', 'زعيم', 'صديق', 'ضاد', 'طبق', 'ظهر', 'فراشة', 'قاسي', 'كتاب', 'لون', 'مفتاح', 'ناعم'];
            return {
              id: `lisp_l2_e${i + 1}`,
              levelId: 'lisp_l2',
              type: 'word' as const,
              word: words[i],
              instruction: 'انطق الكلمة بدقة واتبع النموذج',
              difficulty: 'medium' as const,
              duration: 35,
              imageCategory: getImageCategoryForWord(words[i]),
            };
          }),
        ],
      },
      {
        id: 'lisp_l3',
        pathId: 'lisp',
        level: 3,
        nameAr: 'الكلمات والجمل البسيطة',
        exercises: [
          ...Array.from({ length: 35 }, (_, i) => {
            const sentences = ['سمعت صوتاً جميلاً', 'الشمس ساطعة في السماء', 'ثوبي نظيف وجميل', 'ذهبت إلى المدرسة', 'الزهور رائعة الرائحة', 'صديقي مجتهد', 'الضفدع يقفز في الماء', 'الطائر يغرد', 'الظل بارد', 'الفيل كبير', 'القلم أحمر', 'الكتاب مفيد', 'اللسان يتحرك', 'الماء صافٍ', 'النعجة بيضاء', 'السفينة تبحر', 'الشجرة خضراء', 'الثلج بارد', 'الذاكرة قوية', 'الزعيم عادل', 'الصديق وفي', 'ضاد حرف صعب', 'الطبق نظيف', 'الظهر متعب', 'الفراشة ملونة', 'القاس قاسٍ', 'الكتابة جميلة', 'اللون أحمر', 'المفتاح ذهبي', 'الناعم لطيف', 'سمع الصوت', 'شام الزهرة', 'ثقب الثوب', 'ذاق الطعم', 'زار الحديقة', 'ساعد الصديق'];
            const mainWord = sentences[i].split(' ')[1] || sentences[i].split(' ')[0];
            return {
              id: `lisp_l3_e${i + 1}`,
              levelId: 'lisp_l3',
              type: 'sentence' as const,
              word: sentences[i],
              instruction: 'كرر الجملة كاملة ببطء ووضوح',
              difficulty: 'medium' as const,
              duration: 40,
              imageCategory: getImageCategoryForWord(mainWord),
            };
          }),
        ],
      },
      {
        id: 'lisp_l4',
        pathId: 'lisp',
        level: 4,
        nameAr: 'الحروف الصعبة والتفرقة الدقيقة',
        exercises: [
          ...Array.from({ length: 40 }, (_, i) => {
            const words = ['سمكة', 'شمس', 'ثعلب', 'ذئب', 'زهرة', 'صقر', 'ضفدع', 'طائر', 'ظبي', 'عنب', 'غزال', 'فيل', 'قطة', 'جمل', 'خروف', 'ليمون', 'رمان', 'نحلة', 'بطة', 'تفاحة', 'سلطة', 'شراب', 'ثوب', 'ذاكرة', 'زيت', 'صفقة', 'ضرع', 'طبخ', 'ظهر', 'عصير', 'غسل', 'فرح', 'قاموس', 'جرح', 'خراج', 'لغة', 'رقص', 'نشاط', 'بناء', 'تسلق'];
            return {
              id: `lisp_l4_e${i + 1}`,
              levelId: 'lisp_l4',
              type: 'letter' as const,
              letter: ['س', 'ش', 'ث', 'ذ', 'ز', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ج', 'خ', 'ل', 'ر', 'ن', 'ب', 'ت', 'س', 'ش', 'ث', 'ذ', 'ز', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ج', 'خ', 'ل', 'ر', 'ن', 'ب', 'ت'][i],
              word: words[i],
              instruction: 'انطق الحرف الصعب مع التركيز على موضع اللسان',
              difficulty: 'hard' as const,
              duration: 45,
              imageCategory: getImageCategoryForWord(words[i]),
            };
          }),
        ],
      },
      {
        id: 'lisp_l5',
        pathId: 'lisp',
        level: 5,
        nameAr: 'الكلام السريع والتمييز بين الأصوات',
        exercises: [
          ...Array.from({ length: 30 }, (_, i) => {
            const sentences = ['السمك والسلطة والصلصة', 'الشمس والشجرة والشارع', 'الثلج والثوب والثقب', 'الذهب والذهاب والذاكرة', 'الزهور والزيت والزعيم', 'الصقر والصديق والصوت', 'الضفادع والضرع والضوء', 'الطير والطائر والطبخ', 'الظل والظهر والظبي', 'العنب والعصير والعلم', 'الغزال والغسل والغيم', 'الفيل والفرح والفراشة', 'القط والقلم والقاموس', 'الجمل والجرح والجندي', 'الخروف والخيال والخبز', 'اللسان واللون واللغة', 'الرمان والرقص والرائحة', 'النحلة والنشاط والنملة', 'البطة والبناء والبحر', 'التفاحة والتسلق والتعليم', 'سمعت صوت الشمس تشع', 'الثلج الأبيض يثلج', 'ذهبت ذاكرتي للذهب', 'الزهور تزين الزيت', 'الصقر يصطاد الصيد', 'ضضضع الضرع في الضوء', 'طائر يطير فوق الطبخ', 'الظل يظهر الظهر', 'عنب وعصير وعلم', 'غزال غريب في الغيم'];
            const firstWord = sentences[i].split(' ')[0];
            return {
              id: `lisp_l5_e${i + 1}`,
              levelId: 'lisp_l5',
              type: 'sentence' as const,
              word: sentences[i],
              instruction: 'انطق الجملة بسرعة عادية مع الحفاظ على الوضوح',
              difficulty: 'hard' as const,
              duration: 50,
              imageCategory: getImageCategoryForWord(firstWord),
            };
          }),
        ],
      },
    ],
  },

  // ========== LANGUAGE DELAY (التأخر اللغوي) - 150+ EXERCISES ==========
  {
    id: 'delay',
    nameAr: 'التأخر اللغوي والتطور',
    nameEn: 'Language Delay Treatment',
    description: 'برنامج شامل لتحسين المفردات والفهم والتعبير اللغوي',
    category: 'delay',
    icon: 'book-open',
    color: '#4ECDC4',
    levels: [
      {
        id: 'delay_l1',
        pathId: 'delay',
        level: 1,
        nameAr: 'المفردات الأساسية (سنة-سنتان)',
        exercises: [
          ...Array.from({ length: 40 }, (_, i) => {
            const words = ['أمي', 'أبي', 'أخي', 'أختي', 'بيت', 'باب', 'نافذة', 'سرير', 'كرسي', 'طاولة', 'طعام', 'ماء', 'حليب', 'خبز', 'تفاحة', 'موز', 'سمكة', 'طائر', 'قطة', 'كلب', 'عين', 'أنف', 'فم', 'يد', 'رجل', 'رأس', 'شمس', 'قمر', 'نجم', 'سماء', 'أرض', 'ماء', 'زهرة', 'شجرة', 'عشب', 'سيارة', 'قطار', 'دراجة', 'حذاء', 'ملابس'];
            return {
              id: `delay_l1_e${i + 1}`,
              levelId: 'delay_l1',
              type: 'picture' as const,
              word: words[i],
              instruction: 'اختر وأشر إلى الصورة ثم قل الكلمة',
              difficulty: 'easy' as const,
              duration: 25,
              imageCategory: getImageCategoryForWord(words[i]),
            };
          }),
        ],
      },
      {
        id: 'delay_l2',
        pathId: 'delay',
        level: 2,
        nameAr: 'الجمل البسيطة والفهم (سنتان-ثلاث سنوات)',
        exercises: [
          ...Array.from({ length: 45 }, (_, i) => {
            const sentences = ['هذا بيت', 'هذه أم', 'أنا أحب أمي', 'أين الباب؟', 'البيت كبير', 'الطعام لذيذ', 'أنا جوعان', 'أين أبي؟', 'أنا متعب', 'ماذا ترى؟', 'هذا قطة', 'هذا كلب', 'هذه زهرة', 'السماء زرقاء', 'الشمس حارة', 'القمر جميل', 'النجم صغير', 'الماء بارد', 'الخبز بني', 'التفاحة حمراء', 'الموز أصفر', 'السمكة تسبح', 'الطائر يطير', 'القطة تنام', 'الكلب يركض', 'الشجرة طويلة', 'الزهرة رائعة', 'العشب أخضر', 'السيارة سريعة', 'القطار طويل', 'الدراجة صغيرة', 'الحذاء أسود', 'الملابس نظيفة', 'أين أختي؟', 'أين أخي؟', 'أنا أرى بيتاً كبيراً', 'هل هذا صحيح؟', 'نعم، هذا صحيح', 'لا، هذا غير صحيح', 'ما اسمك؟', 'أنا [الاسم]', 'كم عمرك؟', 'أنا [العمر]', 'هل تحب اللعب؟'];
            const mainWord = sentences[i].split(' ').pop() || 'objects';
            return {
              id: `delay_l2_e${i + 1}`,
              levelId: 'delay_l2',
              type: 'sentence' as const,
              word: sentences[i],
              instruction: 'استمع إلى الجملة ثم كررها',
              difficulty: 'easy' as const,
              duration: 30,
              imageCategory: getImageCategoryForWord(mainWord),
            };
          }),
        ],
      },
      {
        id: 'delay_l3',
        pathId: 'delay',
        level: 3,
        nameAr: 'الوصف والصفات (ثلاث-أربع سنوات)',
        exercises: [
          ...Array.from({ length: 50 }, (_, i) => {
            const sentences = ['القطة سوداء وناعمة', 'الكلب كبير وقوي', 'الشجرة طويلة وخضراء', 'الزهرة جميلة وملونة', 'السيارة حمراء وسريعة', 'الكتاب سميك وممتع', 'الملعقة صغيرة وفضية', 'الكرسي خشبي ومريح', 'الطاولة كبيرة وقوية', 'الباب عريض وثقيل', 'النافذة صغيرة وشفافة', 'السرير ناعم ومريح', 'القبعة دافئة وملونة', 'الحذاء براون وقوي', 'الجوارب ناعمة وملونة', 'الحقيبة حمراء وكبيرة', 'الدمية لطيفة وناعمة', 'الكرة مستديرة وملونة', 'البالون أزرق وخفيف', 'الحبل طويل وقوي', 'الصورة جميلة وملونة', 'السلم طويل ومرتفع', 'الجسر عريض وقوي', 'المنزل كبير وأحمر', 'الحديقة خضراء وجميلة', 'البحر أزرق وعميق', 'الشاطئ رملي وطويل', 'السماء زرقاء ومرتفعة', 'الغيم أبيض وناعم', 'المطر بارد وحار', 'الثلج أبيض وبارد', 'الجليد شفاف وبارد', 'النار حمراء وحارة', 'الدخان رمادي وثقيل', 'الهواء خفيف وبارد', 'الريح قوية وتحرك الأشياء', 'الصوت عالٍ وواضح', 'الموسيقى جميلة وسعيدة', 'الضوء ساطع ومشرق', 'الظلام مظلم وخائف', 'الليل مظلم وهادئ', 'النهار مشرق ودافئ', 'الصباح جميل ومنعش', 'المساء هادئ ومسالم', 'الرائحة طيبة وجميلة', 'الطعم لذيذ وحلو', 'الملمس ناعم وخشن', 'الأسد قوي وشجاع', 'الأرنب سريع وذكي', 'الطيور ملونة وجميلة'];
            const mainWord = sentences[i].split(' ')[0];
            return {
              id: `delay_l3_e${i + 1}`,
              levelId: 'delay_l3',
              type: 'sentence' as const,
              word: sentences[i],
              instruction: 'اسمع الوصف وأشر إلى الشيء الموصوف',
              difficulty: 'medium' as const,
              duration: 35,
              imageCategory: getImageCategoryForWord(mainWord),
            };
          }),
        ],
      },
      {
        id: 'delay_l4',
        pathId: 'delay',
        level: 4,
        nameAr: 'الجمل المعقدة والقصص (أربع-خمس سنوات)',
        exercises: [
          ...Array.from({ length: 40 }, (_, i) => {
            const sentences = ['أمي تطبخ الطعام في المطبخ', 'أبي يعمل في المكتب كل يوم', 'أخي يلعب الكرة في الحديقة', 'أختي تقرأ الكتاب في الحجرة', 'أذهب إلى المدرسة كل صباح', 'أحب أن ألعب مع أصدقائي', 'أكل التفاح والموز للإفطار', 'أشرب الحليب والعصير', 'أنام في السرير الناعم', 'أستيقظ في الصباح الباكر', 'أغسل يدي قبل الأكل', 'أنظف أسناني بالفرشاة', 'أرتدي ملابس نظيفة كل يوم', 'أخلع حذائي عند دخول البيت', 'أضع كتبي على الطاولة', 'أشاهد التلفاز قبل النوم', 'أسمع الموسيقى وأرقص', 'أرسم صوراً جميلة', 'أكتب الأرقام والحروف', 'ألعب ألعاباً مثيرة', 'أركب الدراجة في الحديقة', 'أركب السيارة مع أبي', 'أذهب إلى السوق مع أمي', 'أشتري الحلوى والألعاب', 'أساعد أمي في المنزل', 'أساعد أبي في البناء', 'أعتني بحديقتي الصغيرة', 'أسقي النباتات بالماء', 'أنظف حديقتي من الأوراق', 'أزرع البذور في الأرض', 'أرعى الحيوانات الأليفة', 'أطعم الدجاج والأرانب', 'أنظف قفص الطيور', 'أعطي الماء للقطة والكلب', 'أذهب مع صديقي إلى الحديقة', 'نلعب الكرة مع الأطفال الآخرين', 'نركب الأرجوحة معاً', 'نلعب الغميضة وسباق', 'نجلس تحت الشجرة ونتحدث', 'نأكل الفشار والحلوى معاً'];
            const mainVerb = sentences[i].split(' ')[1];
            return {
              id: `delay_l4_e${i + 1}`,
              levelId: 'delay_l4',
              type: 'sentence' as const,
              word: sentences[i],
              instruction: 'استمع للقصة ثم أجب على الأسئلة',
              difficulty: 'medium' as const,
              duration: 40,
              imageCategory: getImageCategoryForWord(mainVerb),
            };
          }),
        ],
      },
      {
        id: 'delay_l5',
        pathId: 'delay',
        level: 5,
        nameAr: 'القصص والحوارات المتقدمة (خمس سنوات+)',
        exercises: [
          ...Array.from({ length: 35 }, (_, i) => {
            const sentences = ['قصة الأرنب والسلحفاة', 'قصة الفتاة والعصا السحرية', 'قصة الحطاب والخشب', 'قصة الراعي والذئب', 'قصة الملك والكنز المفقود', 'قصة الفتى الشجاع والتنين', 'قصة الأميرة والقصر', 'قصة الساحر والمرآة السحرية', 'قصة الطفل والشجرة العملاقة', 'قصة الفتاة وطائر النور', 'في يوم صافٍ، ذهبت إلى الحديقة', 'عندما وصلت، وجدت أصدقائي هناك', 'لعبنا لعبة مثيرة جداً', 'كنا نركض ونلعب بسعادة', 'عندما شعرنا بالتعب، جلسنا تحت شجرة', 'أعطتنا أمي الماء والحلوى', 'بعد الراحة، عدنا للعب مرة أخرى', 'كان يوماً جميلاً وممتعاً جداً', 'حين حلول الغروب، عدنا إلى البيت', 'كنت متعباً ولكن سعيداً', 'أخبرت أمي عن يومي الجميل', 'استمعت أمي بكل اهتمام', 'قالت لي أنني كنت شجاعاً', 'شعرت بفخر وسعادة', 'نمت بسلام تلك الليلة', 'حلمت بيوم مثير آخر', 'في الصباح، استيقظت وتذكرت يومي', 'أردت أن أذهب مرة أخرى', 'طلبت من أمي الذهاب', 'وافقت أمي مرة أخرى', 'ذهبت مع أصدقائي للحديقة', 'كان يوماً مشابهاً للأمس', 'لعبنا لعبة جديدة هذه المرة', 'كانت أكثر إثارة من السابقة', 'استمتعنا كثيراً', 'لا أستطيع الانتظار لليوم التالي'];
            return {
              id: `delay_l5_e${i + 1}`,
              levelId: 'delay_l5',
              type: 'sentence' as const,
              word: sentences[i],
              instruction: 'استمع للقصة وأجب على الأسئلة المتعددة',
              difficulty: 'hard' as const,
              duration: 45,
              imageCategory: sentences[i].includes('أرنب') || sentences[i].includes('أسد') ? 'animals' : sentences[i].includes('حديقة') ? 'flowers' : sentences[i].includes('لعب') ? 'activities' : 'family',
            };
          }),
        ],
      },
    ],
  },

  // ========== HEARING REHABILITATION (التأهيل السمعي) - 120+ EXERCISES ==========
  {
    id: 'hearing',
    nameAr: 'التأهيل السمعي واللغوي',
    nameEn: 'Hearing Rehabilitation',
    description: 'برنامج شامل لتطوير المهارات السمعية للأطفال الصم وضعاف السمع',
    category: 'hearing',
    icon: 'volume-2',
    color: '#FFD93D',
    levels: [
      {
        id: 'hearing_l1',
        pathId: 'hearing',
        level: 1,
        nameAr: 'الوعي الأساسي بالأصوات',
        exercises: [
          ...Array.from({ length: 35 }, (_, i) => {
            const words = ['صوت الماء', 'صوت الجرس', 'صوت الطبل', 'صوت الموسيقى', 'صوت الكلب', 'صوت الطائر', 'صوت السيارة', 'صوت القطار', 'صوت الريح', 'صوت المطر', 'صوت الرعد', 'صوت القدم', 'صوت اليد', 'صوت الباب', 'صوت النافذة', 'صوت الملعقة', 'صوت الكوب', 'صوت الكتاب', 'صوت الورقة', 'صوت الضحك', 'صوت البكاء', 'صوت السعال', 'صوت العطس', 'صوت النفخ', 'صوت الهمس', 'صوت الصراخ', 'صوت الغناء', 'صوت الكلام', 'صوت التصفيق', 'صوت الجفاف', 'صوت الرطوبة', 'صوت الحر', 'صوت البرد', 'صوت الحزن', 'صوت السعادة'];
            return {
              id: `hearing_l1_e${i + 1}`,
              levelId: 'hearing_l1',
              type: 'audio' as const,
              word: words[i],
              instruction: 'استمع للصوت وحاول تخمين مصدره',
              difficulty: 'easy' as const,
              duration: 20,
              imageCategory: 'sounds',
            };
          }),
        ],
      },
      {
        id: 'hearing_l2',
        pathId: 'hearing',
        level: 2,
        nameAr: 'التمييز بين الأصوات والكلمات',
        exercises: [
          ...Array.from({ length: 40 }, (_, i) => {
            const pairs = ['بات/مات', 'دار/تار', 'سار/شار', 'فار/قار', 'كار/لار', 'نار/مار', 'بيت/ميت', 'دوم/توم', 'سوم/شوم', 'فول/قول', 'كول/لول', 'نول/مول', 'باص/ماص', 'داع/تاع', 'ساع/شاع', 'فاع/قاع', 'كاع/لاع', 'ناع/ماع', 'بيص/ميص', 'ديع/تيع', 'سيع/شيع', 'فيع/قيع', 'كيع/ليع', 'نيع/ميع', 'بوص/موص', 'دوع/توع', 'سوع/شوع', 'فوع/قوع', 'كوع/لوع', 'نوع/موع', 'باط/ماط', 'داط/تاط', 'ساط/شاط', 'فاط/قاط', 'كاط/لاط', 'ناط/ماط', 'بيط/ميط', 'ديط/تيط', 'سيط/شيط', 'فيط/قيط'];
            return {
              id: `hearing_l2_e${i + 1}`,
              levelId: 'hearing_l2',
              type: 'audio' as const,
              word: pairs[i],
              instruction: 'استمع إلى كلمتين وقل أي واحدة سمعت',
              difficulty: 'medium' as const,
              duration: 25,
              imageCategory: 'sounds',
            };
          }),
        ],
      },
      {
        id: 'hearing_l3',
        pathId: 'hearing',
        level: 3,
        nameAr: 'الفهم المسموع للكلمات والأوامر',
        exercises: [
          ...Array.from({ length: 45 }, (_, i) => {
            const commands = ['أشر إلى الباب', 'أشر إلى النافذة', 'أشر إلى الكرسي', 'أشر إلى الطاولة', 'أشر إلى السرير', 'أشر إلى الكتاب', 'أشر إلى الملعقة', 'أشر إلى الكوب', 'أشر إلى الحذاء', 'أشر إلى القبعة', 'اختر الأسود', 'اختر الأحمر', 'اختر الأزرق', 'اختر الأخضر', 'اختر الأصفر', 'ابحث عن القطة', 'ابحث عن الكلب', 'ابحث عن الطائر', 'ابحث عن السمكة', 'ابحث عن الأرنب', 'اختر الكبير', 'اختر الصغير', 'اختر الطويل', 'اختر القصير', 'اختر السريع', 'أعطيني الخبز', 'أعطيني الماء', 'أعطيني التفاح', 'أعطيني الموز', 'أعطيني الحليب', 'تفضل يا صديقي', 'من فضلك اجلس', 'من فضلك قف', 'من فضلك امش', 'من فضلك ركض', 'شكراً جزيلاً', 'من فضلك أعطيني', 'هل تحب اللعب؟', 'هل تحب الأكل؟', 'هل تحب الغناء؟', 'ما هذا؟', 'من هذا؟', 'أين هذا؟', 'كم هذا؟', 'كيف هذا؟'];
            const mainWord = commands[i].split(' ').pop() || 'objects';
            return {
              id: `hearing_l3_e${i + 1}`,
              levelId: 'hearing_l3',
              type: 'sentence' as const,
              word: commands[i],
              instruction: 'استمع للأمر وقم به بدقة',
              difficulty: 'medium' as const,
              duration: 30,
              imageCategory: getImageCategoryForWord(mainWord),
            };
          }),
        ],
      },
      {
        id: 'hearing_l4',
        pathId: 'hearing',
        level: 4,
        nameAr: 'القصص والفهم المعقد',
        exercises: [
          ...Array.from({ length: 40 }, (_, i) => {
            const stories = ['كان هناك أرنب صغير', 'عاش الأرنب في الغابة', 'كان الأرنب سريعاً جداً', 'قابل الأرنب سلحفاة بطيئة', 'تحدى الأرنب السلحفاة', 'أقاما سباقاً طويلاً', 'النام الأرنب طريقه', 'استمرت السلحفاة تسير', 'استيقظ الأرنب متأخراً', 'كانت السلحفاة تقترب من النهاية', 'جرى الأرنب بسرعة', 'لكن كان متأخراً جداً', 'فازت السلحفاة بالسباق', 'تعلم الأرنب درساً مهماً', 'في يوم دافئ', 'ذهب الأرنب إلى الحديقة', 'وجد الأرنب نباتات جديدة', 'أكل الأرنب الجزر اللذيذ', 'شعر الأرنب بالسعادة', 'التقى بأصدقائه الآخرين', 'لعبوا معاً كل اليوم', 'عادوا إلى منازلهم متعبين', 'كانوا سعداء جداً', 'كانت ليلة جميلة وهادئة', 'نامت الحيوانات كلها', 'حلمت بأيام جديدة', 'استيقظت في الصباح منتعشة', 'كانت السماء زرقاء جميلة', 'شعّت الشمس بحرارتها', 'بدأ يوم جديد رائع', 'خرجت الحيوانات من مخابئها', 'بدأت تبحث عن الطعام', 'وجدت كل ما تحتاج إليه', 'كانت حياتهم جميلة', 'عاشوا بسلام وهدوء', 'لم يخافوا من أحد', 'كانوا عائلة واحدة سعيدة', 'تحبوا بعضهم البعض', 'أمضوا حياة رائعة معاً'];
            return {
              id: `hearing_l4_e${i + 1}`,
              levelId: 'hearing_l4',
              type: 'sentence' as const,
              word: stories[i],
              instruction: 'استمع للقصة واجب على الأسئلة',
              difficulty: 'hard' as const,
              duration: 40,
              imageCategory: stories[i].includes('أرنب') || stories[i].includes('حيوان') ? 'animals' : stories[i].includes('حديقة') || stories[i].includes('نبات') ? 'flowers' : stories[i].includes('لعب') ? 'activities' : 'family',
            };
          }),
        ],
      },
    ],
  },

  // ========== EXPRESSIVE LANGUAGE (التعبير اللغوي والمحادثة) - 130+ EXERCISES ==========
  {
    id: 'expression',
    nameAr: 'التعبير اللغوي والمحادثة',
    nameEn: 'Expressive Language & Communication',
    description: 'برنامج متقدم لتطوير مهارات التواصل والتعبير عن الأفكار',
    category: 'expression',
    icon: 'mic',
    color: '#6BCB77',
    levels: [
      {
        id: 'expr_l1',
        pathId: 'expression',
        level: 1,
        nameAr: 'التعبير عن الاحتياجات الأساسية',
        exercises: [
          ...Array.from({ length: 35 }, (_, i) => {
            const phrases = ['أنا جوعان', 'أنا عطشان', 'أنا متعب', 'أنا نعسان', 'أنا بارد', 'أنا حار', 'أنا أحتاج الحمام', 'أنا أريد اللعب', 'أنا خائف', 'أنا حزين', 'أنا سعيد', 'أنا غاضب', 'أنا أشعر بالحكة', 'أنا أشعر بالألم', 'أنا أريد أن أرى أبي', 'أنا أريد أن أرى أمي', 'أنا أريد أن أرى أخي', 'أنا أريد أن أرى صديقي', 'أنا أريد الحليب', 'أنا أريد الطعام', 'أنا أريد الماء', 'أنا أريد الحلوى', 'أنا أريد لعبة', 'أنا أريد كتاب', 'أنا أريد موسيقى', 'أنا أريد الرقص', 'أنا أريد الغناء', 'أنا أريد الجري', 'أنا أريد القفز', 'أنا أريد الضحك', 'أنا أريد الاستراحة', 'أنا لا أريد هذا', 'أنا لا أريد هذا الطعام', 'أنا لا أريد الذهاب', 'أنا لا أستطيع'];
            return {
              id: `expr_l1_e${i + 1}`,
              levelId: 'expr_l1',
              type: 'sentence' as const,
              word: phrases[i],
              instruction: 'استمع وكرر تعبيرك عن احتياجاتك',
              difficulty: 'easy' as const,
              duration: 25,
              imageCategory: phrases[i].includes('جوع') || phrases[i].includes('طعام') || phrases[i].includes('حليب') ? 'food' : phrases[i].includes('ماء') ? 'drinks' : phrases[i].includes('لعب') ? 'activities' : 'feelings',
            };
          }),
        ],
      },
      {
        id: 'expr_l2',
        pathId: 'expression',
        level: 2,
        nameAr: 'الحوارات البسيطة',
        exercises: [
          ...Array.from({ length: 40 }, (_, i) => {
            const dialogues = ['السلام عليكم ورحمة الله', 'وعليكم السلام ورحمة الله', 'صباح الخير', 'صباح النور', 'كيف حالك؟', 'الحمد لله بخير', 'كيف الأسرة؟', 'الحمد لله جميعاً بخير', 'ما اسمك؟', 'أنا محمد', 'كم عمرك؟', 'أنا ست سنوات', 'من أين أنت؟', 'أنا من القاهرة', 'أين تسكن؟', 'أسكن في الجيزة', 'ما عملك؟', 'أنا معلم', 'ما اسم والديك؟', 'والدي محمد والدتي فاطمة', 'كم إخوة لديك؟', 'لي أخ واحد وأختان', 'ماذا تحب أن تفعل؟', 'أحب الكتابة واللعب', 'هل تذهب للمدرسة؟', 'نعم، أذهب يومياً', 'متى تذهب للمدرسة؟', 'أذهب في الصباح', 'هل تحب المدرسة؟', 'نعم، أحب معلماتي', 'ماذا تفعل بعد المدرسة؟', 'ألعب مع إخواني', 'هل عندك حيوانات أليفة؟', 'نعم، عندي قطة وكلب', 'ما اسم قطتك؟', 'اسم قطتي سوزي', 'هل تحب الحيوانات؟', 'نعم، أحب جميع الحيوانات', 'ما طعامك المفضل؟', 'أحب الفشار والبيتزا'];
            return {
              id: `expr_l2_e${i + 1}`,
              levelId: 'expr_l2',
              type: 'sentence' as const,
              word: dialogues[i],
              instruction: 'تبادل الحوار - استمع وأجب',
              difficulty: 'medium' as const,
              duration: 30,
              imageCategory: dialogues[i].includes('محمد') || dialogues[i].includes('قاهرة') ? 'family' : dialogues[i].includes('فشار') || dialogues[i].includes('طعام') ? 'food' : dialogues[i].includes('حيوان') ? 'animals' : 'family',
            };
          }),
        ],
      },
      {
        id: 'expr_l3',
        pathId: 'expression',
        level: 3,
        nameAr: 'الوصف والتعبير عن المشاعر',
        exercises: [
          ...Array.from({ length: 45 }, (_, i) => {
            const sentiments = ['أنا سعيد جداً اليوم', 'اليوم كان يوماً جميلاً', 'ذهبت إلى الحديقة مع أبي', 'لعبت مع أصدقائي لعبة الكرة', 'فزت في اللعبة وشعرت بالفخر', 'أكلنا فشار لذيذ تحت الشجرة', 'عدنا للبيت متعبين لكن سعداء', 'نمت بسلام تلك الليلة', 'حلمت بيوم جميل آخر', 'استيقظت وأنا منتعشة جداً', 'شعرت بالخوف من العاصفة', 'سمعت صوت الرعد العالي', 'لجأت إلى أمي واحتضنتني', 'اختفى الخوف عندما احتضنتني', 'شعرت بالأمان والهدوء', 'انتهت العاصفة بعد ساعة', 'خرجنا نرى الطبيعة الجميلة', 'كانت الشمس ساطعة جداً', 'تجمدت البرك وكانت تعكس السماء', 'كان منظراً رائعاً جداً', 'أنا حزيناً لأن صديقي ذهب', 'سأفتقده كثيراً', 'لكنني سأتصل به كل يوم', 'وسنلعب مع بعضنا البعض', 'عندما يعود سنكون سعداء جداً', 'أنا غاضباً لأن أخي أخذ لعبتي', 'قال أنه سيعيدها غداً', 'لكنني أريدها الآن', 'تحدثت مع أمي عن الموضوع', 'قالت لي أن أتعلم الصبر', 'قررت أن أسامحه', 'أدركت أن الصداقة أهم من اللعبة', 'أصبحنا أصدقاء مرة أخرى', 'شعرت براحة نفسية كبيرة', 'تعلمت درساً جميلاً', 'أنا متشوقة لعطلة الصيف', 'سأذهب إلى البحر مع عائلتي', 'سأسبح وألعب الكرة الطائرة', 'سأستمتع بوقتي مع الجميع', 'لا أستطيع الانتظار للعطلة', 'الأيام تمر ببطء لكنني متحمسة'];
            return {
              id: `expr_l3_e${i + 1}`,
              levelId: 'expr_l3',
              type: 'sentence' as const,
              word: sentiments[i],
              instruction: 'عبر عن مشاعرك ووصف تجربتك',
              difficulty: 'hard' as const,
              duration: 40,
              imageCategory: sentiments[i].includes('حزين') || sentiments[i].includes('خوف') ? 'feelings' : sentiments[i].includes('أب') || sentiments[i].includes('أمي') || sentiments[i].includes('أخي') ? 'family' : sentiments[i].includes('حديقة') || sentiments[i].includes('شجرة') ? 'flowers' : sentiments[i].includes('لعب') || sentiments[i].includes('كرة') ? 'activities' : 'feelings',
            };
          }),
        ],
      },
      {
        id: 'expr_l4',
        pathId: 'expression',
        level: 4,
        nameAr: 'المحادثات المتقدمة والحجج',
        exercises: [
          ...Array.from({ length: 40 }, (_, i) => {
            const arguments_ = ['أعتقد أن القراءة مهمة جداً', 'لأنها تطور عقولنا وتخيلنا', 'القراءة تأخذنا إلى عوالم جديدة', 'أنا أحب قراءة قصص الخيال العلمي', 'لماذا تحب الرياضيات؟', 'لأنها تساعدني على التفكير المنطقي', 'وتستخدم في كل شيء في حياتنا', 'الرياضيات تساعدني في الحسابات', 'أعتقد أن اللعب بالخارج صحي', 'لأنه يقوي أجسادنا ويطور عضلاتنا', 'والعب في الهواء الطلق يحسن مزاجنا', 'ويمنع الأمراض والسمنة', 'هل تتفق معي أن الطعام الصحي مهم؟', 'نعم، أتفق معك تماماً', 'الطعام الصحي يعطينا طاقة', 'ويساعدنا على النمو والتطور', 'أعتقد أن التعليم هو أساس المستقبل', 'لأن التعليم يفتح لنا فرصاً كثيرة', 'يساعدنا على فهم العالم من حولنا', 'ويعلمنا كيفية حل المشاكل', 'الأطفال الذين يدرسون جيداً يصبحون أشخاصاً ناجحين', 'لذلك يجب على كل طفل أن يركز على دراسته', 'أعتقد أن مساعدة الآخرين مهمة', 'لأنها تعطينا شعوراً بالسعادة والرضا', 'والعالم يصبح أفضل عندما نساعد بعضنا', 'الأشخاص الطيبون يساعدون الآخرين دائماً', 'أنا أحب أن أكون لطيفاً مع الجميع', 'هل تسامح صديقك بسبب اللعبة؟', 'نعم، لأن الصداقة أهم من الأشياء المادية', 'المسامحة تعطينا سلاماً داخلياً', 'وتقرب بيننا وبين الآخرين', 'أنا أحاول أن أكون صبوراً', 'حتى عندما لا أحصل على ما أريد فوراً', 'الصبر يساعدني على تحقيق أحلامي', 'والنجاح يحتاج إلى الوقت والجهد'];
            return {
              id: `expr_l4_e${i + 1}`,
              levelId: 'expr_l4',
              type: 'sentence' as const,
              word: arguments_[i],
              instruction: 'عبر عن رأيك وأعط أسباباً واضحة',
              difficulty: 'hard' as const,
              duration: 45,
              imageCategory: arguments_[i].includes('قراءة') || arguments_[i].includes('كتاب') ? 'objects' : arguments_[i].includes('رياضيات') || arguments_[i].includes('حسابات') ? 'objects' : arguments_[i].includes('لعب') || arguments_[i].includes('خارج') ? 'activities' : arguments_[i].includes('طعام') ? 'food' : arguments_[i].includes('تعليم') ? 'objects' : 'feelings',
            };
          }),
        ],
      },
    ],
  },
];

// ========== CONSULTANTS DATABASE ==========
export const CONSULTANTS: Consultant[] = [
  {
    id: 'consultant_1',
    name: 'أ.د هاني محمود',
    title: 'أخصائي نطق وتخاطب',
    bio: 'أخصائي نطق معتمد دولياً مع 15 سنة خبرة في علاج اللدغات والتأخر اللغوي',
    specialties: ['علاج اللدغات', 'التأخر اللغوي', 'التأهيل السمعي'],
    rating: 4.9,
    reviewCount: 127,
    pricePerSession: 150,
    image: require('../assets/exercise-images/professional_family_therapy_flashcards.png'),
  },
  {
    id: 'consultant_2',
    name: 'د. فاطمة عبد الله',
    title: 'أخصائية تطور اللغة',
    bio: 'متخصصة في تطور اللغة والتواصل للأطفال من عمر سنة إلى 6 سنوات',
    specialties: ['التطور اللغوي', 'التعبير اللغوي', 'المحادثة'],
    rating: 4.8,
    reviewCount: 95,
    pricePerSession: 120,
    image: require('../assets/exercise-images/professional_animal_therapy_flashcards.png'),
  },
  {
    id: 'consultant_3',
    name: 'أ. محمد سليم',
    title: 'أخصائي التأهيل السمعي',
    bio: 'متخصص في تأهيل الأطفال الصم وضعاف السمع مع تقنيات حديثة',
    specialties: ['التأهيل السمعي', 'التواصل', 'تدريب السمع'],
    rating: 4.7,
    reviewCount: 78,
    pricePerSession: 180,
    image: require('../assets/exercise-images/professional_body_parts_therapy_flashcards.png'),
  },
];

// ========== HELPER FUNCTIONS ==========
export function getPathById(pathId: string): TherapyPath | undefined {
  return THERAPY_PATHS.find(p => p.id === pathId);
}

export function getLevelById(pathId: string, levelId: string) {
  const path = getPathById(pathId);
  return path?.levels.find(l => l.id === levelId);
}

const CATEGORY_IMAGES: { [key: string]: any } = {
  letters: require('../assets/exercise-images/professional_arabic_letters_therapy_cards.png'),
  animals: require('../assets/exercise-images/professional_animal_therapy_flashcards.png'),
  food: require('../assets/exercise-images/professional_food_therapy_flashcards.png'),
  body: require('../assets/exercise-images/professional_body_parts_therapy_flashcards.png'),
  colors: require('../assets/exercise-images/professional_color_therapy_flashcards.png'),
  shapes: require('../assets/exercise-images/professional_shapes_therapy_flashcards.png'),
  family: require('../assets/exercise-images/professional_family_therapy_flashcards.png'),
  objects: require('../assets/exercise-images/professional_household_therapy_flashcards.png'),
  toys: require('../assets/exercise-images/professional_toys_therapy_flashcards.png'),
  drinks: require('../assets/exercise-images/professional_drinks_therapy_flashcards.png'),
  clothes: require('../assets/exercise-images/professional_clothing_therapy_flashcards.png'),
  flowers: require('../assets/exercise-images/professional_color_therapy_flashcards.png'),
  activities: require('../assets/exercise-images/professional_activities_therapy_flashcards.png'),
  sounds: require('../assets/exercise-images/professional_shapes_therapy_flashcards.png'),
  feelings: require('../assets/exercise-images/professional_shapes_therapy_flashcards.png'),
};

export function getCategoryImage(category: string): any {
  return CATEGORY_IMAGES[category] || CATEGORY_IMAGES.objects;
}

export function getTotalExercises(): number {
  return THERAPY_PATHS.reduce((total, path) => {
    return total + path.levels.reduce((levelTotal, level) => {
      return levelTotal + level.exercises.length;
    }, 0);
  }, 0);
}

export function getPathStats() {
  return THERAPY_PATHS.map(path => ({
    name: path.nameAr,
    totalExercises: path.levels.reduce((total, level) => total + level.exercises.length, 0),
    levels: path.levels.length,
  }));
}
