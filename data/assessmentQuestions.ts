import type { AssessmentQuestion } from '@/types';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q1',
    question: 'هل يستطيع الطفل قول اسمه بوضوح؟',
    category: 'articulation',
    ageGroup: 2,
    options: [
      { id: 'q1_a', text: 'نعم، بوضوح تام', score: 3 },
      { id: 'q1_b', text: 'نعم، مع بعض الصعوبة', score: 2 },
      { id: 'q1_c', text: 'نادراً ما يفعل ذلك', score: 1 },
      { id: 'q1_d', text: 'لا يستطيع', score: 0 },
    ],
  },
  {
    id: 'q2',
    question: 'كم كلمة تقريباً يستخدمها في حديثه اليومي؟',
    category: 'vocabulary',
    ageGroup: 2,
    options: [
      { id: 'q2_a', text: 'أكثر من 50 كلمة', score: 3 },
      { id: 'q2_b', text: '20-50 كلمة', score: 2 },
      { id: 'q2_c', text: '10-20 كلمة', score: 1 },
      { id: 'q2_d', text: 'أقل من 10 كلمات', score: 0 },
    ],
  },
  {
    id: 'q3',
    question: 'هل يستطيع تكوين جمل من كلمتين أو أكثر؟',
    category: 'expression',
    ageGroup: 2,
    options: [
      { id: 'q3_a', text: 'نعم، جمل من 3 كلمات أو أكثر', score: 3 },
      { id: 'q3_b', text: 'نعم، جمل من كلمتين', score: 2 },
      { id: 'q3_c', text: 'أحياناً كلمتين', score: 1 },
      { id: 'q3_d', text: 'كلمات مفردة فقط', score: 0 },
    ],
  },
  {
    id: 'q4',
    question: 'هل يفهم التعليمات البسيطة مثل "أعطني الكرة"؟',
    category: 'comprehension',
    ageGroup: 2,
    options: [
      { id: 'q4_a', text: 'نعم، دائماً', score: 3 },
      { id: 'q4_b', text: 'في أغلب الأحيان', score: 2 },
      { id: 'q4_c', text: 'أحياناً', score: 1 },
      { id: 'q4_d', text: 'نادراً أو لا يفهم', score: 0 },
    ],
  },
  {
    id: 'q5',
    question: 'هل ينطق الحروف بشكل صحيح؟',
    category: 'articulation',
    ageGroup: 3,
    options: [
      { id: 'q5_a', text: 'معظم الحروف صحيحة', score: 3 },
      { id: 'q5_b', text: 'بعض الأخطاء البسيطة', score: 2 },
      { id: 'q5_c', text: 'صعوبة في عدة حروف', score: 1 },
      { id: 'q5_d', text: 'صعوبة كبيرة في النطق', score: 0 },
    ],
  },
  {
    id: 'q6',
    question: 'هل يستطيع سرد قصة بسيطة أو حدث حصل معه؟',
    category: 'expression',
    ageGroup: 4,
    options: [
      { id: 'q6_a', text: 'نعم، بتفاصيل جيدة', score: 3 },
      { id: 'q6_b', text: 'نعم، لكن بشكل مبسط', score: 2 },
      { id: 'q6_c', text: 'يحاول لكن بصعوبة', score: 1 },
      { id: 'q6_d', text: 'لا يستطيع', score: 0 },
    ],
  },
  {
    id: 'q7',
    question: 'هل يستطيع اتباع تعليمات من خطوتين؟',
    category: 'comprehension',
    ageGroup: 3,
    options: [
      { id: 'q7_a', text: 'نعم، بسهولة', score: 3 },
      { id: 'q7_b', text: 'في أغلب الأحيان', score: 2 },
      { id: 'q7_c', text: 'يحتاج للتكرار', score: 1 },
      { id: 'q7_d', text: 'لا يستطيع', score: 0 },
    ],
  },
  {
    id: 'q8',
    question: 'هل يستخدم الضمائر بشكل صحيح (أنا، أنت، هو)؟',
    category: 'vocabulary',
    ageGroup: 3,
    options: [
      { id: 'q8_a', text: 'نعم، بشكل صحيح', score: 3 },
      { id: 'q8_b', text: 'أحياناً يخلط بينها', score: 2 },
      { id: 'q8_c', text: 'غالباً يخلط بينها', score: 1 },
      { id: 'q8_d', text: 'لا يستخدمها', score: 0 },
    ],
  },
  {
    id: 'q9',
    question: 'هل يستطيع نطق حرف الراء بوضوح؟',
    category: 'articulation',
    ageGroup: 5,
    options: [
      { id: 'q9_a', text: 'نعم، بوضوح', score: 3 },
      { id: 'q9_b', text: 'مع بعض الصعوبة', score: 2 },
      { id: 'q9_c', text: 'يستبدله بحرف آخر', score: 1 },
      { id: 'q9_d', text: 'لا يستطيع نطقه', score: 0 },
    ],
  },
  {
    id: 'q10',
    question: 'هل يستطيع وصف صورة أو مشهد؟',
    category: 'expression',
    ageGroup: 4,
    options: [
      { id: 'q10_a', text: 'نعم، بتفاصيل', score: 3 },
      { id: 'q10_b', text: 'يذكر العناصر الرئيسية', score: 2 },
      { id: 'q10_c', text: 'يذكر شيء أو اثنين', score: 1 },
      { id: 'q10_d', text: 'لا يستطيع', score: 0 },
    ],
  },
  {
    id: 'q11',
    question: 'هل يفهم المفاهيم المكانية (فوق، تحت، بجانب)؟',
    category: 'comprehension',
    ageGroup: 3,
    options: [
      { id: 'q11_a', text: 'نعم، جميعها', score: 3 },
      { id: 'q11_b', text: 'معظمها', score: 2 },
      { id: 'q11_c', text: 'بعضها', score: 1 },
      { id: 'q11_d', text: 'لا يفهمها', score: 0 },
    ],
  },
  {
    id: 'q12',
    question: 'هل يستخدم كلمات الربط (و، لكن، لأن)؟',
    category: 'vocabulary',
    ageGroup: 4,
    options: [
      { id: 'q12_a', text: 'نعم، بشكل صحيح', score: 3 },
      { id: 'q12_b', text: 'أحياناً', score: 2 },
      { id: 'q12_c', text: 'نادراً', score: 1 },
      { id: 'q12_d', text: 'لا يستخدمها', score: 0 },
    ],
  },
];

export function calculateLanguageAge(answers: { questionId: string; score: number }[]): {
  languageAge: number;
  categoryScores: {
    vocabulary: number;
    comprehension: number;
    articulation: number;
    expression: number;
  };
} {
  const categoryTotals: Record<string, { score: number; count: number }> = {
    vocabulary: { score: 0, count: 0 },
    comprehension: { score: 0, count: 0 },
    articulation: { score: 0, count: 0 },
    expression: { score: 0, count: 0 },
  };

  answers.forEach(answer => {
    const question = ASSESSMENT_QUESTIONS.find(q => q.id === answer.questionId);
    if (question) {
      categoryTotals[question.category].score += answer.score;
      categoryTotals[question.category].count += 1;
    }
  });

  const categoryScores = {
    vocabulary: categoryTotals.vocabulary.count > 0 
      ? Math.round((categoryTotals.vocabulary.score / (categoryTotals.vocabulary.count * 3)) * 100) 
      : 0,
    comprehension: categoryTotals.comprehension.count > 0 
      ? Math.round((categoryTotals.comprehension.score / (categoryTotals.comprehension.count * 3)) * 100) 
      : 0,
    articulation: categoryTotals.articulation.count > 0 
      ? Math.round((categoryTotals.articulation.score / (categoryTotals.articulation.count * 3)) * 100) 
      : 0,
    expression: categoryTotals.expression.count > 0 
      ? Math.round((categoryTotals.expression.score / (categoryTotals.expression.count * 3)) * 100) 
      : 0,
  };

  const totalScore = answers.reduce((sum, a) => sum + a.score, 0);
  const maxScore = answers.length * 3;
  const percentage = (totalScore / maxScore) * 100;
  
  let languageAge: number;
  if (percentage >= 90) {
    languageAge = 6;
  } else if (percentage >= 75) {
    languageAge = 5;
  } else if (percentage >= 60) {
    languageAge = 4;
  } else if (percentage >= 45) {
    languageAge = 3;
  } else if (percentage >= 30) {
    languageAge = 2;
  } else {
    languageAge = 1;
  }

  return { languageAge, categoryScores };
}

export function getRecommendedPath(categoryScores: {
  vocabulary: number;
  comprehension: number;
  articulation: number;
  expression: number;
}): string {
  const minCategory = Object.entries(categoryScores).reduce((min, [key, value]) => 
    value < min.value ? { key, value } : min
  , { key: 'articulation', value: 100 });

  if (minCategory.key === 'articulation') {
    return 'articulation';
  } else if (minCategory.key === 'vocabulary' || minCategory.key === 'comprehension') {
    return 'delay';
  } else {
    return 'expression';
  }
}
