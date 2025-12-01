// PROFESSIONAL STANDARDIZED ASSESSMENT SCORING ENGINE
// Implements norm-referenced scoring based on OWLS-II methodology

import { ASSESSMENT_MODULES } from './assessmentQuestions';
import {
  LANGUAGE_RECEPTIVE_NORMS,
  LANGUAGE_EXPRESSIVE_NORMS,
  ARTICULATION_NORMS,
  findNormValue,
  getScoreInterpretation,
  getConfidenceInterval,
  getAgeRangeForAge,
} from './assessmentNorms';
import type { AssessmentType } from '@/types';

export interface AssessmentScoreResult {
  assessmentType: AssessmentType;
  assessmentName: string;
  rawScore: number;
  maxRawScore: number;
  standardScore: number;
  percentileRank: number;
  ageEquivalent: string;
  confidenceInterval: { lower: number; upper: number };
  interpretation: string;
  severity: 'exceptional' | 'above_average' | 'average' | 'below_average' | 'disorder';
  recommendations: string;
  clinicalSummary: string;
}

export function scoreAssessment(
  assessmentType: AssessmentType,
  answers: { questionId: string; score: number }[],
  childAgeMonths: number
): AssessmentScoreResult {
  // Calculate raw score (sum of all answer scores)
  const rawScore = answers.reduce((sum, answer) => sum + answer.score, 0);
  
  // Get assessment module to calculate max score
  const module = ASSESSMENT_MODULES.find(m => m.id === assessmentType);
  const maxRawScore = module ? module.questions.length * 3 : 0;

  // Get appropriate norm table based on assessment type
  let normTables: any[] = [];
  switch (assessmentType) {
    case 'language_receptive':
      normTables = LANGUAGE_RECEPTIVE_NORMS;
      break;
    case 'language_expressive':
      normTables = LANGUAGE_EXPRESSIVE_NORMS;
      break;
    case 'articulation':
      normTables = ARTICULATION_NORMS;
      break;
    default:
      // For other assessments, use simplified percentile calculation
      return getSimplifiedScore(assessmentType, rawScore, maxRawScore, childAgeMonths);
  }

  // Convert raw score to standard score using norm table
  const normResult = findNormValue(normTables, childAgeMonths, Math.floor(rawScore));
  
  if (!normResult) {
    return getSimplifiedScore(assessmentType, rawScore, maxRawScore, childAgeMonths);
  }

  const standardScore = normResult.standardScore;
  const percentileRank = normResult.percentile;
  const interpretation = getScoreInterpretation(standardScore);
  const confidenceInterval = getConfidenceInterval(standardScore, 95);
  const ageRange = getAgeRangeForAge(childAgeMonths);
  
  // Calculate age equivalent (simplified - in real OWLS, this comes from norm tables)
  const rawScorePercentage = (rawScore / maxRawScore) * 100;
  const estimatedAgeMonthsDelay = Math.max(0, childAgeMonths - Math.round((rawScorePercentage / 100) * 12));
  const ageEquivalent = getAgeEquivalent(estimatedAgeMonthsDelay);

  // Generate recommendations based on score
  let recommendations = '';
  switch (interpretation.severity) {
    case 'exceptional':
      recommendations = 'Congratulations! Your child demonstrates exceptional language abilities above peers.';
      break;
    case 'above_average':
      recommendations = 'Your child is performing above average in this area. Continue current activities to maintain progress.';
      break;
    case 'average':
      recommendations = 'Your child is performing within average limits. Standard language development activities recommended.';
      break;
    case 'below_average':
      recommendations = 'Your child is performing below age expectations. Consider consultation with a speech-language pathologist for targeted intervention.';
      break;
    case 'disorder':
      recommendations = 'Performance indicates a possible language disorder. Professional speech-language pathology evaluation is strongly recommended for diagnosis and intervention planning.';
      break;
  }

  const clinicalSummary = generateClinicalSummary(
    module?.nameAr || assessmentType,
    standardScore,
    percentileRank,
    interpretation.label,
    ageRange?.label || 'Unknown age',
    confidenceInterval
  );

  return {
    assessmentType,
    assessmentName: module?.nameAr || assessmentType,
    rawScore,
    maxRawScore,
    standardScore,
    percentileRank,
    ageEquivalent,
    confidenceInterval,
    interpretation: interpretation.label,
    severity: interpretation.severity,
    recommendations,
    clinicalSummary,
  };
}

function getSimplifiedScore(
  assessmentType: AssessmentType,
  rawScore: number,
  maxRawScore: number,
  childAgeMonths: number
): AssessmentScoreResult {
  // Simplified scoring for assessments without norm tables
  const rawScorePercentage = (rawScore / maxRawScore) * 100;
  const standardScore = 40 + (rawScorePercentage / 100) * 90; // Map 0-100% to 40-130 standard score
  const percentileRank = rawScorePercentage; // Simplified percentile
  
  const interpretation = getScoreInterpretation(standardScore);
  const confidenceInterval = getConfidenceInterval(standardScore, 95);
  const module = ASSESSMENT_MODULES.find(m => m.id === assessmentType);
  
  const recommendations = getRecommendationsForPercentage(rawScorePercentage);
  const clinicalSummary = generateClinicalSummary(
    module?.nameAr || assessmentType,
    Math.round(standardScore),
    Math.round(percentileRank),
    interpretation.label,
    'Standard Assessment',
    confidenceInterval
  );

  return {
    assessmentType,
    assessmentName: module?.nameAr || assessmentType,
    rawScore,
    maxRawScore,
    standardScore: Math.round(standardScore),
    percentileRank: Math.round(percentileRank),
    ageEquivalent: '-',
    confidenceInterval,
    interpretation: interpretation.label,
    severity: interpretation.severity,
    recommendations,
    clinicalSummary,
  };
}

function getAgeEquivalent(ageMonths: number): string {
  const years = Math.floor(ageMonths / 12);
  const months = ageMonths % 12;
  if (years === 0) return `${months}م`;
  return `${years}س ${months}م`;
}

function getRecommendationsForPercentage(percentage: number): string {
  if (percentage >= 80) return 'Excellent performance - continue current activities';
  if (percentage >= 60) return 'Good performance - some areas for targeted practice';
  if (percentage >= 40) return 'Moderate performance - intervention recommended';
  return 'Low performance - professional evaluation strongly recommended';
}

function generateClinicalSummary(
  assessmentName: string,
  standardScore: number,
  percentileRank: number,
  interpretation: string,
  ageGroup: string,
  confidenceInterval: { lower: number; upper: number }
): string {
  return `تقرير التقييم الإكلينيكي

التقييم: ${assessmentName}
العمر: ${ageGroup}

النتائج:
- الدرجة الخام: من الدرجات المحصلة
- الدرجة المعيارية: ${standardScore} (المتوسط = 100، الانحراف المعياري = 15)
- النسبة المئوية: ${percentileRank}% (أعلى من ${percentileRank}% من الأطفال بنفس العمر)
- فترة الثقة 95%: ${confidenceInterval.lower}-${confidenceInterval.upper}

التفسير: ${interpretation}
المستوى الأداء: ${getPerformanceLevel(standardScore)}

الملخص الإكلينيكي:
يُشير التقييم إلى أن الطفل يحقق أداءً ${interpretation.toLowerCase()} في هذا المجال. 
الدرجة المعيارية البالغة ${standardScore} تضع الطفل في ${getPercentileDescription(percentileRank)}.`;
}

function getPerformanceLevel(standardScore: number): string {
  if (standardScore > 130) return 'استثنائي';
  if (standardScore >= 116) return 'فوق المتوسط';
  if (standardScore >= 85) return 'متوسط';
  if (standardScore >= 70) return 'دون المتوسط';
  return 'قد يشير إلى اضطراب';
}

function getPercentileDescription(percentile: number): string {
  if (percentile >= 84) return 'الفئة العليا من الأداء';
  if (percentile >= 50) return 'الفئة المتوسطة من الأداء';
  if (percentile >= 16) return 'الفئة السفلية من الأداء';
  return 'الفئة جداً السفلية من الأداء';
}
