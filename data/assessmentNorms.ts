// STANDARDIZED ASSESSMENT NORMS & CONVERSION TABLES
// Based on OWLS-II style norm-referenced scoring (Mean=100, SD=15)
// Age-stratified conversion tables for clinical assessments

export interface AgeRange {
  minMonths: number;
  maxMonths: number;
  label: string;
}

export interface NormTable {
  ageRange: AgeRange;
  conversionTable: { rawScore: number; standardScore: number; percentile: number }[];
}

// Age ranges in months (minimum, maximum)
export const AGE_RANGES: { [key: string]: AgeRange } = {
  '12_18': { minMonths: 12, maxMonths: 18, label: '12-18 months' },
  '18_24': { minMonths: 18, maxMonths: 24, label: '18-24 months' },
  '24_30': { minMonths: 24, maxMonths: 30, label: '2-2.5 years' },
  '30_36': { minMonths: 30, maxMonths: 36, label: '2.5-3 years' },
  '36_42': { minMonths: 36, maxMonths: 42, label: '3-3.5 years' },
  '42_48': { minMonths: 42, maxMonths: 48, label: '3.5-4 years' },
  '48_54': { minMonths: 48, maxMonths: 54, label: '4-4.5 years' },
  '54_60': { minMonths: 54, maxMonths: 60, label: '4.5-5 years' },
  '60_66': { minMonths: 60, maxMonths: 66, label: '5-5.5 years' },
  '66_72': { minMonths: 66, maxMonths: 72, label: '5.5-6 years' },
};

// Language Receptive Assessment Norms (Arabic)
export const LANGUAGE_RECEPTIVE_NORMS: NormTable[] = [
  {
    ageRange: AGE_RANGES['18_24'],
    conversionTable: [
      { rawScore: 0, standardScore: 40, percentile: 0.1 },
      { rawScore: 1, standardScore: 50, percentile: 0.2 },
      { rawScore: 2, standardScore: 60, percentile: 0.8 },
      { rawScore: 3, standardScore: 70, percentile: 2 },
      { rawScore: 4, standardScore: 80, percentile: 9 },
      { rawScore: 5, standardScore: 90, percentile: 25 },
      { rawScore: 6, standardScore: 100, percentile: 50 },
      { rawScore: 7, standardScore: 110, percentile: 75 },
      { rawScore: 8, standardScore: 120, percentile: 91 },
      { rawScore: 9, standardScore: 130, percentile: 98 },
    ],
  },
  {
    ageRange: AGE_RANGES['24_30'],
    conversionTable: [
      { rawScore: 0, standardScore: 45, percentile: 0.1 },
      { rawScore: 1, standardScore: 55, percentile: 0.4 },
      { rawScore: 2, standardScore: 65, percentile: 1 },
      { rawScore: 3, standardScore: 75, percentile: 5 },
      { rawScore: 4, standardScore: 85, percentile: 16 },
      { rawScore: 5, standardScore: 95, percentile: 37 },
      { rawScore: 6, standardScore: 100, percentile: 50 },
      { rawScore: 7, standardScore: 105, percentile: 63 },
      { rawScore: 8, standardScore: 115, percentile: 84 },
      { rawScore: 9, standardScore: 125, percentile: 95 },
    ],
  },
  {
    ageRange: AGE_RANGES['30_36'],
    conversionTable: [
      { rawScore: 0, standardScore: 50, percentile: 0.1 },
      { rawScore: 1, standardScore: 60, percentile: 0.8 },
      { rawScore: 2, standardScore: 70, percentile: 2 },
      { rawScore: 3, standardScore: 80, percentile: 9 },
      { rawScore: 4, standardScore: 90, percentile: 25 },
      { rawScore: 5, standardScore: 100, percentile: 50 },
      { rawScore: 6, standardScore: 110, percentile: 75 },
      { rawScore: 7, standardScore: 120, percentile: 91 },
      { rawScore: 8, standardScore: 130, percentile: 98 },
      { rawScore: 9, standardScore: 140, percentile: 99.9 },
    ],
  },
  {
    ageRange: AGE_RANGES['36_42'],
    conversionTable: [
      { rawScore: 0, standardScore: 55, percentile: 0.1 },
      { rawScore: 1, standardScore: 65, percentile: 1 },
      { rawScore: 2, standardScore: 75, percentile: 5 },
      { rawScore: 3, standardScore: 85, percentile: 16 },
      { rawScore: 4, standardScore: 95, percentile: 37 },
      { rawScore: 5, standardScore: 100, percentile: 50 },
      { rawScore: 6, standardScore: 105, percentile: 63 },
      { rawScore: 7, standardScore: 115, percentile: 84 },
      { rawScore: 8, standardScore: 125, percentile: 95 },
      { rawScore: 9, standardScore: 135, percentile: 99 },
    ],
  },
];

// Language Expressive Assessment Norms (Arabic)
export const LANGUAGE_EXPRESSIVE_NORMS: NormTable[] = [
  {
    ageRange: AGE_RANGES['18_24'],
    conversionTable: [
      { rawScore: 0, standardScore: 45, percentile: 0.1 },
      { rawScore: 1, standardScore: 55, percentile: 0.4 },
      { rawScore: 2, standardScore: 65, percentile: 1 },
      { rawScore: 3, standardScore: 75, percentile: 5 },
      { rawScore: 4, standardScore: 85, percentile: 16 },
      { rawScore: 5, standardScore: 95, percentile: 37 },
      { rawScore: 6, standardScore: 100, percentile: 50 },
      { rawScore: 7, standardScore: 105, percentile: 63 },
      { rawScore: 8, standardScore: 115, percentile: 84 },
      { rawScore: 9, standardScore: 130, percentile: 98 },
    ],
  },
  {
    ageRange: AGE_RANGES['24_30'],
    conversionTable: [
      { rawScore: 0, standardScore: 50, percentile: 0.1 },
      { rawScore: 1, standardScore: 60, percentile: 0.8 },
      { rawScore: 2, standardScore: 70, percentile: 2 },
      { rawScore: 3, standardScore: 80, percentile: 9 },
      { rawScore: 4, standardScore: 90, percentile: 25 },
      { rawScore: 5, standardScore: 100, percentile: 50 },
      { rawScore: 6, standardScore: 110, percentile: 75 },
      { rawScore: 7, standardScore: 120, percentile: 91 },
      { rawScore: 8, standardScore: 130, percentile: 98 },
      { rawScore: 9, standardScore: 140, percentile: 99.9 },
    ],
  },
  {
    ageRange: AGE_RANGES['36_42'],
    conversionTable: [
      { rawScore: 0, standardScore: 55, percentile: 0.1 },
      { rawScore: 1, standardScore: 65, percentile: 1 },
      { rawScore: 2, standardScore: 75, percentile: 5 },
      { rawScore: 3, standardScore: 85, percentile: 16 },
      { rawScore: 4, standardScore: 95, percentile: 37 },
      { rawScore: 5, standardScore: 100, percentile: 50 },
      { rawScore: 6, standardScore: 105, percentile: 63 },
      { rawScore: 7, standardScore: 115, percentile: 84 },
      { rawScore: 8, standardScore: 125, percentile: 95 },
      { rawScore: 9, standardScore: 135, percentile: 99 },
    ],
  },
];

// Articulation Assessment Norms
export const ARTICULATION_NORMS: NormTable[] = [
  {
    ageRange: AGE_RANGES['36_42'],
    conversionTable: [
      { rawScore: 0, standardScore: 50, percentile: 0.1 },
      { rawScore: 2, standardScore: 60, percentile: 0.8 },
      { rawScore: 4, standardScore: 70, percentile: 2 },
      { rawScore: 6, standardScore: 80, percentile: 9 },
      { rawScore: 8, standardScore: 90, percentile: 25 },
      { rawScore: 10, standardScore: 100, percentile: 50 },
      { rawScore: 12, standardScore: 110, percentile: 75 },
      { rawScore: 14, standardScore: 120, percentile: 91 },
      { rawScore: 16, standardScore: 130, percentile: 98 },
    ],
  },
  {
    ageRange: AGE_RANGES['42_48'],
    conversionTable: [
      { rawScore: 2, standardScore: 55, percentile: 0.1 },
      { rawScore: 4, standardScore: 65, percentile: 1 },
      { rawScore: 6, standardScore: 75, percentile: 5 },
      { rawScore: 8, standardScore: 85, percentile: 16 },
      { rawScore: 10, standardScore: 95, percentile: 37 },
      { rawScore: 12, standardScore: 100, percentile: 50 },
      { rawScore: 14, standardScore: 105, percentile: 63 },
      { rawScore: 16, standardScore: 115, percentile: 84 },
      { rawScore: 18, standardScore: 130, percentile: 98 },
    ],
  },
];

// Score interpretation categories
export interface ScoreInterpretation {
  range: string;
  label: string;
  description: string;
  severity: 'exceptional' | 'above_average' | 'average' | 'below_average' | 'disorder';
}

export const SCORE_INTERPRETATIONS: ScoreInterpretation[] = [
  { range: '>130', label: 'Exceptional', description: 'Performance significantly above peers', severity: 'exceptional' },
  { range: '116-130', label: 'Above Average', description: 'Performance above average', severity: 'above_average' },
  { range: '85-115', label: 'Average', description: 'Performance within average limits', severity: 'average' },
  { range: '70-84', label: 'Below Average', description: 'Performance below average', severity: 'below_average' },
  { range: '<70', label: 'Possibly Disordered', description: 'Performance suggests possible disorder - further evaluation recommended', severity: 'disorder' },
];

export function getAgeRangeForAge(ageMonths: number): AgeRange | null {
  for (const key in AGE_RANGES) {
    const range = AGE_RANGES[key];
    if (ageMonths >= range.minMonths && ageMonths <= range.maxMonths) {
      return range;
    }
  }
  return null;
}

export function findNormValue(
  normTables: NormTable[],
  ageMonths: number,
  rawScore: number
): { standardScore: number; percentile: number } | null {
  const ageRange = getAgeRangeForAge(ageMonths);
  if (!ageRange) return null;

  const normTable = normTables.find(
    nt => nt.ageRange.minMonths === ageRange.minMonths && nt.ageRange.maxMonths === ageRange.maxMonths
  );
  if (!normTable) return null;

  const entry = normTable.conversionTable.find(e => e.rawScore === rawScore);
  if (entry) {
    return { standardScore: entry.standardScore, percentile: entry.percentile };
  }

  // Linear interpolation if exact raw score not found
  const sorted = normTable.conversionTable.sort((a, b) => a.rawScore - b.rawScore);
  for (let i = 0; i < sorted.length - 1; i++) {
    if (sorted[i].rawScore <= rawScore && sorted[i + 1].rawScore > rawScore) {
      const ratio = (rawScore - sorted[i].rawScore) / (sorted[i + 1].rawScore - sorted[i].rawScore);
      const standardScore = Math.round(
        sorted[i].standardScore + ratio * (sorted[i + 1].standardScore - sorted[i].standardScore)
      );
      const percentile = Math.round(
        sorted[i].percentile + ratio * (sorted[i + 1].percentile - sorted[i].percentile)
      );
      return { standardScore, percentile };
    }
  }

  return null;
}

export function getScoreInterpretation(standardScore: number): ScoreInterpretation {
  if (standardScore > 130) return SCORE_INTERPRETATIONS[0];
  if (standardScore >= 116) return SCORE_INTERPRETATIONS[1];
  if (standardScore >= 85) return SCORE_INTERPRETATIONS[2];
  if (standardScore >= 70) return SCORE_INTERPRETATIONS[3];
  return SCORE_INTERPRETATIONS[4];
}

export function getConfidenceInterval(standardScore: number, confidenceLevel: 95): { lower: number; upper: number } {
  // Standard Error of Measurement for most assessments is approximately 3-5 points
  // Using 4 points (approximately 0.26 SD) with 95% confidence interval (z=1.96)
  const sem = 4;
  const z = 1.96;
  const margin = z * sem;
  return {
    lower: Math.round(standardScore - margin),
    upper: Math.round(standardScore + margin),
  };
}
