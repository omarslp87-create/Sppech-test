/**
 * NORM-BASED SCORING FOR SPEECH & LANGUAGE ASSESSMENTS
 * Converts raw scores to Standard Scores (M=100, SD=15) and Percentile Ranks
 * Following OWLS-II format
 */

export interface RawScore {
  moduleId: string;
  rawScore: number;
  ageGroup: number;
}

export interface StandardScore {
  moduleId: string;
  rawScore: number;
  standardScore: number;
  percentileRank: number;
  category: 'significantly_below' | 'below' | 'average' | 'above' | 'significantly_above';
  categoryAr: string;
  severity: 'severe' | 'moderate' | 'mild' | 'normal' | 'superior';
}

// Age-based normative data (M=100, SD=15)
// These are representative values based on typical SLP assessment norms
const NORMATIVE_MEANS: { [key: string]: { [key: number]: number } } = {
  language_receptive: {
    18: 15, 20: 18, 22: 22, 24: 25, 26: 28, 28: 31, 30: 35, 32: 38, 34: 41, 36: 45, 42: 48, 48: 50,
  },
  language_expressive: {
    18: 10, 20: 14, 22: 18, 24: 22, 26: 26, 28: 30, 30: 35, 32: 40, 34: 44, 36: 48, 42: 51, 48: 54,
  },
  articulation: {
    24: 30, 26: 32, 28: 36, 30: 42, 32: 48, 34: 52, 36: 56, 42: 58, 48: 60,
  },
  phonology: {
    24: 25, 26: 28, 28: 32, 30: 38, 32: 44, 34: 50, 36: 54, 42: 57, 48: 60,
  },
  fluency: {
    30: 40, 32: 42, 34: 45, 36: 48, 42: 52, 48: 54,
  },
  voice: {
    30: 35, 32: 38, 34: 42, 36: 46, 42: 50, 48: 52,
  },
  hearing: {
    18: 20, 20: 25, 22: 30, 24: 35, 26: 40, 28: 44, 30: 48, 32: 50, 34: 52, 36: 54, 42: 58, 48: 60,
  },
  pragmatics: {
    24: 28, 26: 32, 28: 36, 30: 40, 32: 44, 34: 48, 36: 52, 42: 55, 48: 58,
  },
};

const NORMATIVE_SDS: { [key: string]: { [key: number]: number } } = {
  language_receptive: {
    18: 5, 20: 5.5, 22: 6, 24: 6.5, 26: 7, 28: 7.5, 30: 8, 32: 8, 34: 8, 36: 8, 42: 8, 48: 8,
  },
  language_expressive: {
    18: 4, 20: 4.5, 22: 5, 24: 5.5, 26: 6, 28: 6.5, 30: 7, 32: 7, 34: 7, 36: 7, 42: 7, 48: 7,
  },
  articulation: {
    24: 7, 26: 7.5, 28: 8, 30: 8, 32: 8, 34: 8, 36: 8, 42: 8, 48: 8,
  },
  phonology: {
    24: 6, 26: 6.5, 28: 7, 30: 7.5, 32: 8, 34: 8, 36: 8, 42: 8, 48: 8,
  },
  fluency: {
    30: 7, 32: 7.5, 34: 8, 36: 8, 42: 8, 48: 8,
  },
  voice: {
    30: 6.5, 32: 7, 34: 7.5, 36: 8, 42: 8, 48: 8,
  },
  hearing: {
    18: 6, 20: 6.5, 22: 7, 24: 7.5, 26: 8, 28: 8, 30: 8, 32: 8, 34: 8, 36: 8, 42: 8, 48: 8,
  },
  pragmatics: {
    24: 6.5, 26: 7, 28: 7.5, 30: 8, 32: 8, 34: 8, 36: 8, 42: 8, 48: 8,
  },
};

function getNormativeData(moduleId: string, ageGroup: number): { mean: number; sd: number } {
  const means = NORMATIVE_MEANS[moduleId] || {};
  const sds = NORMATIVE_SDS[moduleId] || {};
  
  let closestAge = Object.keys(means).map(Number).sort((a, b) => Math.abs(a - ageGroup) - Math.abs(b - ageGroup))[0] || 30;
  
  return {
    mean: means[closestAge] || 40,
    sd: sds[closestAge] || 7,
  };
}

function zScoreToPercentile(zScore: number): number {
  // Standard normal distribution approximation
  const t = 1 / (1 + 0.2316419 * Math.abs(zScore));
  const d = 0.3989423 * Math.exp(-zScore * zScore / 2);
  const prob = d * t * (0.319381530 - 0.356563782 * t + 1.781477937 * t * t - 1.821255978 * t * t * t + 1.330274429 * t * t * t * t);
  return zScore >= 0 ? Math.round((1 - prob) * 100) : Math.round(prob * 100);
}

function getCategory(standardScore: number): { category: StandardScore['category']; categoryAr: string; severity: StandardScore['severity'] } {
  if (standardScore >= 115) {
    return { category: 'significantly_above', categoryAr: 'أعلى بكثير من المتوسط', severity: 'superior' };
  } else if (standardScore >= 110) {
    return { category: 'above', categoryAr: 'أعلى من المتوسط', severity: 'normal' };
  } else if (standardScore >= 90) {
    return { category: 'average', categoryAr: 'متوسط', severity: 'normal' };
  } else if (standardScore >= 80) {
    return { category: 'below', categoryAr: 'أقل من المتوسط', severity: 'mild' };
  } else {
    return { category: 'significantly_below', categoryAr: 'أقل بكثير من المتوسط', severity: 'severe' };
  }
}

export function calculateStandardScore(rawScore: RawScore): StandardScore {
  const { mean, sd } = getNormativeData(rawScore.moduleId, rawScore.ageGroup);
  const zScore = (rawScore.rawScore - mean) / sd;
  const standardScore = Math.round(100 + zScore * 15);
  const percentileRank = zScoreToPercentile(zScore);
  const { category, categoryAr, severity } = getCategory(standardScore);

  return {
    moduleId: rawScore.moduleId,
    rawScore: rawScore.rawScore,
    standardScore: Math.max(40, Math.min(160, standardScore)), // Clamp between 40-160
    percentileRank,
    category,
    categoryAr,
    severity,
  };
}

export function generateTreatmentPlan(results: StandardScore[]): any {
  const deficits = results.filter(r => r.severity !== 'normal' && r.severity !== 'superior');
  
  const prioritizedAreas = deficits.sort((a, b) => {
    const severityOrder: { [key: string]: number } = { severe: 0, moderate: 1, mild: 2 };
    return (severityOrder[a.severity] || 3) - (severityOrder[b.severity] || 3);
  }).slice(0, 3); // Top 3 priority areas

  return {
    overallStatus: results.every(r => r.severity === 'normal' || r.severity === 'superior') ? 'typically_developing' : 'intervention_needed',
    priorityAreas: prioritizedAreas.map(r => ({
      module: r.moduleId,
      standardScore: r.standardScore,
      percentileRank: r.percentileRank,
      severity: r.severity,
      recommendations: getRecommendations(r.moduleId, r.severity),
    })),
    overallRecommendation: getOverallRecommendation(results),
  };
}

function getRecommendations(moduleId: string, severity: string): string[] {
  const recommendations: { [key: string]: { [key: string]: string[] } } = {
    language_receptive: {
      severe: ['تقييم سمعي شامل', 'تدخل كثيف يومي', 'برنامج تطوير مفردات منظم', 'تقييم عصبي إن لزم'],
      moderate: ['جلسات علاجية 2-3 مرات أسبوعياً', 'تمارين في المنزل 3-4 مرات يومياً', 'تقييم سمعي', 'بيئة غنية باللغة'],
      mild: ['جلسات علاجية أسبوعية', 'تمارين منزلية منتظمة', 'تعريض لمحفزات لغوية متنوعة'],
    },
    language_expressive: {
      severe: ['تدخل مكثف يومي', 'نمذجة لغوية مستمرة', 'تقييم شامل للتطور', 'استراتيجيات تعزيز مكثفة'],
      moderate: ['جلسات 2-3 مرات أسبوعياً', 'تمارين منزلية يومية', 'لعب موجه لتطوير اللغة', 'تعليم استراتيجيات للوالدين'],
      mild: ['جلسات أسبوعية', 'تمارين منزلية', 'قراءة تفاعلية', 'محادثة موجهة'],
    },
    articulation: {
      severe: ['جلسات 2-3 مرات أسبوعياً', 'تمارين منزلية مكثفة', 'تحليل صوتي دقيق', 'نمذجة وتقليد مستمر'],
      moderate: ['جلسات أسبوعية', 'ألعاب نطقية', 'تمارين منزلية', 'حساسية للأصوات'],
      mild: ['جلسات كل أسبوعين', 'تمارين نطق منزلية', 'لعب لغوي', 'قراءة مشاركة'],
    },
    fluency: {
      severe: ['جلسات متخصصة في الطلاقة', 'تقنيات إدارة التوتر', 'بيئة دعم إيجابية', 'متابعة نفسية'],
      moderate: ['جلسات علاجية منتظمة', 'تقنيات إبطاء الكلام', 'تمارين تنفسية', 'دعم عاطفي'],
      mild: ['مراقبة منتظمة', 'تقنيات استرخاء', 'بيئة داعمة', 'تشجيع إيجابي'],
    },
    pragmatics: {
      severe: ['تدريب على المهارات الاجتماعية', 'لعب اجتماعي منظم', 'تمارين تفاعل منتظمة', 'بيئة اجتماعية منظمة'],
      moderate: ['جلسات تفاعل اجتماعي', 'لعب موجه', 'تعليم قواعد المحادثة', 'ممارسة الحوار'],
      mild: ['نشاطات اجتماعية', 'لعب حر موجه', 'تعليم كلام عرضي', 'فرص اجتماعية'],
    },
    voice: {
      severe: ['إحالة للأنف والأذن والحنجرة', 'جلسات صوتية متخصصة', 'نظافة صوتية صارمة', 'متابعة طبية'],
      moderate: ['جلسات صوتية منتظمة', 'تقنيات صوتية صحية', 'تمارين تنفسية', 'استرخاء الحنجرة'],
      mild: ['مراقبة صحة الصوت', 'نصائح صوتية', 'ترطيب كافي', 'تجنب التوتر الصوتي'],
    },
    hearing: {
      severe: ['إحالة أوديولوجية فورية', 'اختبار سمع شامل', 'أجهزة مساعدة محتملة', 'تدخل مكثف'],
      moderate: ['اختبار سمع', 'تقييم أوديولوجي', 'تدريب استقبال سمعي', 'جلسات منتظمة'],
      mild: ['اختبار سمع دوري', 'تدريب تمييز سمعي', 'مراقبة', 'تقييم دوري'],
    },
  };

  return recommendations[moduleId]?.[severity] || ['متابعة دورية', 'تقييم إضافي'];
}

function getOverallRecommendation(results: StandardScore[]): string {
  const averageScore = Math.round(results.reduce((sum, r) => sum + r.standardScore, 0) / results.length);
  
  if (averageScore >= 110) {
    return 'الطفل يتطور بشكل طبيعي أو متقدم. متابعة دورية موصى بها.';
  } else if (averageScore >= 90) {
    return 'تطور نموذجي مع بعض المجالات التي قد تستفيد من الدعم. متابعة موصى بها.';
  } else if (averageScore >= 80) {
    return 'تأخر نموي خفيف إلى متوسط. تدخل علاجي موصى به.';
  } else {
    return 'تأخر نموي ملحوظ. تدخل كثيف وتقييم شامل موصى به بشدة.';
  }
}
