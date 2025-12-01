// INTERACTIVE PICTURE-BASED ASSESSMENT TASKS
// Mimics OWLS-II structure with visual stimuli, basal/ceiling, and linguistic structure analysis

import type { AssessmentType } from '@/types';

export type LinguisticStructure = 'lexical_semantic' | 'syntactic' | 'supralinguistic' | 'pragmatic';

export interface PictureOption {
  id: string;
  imageUrl: string;
  label: string;
  isCorrect: boolean;
}

export interface InteractiveTask {
  id: string;
  taskNumber: number;
  assessmentType: AssessmentType;
  type: 'listening_comprehension' | 'oral_expression' | 'reading_comprehension' | 'written_expression';
  stimulus: string; // What examiner says/shows
  linguisticStructure: LinguisticStructure;
  difficulty: number; // 1-10 scale for adaptive testing
  pictures: PictureOption[]; // 4 pictures for LC, visual prompt for OE
  responseType: 'point' | 'verbal' | 'written'; // How child responds
  scoringRules: string; // Manual scoring guidance
  acceptableResponses?: string[]; // For OE - multiple correct responses
  ageRange?: string; // Recommended age
}

// LISTENING COMPREHENSION - Picture-based tasks
export const LISTENING_COMPREHENSION_TASKS: InteractiveTask[] = [
  // Easy items (age 3-4)
  {
    id: 'lc_001',
    taskNumber: 1,
    assessmentType: 'language_receptive',
    type: 'listening_comprehension',
    stimulus: 'Show me the dog',
    linguisticStructure: 'lexical_semantic',
    difficulty: 1,
    pictures: [
      { id: 'dog', imageUrl: 'https://via.placeholder.com/120?text=Dog', label: 'Dog', isCorrect: true },
      { id: 'cat', imageUrl: 'https://via.placeholder.com/120?text=Cat', label: 'Cat', isCorrect: false },
      { id: 'bird', imageUrl: 'https://via.placeholder.com/120?text=Bird', label: 'Bird', isCorrect: false },
      { id: 'fish', imageUrl: 'https://via.placeholder.com/120?text=Fish', label: 'Fish', isCorrect: false },
    ],
    responseType: 'point',
    scoringRules: 'Child must point to correct picture within 5 seconds. Accept any clear indication.',
    ageRange: '3-4 years',
  },
  {
    id: 'lc_002',
    taskNumber: 2,
    assessmentType: 'language_receptive',
    type: 'listening_comprehension',
    stimulus: 'Which one is drinking?',
    linguisticStructure: 'lexical_semantic',
    difficulty: 2,
    pictures: [
      { id: 'drink1', imageUrl: 'https://via.placeholder.com/120?text=Child+Drinking', label: 'Child drinking', isCorrect: true },
      { id: 'eat', imageUrl: 'https://via.placeholder.com/120?text=Eating', label: 'Eating', isCorrect: false },
      { id: 'sleep', imageUrl: 'https://via.placeholder.com/120?text=Sleeping', label: 'Sleeping', isCorrect: false },
      { id: 'run', imageUrl: 'https://via.placeholder.com/120?text=Running', label: 'Running', isCorrect: false },
    ],
    responseType: 'point',
    scoringRules: 'Receptive action verb comprehension. Credit correct response.',
    ageRange: '4-5 years',
  },
  
  // Moderate items (age 5-6) - Grammatical morphemes
  {
    id: 'lc_003',
    taskNumber: 3,
    assessmentType: 'language_receptive',
    type: 'listening_comprehension',
    stimulus: 'The girls are running. Show me the girls.',
    linguisticStructure: 'syntactic',
    difficulty: 5,
    pictures: [
      { id: 'girls_run', imageUrl: 'https://via.placeholder.com/120?text=2+Girls+Running', label: 'Two girls running', isCorrect: true },
      { id: 'girl_run', imageUrl: 'https://via.placeholder.com/120?text=1+Girl+Running', label: 'One girl running', isCorrect: false },
      { id: 'girls_walk', imageUrl: 'https://via.placeholder.com/120?text=Girls+Walking', label: 'Girls walking', isCorrect: false },
      { id: 'boys_run', imageUrl: 'https://via.placeholder.com/120?text=Boys+Running', label: 'Boys running', isCorrect: false },
    ],
    responseType: 'point',
    scoringRules: 'Test plural comprehension and present progressive verb form.',
    ageRange: '5-6 years',
  },

  // Difficult items (age 7-8) - Figurative language
  {
    id: 'lc_004',
    taskNumber: 4,
    assessmentType: 'language_receptive',
    type: 'listening_comprehension',
    stimulus: 'She was a bright student. Which picture shows a bright student?',
    linguisticStructure: 'supralinguistic',
    difficulty: 8,
    pictures: [
      { id: 'bright_smart', imageUrl: 'https://via.placeholder.com/120?text=Smart+Student', label: 'Smart student', isCorrect: true },
      { id: 'bright_light', imageUrl: 'https://via.placeholder.com/120?text=Bright+Light', label: 'Bright light', isCorrect: false },
      { id: 'bright_smile', imageUrl: 'https://via.placeholder.com/120?text=Bright+Smile', label: 'Bright smile', isCorrect: false },
      { id: 'confused', imageUrl: 'https://via.placeholder.com/120?text=Confused', label: 'Confused student', isCorrect: false },
    ],
    responseType: 'point',
    scoringRules: 'Assess understanding of figurative language (metaphor). "Bright" used to mean intelligent.',
    ageRange: '7-9 years',
  },
];

// ORAL EXPRESSION - Child generates language
export const ORAL_EXPRESSION_TASKS: InteractiveTask[] = [
  {
    id: 'oe_001',
    taskNumber: 1,
    assessmentType: 'language_expressive',
    type: 'oral_expression',
    stimulus: 'Show picture: Ball rolling. Examiner: "The ball is ____"',
    linguisticStructure: 'syntactic',
    difficulty: 2,
    pictures: [
      { id: 'rolling_pic', imageUrl: 'https://via.placeholder.com/200?text=Ball+Rolling', label: 'Visual prompt', isCorrect: true },
    ],
    responseType: 'verbal',
    scoringRules: 'Accept: "rolling", "rolling down", "going". Do not accept: "ball", "move".',
    acceptableResponses: ['rolling', 'rolling down', 'rolling away', 'going', 'rolling fast'],
    ageRange: '3-4 years',
  },
  {
    id: 'oe_002',
    taskNumber: 2,
    assessmentType: 'language_expressive',
    type: 'oral_expression',
    stimulus: 'Show pictures of boy and girl. Examiner: "He is a ___ and she is a ___"',
    linguisticStructure: 'pragmatic',
    difficulty: 3,
    pictures: [
      { id: 'boy_pic', imageUrl: 'https://via.placeholder.com/100?text=Boy', label: 'Boy' },
      { id: 'girl_pic', imageUrl: 'https://via.placeholder.com/100?text=Girl', label: 'Girl' },
    ],
    responseType: 'verbal',
    scoringRules: 'Score: Boy/Girl answers = 2 points each. Pronoun reference and gender understanding.',
    acceptableResponses: ['boy...girl', 'a boy...a girl'],
    ageRange: '4-5 years',
  },
  {
    id: 'oe_003',
    taskNumber: 3,
    assessmentType: 'language_expressive',
    type: 'oral_expression',
    stimulus: 'Show picture: Cat chasing mouse. Examiner: "Tell me what\'s happening in this picture."',
    linguisticStructure: 'supralinguistic',
    difficulty: 7,
    pictures: [
      { id: 'action_pic', imageUrl: 'https://via.placeholder.com/200?text=Cat+Chasing+Mouse', label: 'Action scene', isCorrect: true },
    ],
    responseType: 'verbal',
    scoringRules: 'Narrative ability. Score sentence complexity, use of multiple clauses, and descriptive detail. 0-3 points.',
    ageRange: '6-8 years',
  },
];

// Scoring algorithm for adaptive testing (Basal/Ceiling)
export interface BasalCeiling {
  basalStart: number;
  ceilingEnd: number;
  basalAchieved: boolean;
  ceilingAchieved: boolean;
  scoredItems: number;
}

export interface ItemResponse {
  taskId: string;
  isCorrect: boolean;
  response: string;
  linguisticStructure: LinguisticStructure;
  timestamp: number;
}

export function calculateBasalCeiling(responses: ItemResponse[], tasks: InteractiveTask[]): BasalCeiling {
  // Basal: 5 consecutive correct responses
  // Ceiling: 5 consecutive incorrect responses
  
  let basalStart = -1;
  let ceilingEnd = -1;
  let consecutiveCorrect = 0;
  let consecutiveIncorrect = 0;

  for (let i = 0; i < responses.length; i++) {
    if (responses[i].isCorrect) {
      consecutiveCorrect++;
      consecutiveIncorrect = 0;
      if (consecutiveCorrect === 5 && basalStart === -1) {
        basalStart = i - 4; // First of 5 correct
      }
    } else {
      consecutiveIncorrect++;
      consecutiveCorrect = 0;
      if (consecutiveIncorrect === 5 && ceilingEnd === -1) {
        ceilingEnd = i; // Last of 5 incorrect
      }
    }
  }

  return {
    basalStart,
    ceilingEnd,
    basalAchieved: basalStart !== -1,
    ceilingAchieved: ceilingEnd !== -1,
    scoredItems: responses.length,
  };
}

// Calculate raw score between basal and ceiling
export function calculateRawScore(responses: ItemResponse[], basalCeiling: BasalCeiling): number {
  if (!basalCeiling.basalAchieved || basalCeiling.ceilingEnd === -1) {
    return responses.filter(r => r.isCorrect).length;
  }

  // Score items from basal to ceiling
  let score = 0;
  for (let i = basalCeiling.basalStart; i <= basalCeiling.ceilingEnd; i++) {
    if (i >= 0 && i < responses.length && responses[i].isCorrect) {
      score++;
    }
  }
  return score;
}

// Item analysis by linguistic structure
export function analyzeByLinguisticStructure(responses: ItemResponse[]): {
  structure: LinguisticStructure;
  correct: number;
  total: number;
  percentage: number;
}[] {
  const structures: { [key: string]: { correct: number; total: number } } = {
    lexical_semantic: { correct: 0, total: 0 },
    syntactic: { correct: 0, total: 0 },
    supralinguistic: { correct: 0, total: 0 },
    pragmatic: { correct: 0, total: 0 },
  };

  responses.forEach(response => {
    structures[response.linguisticStructure].total++;
    if (response.isCorrect) {
      structures[response.linguisticStructure].correct++;
    }
  });

  return Object.entries(structures).map(([structure, data]) => ({
    structure: structure as LinguisticStructure,
    correct: data.correct,
    total: data.total,
    percentage: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
  }));
}

// Generate clinical recommendations from item analysis
export function generateItemAnalysisRecommendations(analysis: ReturnType<typeof analyzeByLinguisticStructure>): string {
  let recommendations = '';

  analysis.forEach(item => {
    if (item.percentage < 50 && item.total > 0) {
      switch (item.structure) {
        case 'lexical_semantic':
          recommendations += 'Vocabulary deficit noted - recommend semantic therapy. ';
          break;
        case 'syntactic':
          recommendations += 'Grammatical/syntactic weakness - focus on morphosyntax. ';
          break;
        case 'supralinguistic':
          recommendations += 'Higher-order language skills (figurative language, inference) below age level. ';
          break;
        case 'pragmatic':
          recommendations += 'Pragmatic language skills require targeted intervention. ';
          break;
      }
    }
  });

  return recommendations || 'Performance within expected range across all linguistic structures.';
}
