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
  stimulus: string;
  linguisticStructure: LinguisticStructure;
  difficulty: number;
  pictures: PictureOption[];
  responseType: 'point' | 'verbal' | 'written';
  scoringRules: string;
  acceptableResponses?: string[];
  ageRange?: string;
}

// LISTENING COMPREHENSION - Picture-based tasks with REAL clinical pictures
export const LISTENING_COMPREHENSION_TASKS: InteractiveTask[] = [
  {
    id: 'lc_001',
    taskNumber: 1,
    assessmentType: 'language_receptive',
    type: 'listening_comprehension',
    stimulus: 'Show me the dog',
    linguisticStructure: 'lexical_semantic',
    difficulty: 1,
    pictures: [
      { id: 'dog', imageUrl: 'attached_assets/generated_images/brown_dog_sitting,_clinical_picture.png', label: 'Dog', isCorrect: true },
      { id: 'cat', imageUrl: 'attached_assets/generated_images/gray_cat_sitting,_assessment_picture.png', label: 'Cat', isCorrect: false },
      { id: 'bird', imageUrl: 'attached_assets/generated_images/blue_bird_flying,_clinical_picture.png', label: 'Bird', isCorrect: false },
      { id: 'fish', imageUrl: 'attached_assets/generated_images/colorful_fish_swimming,_assessment_picture.png', label: 'Fish', isCorrect: false },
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
      { id: 'drink1', imageUrl: 'attached_assets/generated_images/boy_drinking_water,_assessment_picture.png', label: 'Child drinking', isCorrect: true },
      { id: 'eat', imageUrl: 'attached_assets/generated_images/child_eating_food,_assessment_picture.png', label: 'Eating', isCorrect: false },
      { id: 'sleep', imageUrl: 'attached_assets/generated_images/child_sleeping_in_bed,_assessment_picture.png', label: 'Sleeping', isCorrect: false },
      { id: 'run', imageUrl: 'attached_assets/generated_images/child_running_fast,_assessment_picture.png', label: 'Running', isCorrect: false },
    ],
    responseType: 'point',
    scoringRules: 'Receptive action verb comprehension. Credit correct response.',
    ageRange: '4-5 years',
  },
  
  {
    id: 'lc_003',
    taskNumber: 3,
    assessmentType: 'language_receptive',
    type: 'listening_comprehension',
    stimulus: 'The girls are running. Show me the girls.',
    linguisticStructure: 'syntactic',
    difficulty: 5,
    pictures: [
      { id: 'girls_run', imageUrl: 'attached_assets/generated_images/two_girls_running_together,_assessment.png', label: 'Two girls running', isCorrect: true },
      { id: 'girl_run', imageUrl: 'attached_assets/generated_images/one_girl_running,_assessment_picture.png', label: 'One girl running', isCorrect: false },
      { id: 'girls_walk', imageUrl: 'attached_assets/generated_images/girls_walking_together,_assessment.png', label: 'Girls walking', isCorrect: false },
      { id: 'boys_run', imageUrl: 'attached_assets/generated_images/two_boys_running_together,_assessment.png', label: 'Boys running', isCorrect: false },
    ],
    responseType: 'point',
    scoringRules: 'Test plural comprehension and present progressive verb form.',
    ageRange: '5-6 years',
  },

  {
    id: 'lc_004',
    taskNumber: 4,
    assessmentType: 'language_receptive',
    type: 'listening_comprehension',
    stimulus: 'She was a bright student. Which picture shows a bright student?',
    linguisticStructure: 'supralinguistic',
    difficulty: 8,
    pictures: [
      { id: 'bright_smart', imageUrl: 'attached_assets/generated_images/smart_student_studying,_assessment.png', label: 'Smart student', isCorrect: true },
      { id: 'bright_light', imageUrl: 'attached_assets/generated_images/bright_glowing_light_bulb,_assessment.png', label: 'Bright light', isCorrect: false },
      { id: 'bright_smile', imageUrl: 'attached_assets/generated_images/person_with_bright_smile,_assessment.png', label: 'Bright smile', isCorrect: false },
      { id: 'confused', imageUrl: 'attached_assets/generated_images/confused_person_with_question_mark.png', label: 'Confused student', isCorrect: false },
    ],
    responseType: 'point',
    scoringRules: 'Assess understanding of figurative language (metaphor). "Bright" used to mean intelligent.',
    ageRange: '7-9 years',
  },
];

// ORAL EXPRESSION - Child generates language with clinical pictures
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
      { id: 'rolling_pic', imageUrl: 'attached_assets/generated_images/ball_rolling_motion,_assessment_picture.png', label: 'Visual prompt', isCorrect: true },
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
      { id: 'boy_pic', imageUrl: 'attached_assets/generated_images/young_boy_smiling,_assessment_picture.png', label: 'Boy', isCorrect: true },
      { id: 'girl_pic', imageUrl: 'attached_assets/generated_images/young_girl_smiling,_assessment_picture.png', label: 'Girl', isCorrect: true },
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
      { id: 'action_pic', imageUrl: 'attached_assets/generated_images/cat_chasing_mouse_action_scene.png', label: 'Action scene', isCorrect: true },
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
  let basalStart = -1;
  let ceilingEnd = -1;
  let consecutiveCorrect = 0;
  let consecutiveIncorrect = 0;

  for (let i = 0; i < responses.length; i++) {
    if (responses[i].isCorrect) {
      consecutiveCorrect++;
      consecutiveIncorrect = 0;
      if (consecutiveCorrect === 5 && basalStart === -1) {
        basalStart = i - 4;
      }
    } else {
      consecutiveIncorrect++;
      consecutiveCorrect = 0;
      if (consecutiveIncorrect === 5 && ceilingEnd === -1) {
        ceilingEnd = i;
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

export function calculateRawScore(responses: ItemResponse[], basalCeiling: BasalCeiling): number {
  if (!basalCeiling.basalAchieved || basalCeiling.ceilingEnd === -1) {
    return responses.filter(r => r.isCorrect).length;
  }

  let score = 0;
  for (let i = basalCeiling.basalStart; i <= basalCeiling.ceilingEnd; i++) {
    if (i >= 0 && i < responses.length && responses[i].isCorrect) {
      score++;
    }
  }
  return score;
}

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
