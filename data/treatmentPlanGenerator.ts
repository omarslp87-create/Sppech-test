// AUTOMATED TREATMENT PLAN GENERATOR - Clinical Therapy Pathways
// Creates personalized rehabilitation plans based on assessment scores

export interface TherapyActivity {
  id: string;
  titleAr: string;
  descriptionAr: string;
  durationMinutes: number;
  frequency: string;
  difficulty: number;
  targetArea: string;
}

export interface TherapyPhase {
  phaseNumber: number;
  titleAr: string;
  durationWeeks: number;
  focusAr: string;
  activities: TherapyActivity[];
}

export interface TreatmentPlan {
  planId: string;
  childName: string;
  assessmentType: string;
  standardScore: number;
  clinicalCategory: string;
  generatedDate: string;
  phases: TherapyPhase[];
  longTermGoalsAr: string[];
  precautionsAr: string[];
  parentGuidanceAr: string;
}

// TREATMENT PATHWAY LIBRARY - Based on Clinical Outcomes
const TREATMENT_PATHWAYS = {
  language_receptive: {
    superior: {
      phases: [
        {
          phaseNumber: 1,
          titleAr: 'تعزيز المهارات المتقدمة',
          durationWeeks: 4,
          focusAr: 'تطوير الفهم النحوي المعقد والمفاهيم المجردة',
          activities: [
            {
              id: 'lr_adv_1',
              titleAr: 'فهم الجمل المعقدة',
              descriptionAr: 'تدريب على فهم الجمل ذات البنية النحوية المعقدة',
              durationMinutes: 20,
              frequency: '3 مرات أسبوعيا',
              difficulty: 5,
              targetArea: 'syntactic'
            },
            {
              id: 'lr_adv_2',
              titleAr: 'المفاهيم المجردة',
              descriptionAr: 'تطوير فهم المفاهيم المجردة والخيالية',
              durationMinutes: 25,
              frequency: '3 مرات أسبوعيا',
              difficulty: 5,
              targetArea: 'supralinguistic'
            }
          ]
        }
      ],
      longTermGoals: ['متابعة التطور الطبيعي', 'تعزيز القراءة والكتابة', 'تطوير المهارات اللغوية العليا'],
      precautions: ['عدم الملل والرتابة', 'تقديم تحديات مناسبة'],
      parentGuidance: 'استمتع بأنشطة القراءة مع الطفل واشجع الحوار المعقد'
    },
    high_average: {
      phases: [
        {
          phaseNumber: 1,
          titleAr: 'تدعيم المهارات الحالية',
          durationWeeks: 4,
          focusAr: 'تقوية مهارات الفهم الحالية وتطويرها بشكل تدريجي',
          activities: [
            {
              id: 'lr_ha_1',
              titleAr: 'توسيع المفردات',
              descriptionAr: 'إضافة كلمات جديدة من نطاقات دلالية مختلفة',
              durationMinutes: 20,
              frequency: '3 مرات أسبوعيا',
              difficulty: 3,
              targetArea: 'lexical_semantic'
            },
            {
              id: 'lr_ha_2',
              titleAr: 'فهم التراكيب النحوية',
              descriptionAr: 'تطوير فهم التراكيب النحوية المختلفة',
              durationMinutes: 20,
              frequency: '2 مرات أسبوعيا',
              difficulty: 3,
              targetArea: 'syntactic'
            }
          ]
        }
      ],
      longTermGoals: ['الوصول إلى الأداء المتفوق', 'تطوير مهارات القراءة المبكرة', 'تعزيز التعبير الشفوي'],
      precautions: ['تجنب الملل', 'تقديم تحديات متدرجة'],
      parentGuidance: 'اقضِ وقتا نوعيا في القراءة والحوار مع الطفل'
    },
    average: {
      phases: [
        {
          phaseNumber: 1,
          titleAr: 'المرحلة الأساسية',
          durationWeeks: 6,
          focusAr: 'بناء أساس قوي للمهارات اللغوية الأساسية',
          activities: [
            {
              id: 'lr_avg_1',
              titleAr: 'تطوير المفردات الأساسية',
              descriptionAr: 'بناء مخزون المفردات الأساسية',
              durationMinutes: 20,
              frequency: '3 مرات أسبوعيا',
              difficulty: 2,
              targetArea: 'lexical_semantic'
            },
            {
              id: 'lr_avg_2',
              titleAr: 'فهم التعليمات البسيطة',
              descriptionAr: 'القدرة على فهم التعليمات اللفظية البسيطة والمركبة',
              durationMinutes: 20,
              frequency: '3 مرات أسبوعيا',
              difficulty: 2,
              targetArea: 'pragmatic'
            }
          ]
        },
        {
          phaseNumber: 2,
          titleAr: 'المرحلة المتوسطة',
          durationWeeks: 6,
          focusAr: 'تطوير المهارات اللغوية المتوسطة',
          activities: [
            {
              id: 'lr_avg_3',
              titleAr: 'فهم الجمل المركبة',
              descriptionAr: 'تطوير فهم الجمل ذات التركيب الأكثر تعقيدا',
              durationMinutes: 25,
              frequency: '3 مرات أسبوعيا',
              difficulty: 3,
              targetArea: 'syntactic'
            }
          ]
        }
      ],
      longTermGoals: ['الوصول إلى أداء متوسط عالي', 'تطوير مهارات الفهم المركب', 'تحضير للمهارات المتقدمة'],
      precautions: ['التقدم التدريجي', 'تجنب الإسراع'],
      parentGuidance: 'كرر الأنشطة بشكل منتظم واصبر على التقدم التدريجي'
    },
    below_average: {
      phases: [
        {
          phaseNumber: 1,
          titleAr: 'التقييم والتشخيص المتعمق',
          durationWeeks: 2,
          focusAr: 'تحديد نقاط الضعف المحددة',
          activities: [
            {
              id: 'lr_ba_1',
              titleAr: 'تقييم تفصيلي',
              descriptionAr: 'تقييم شامل للمهارات اللغوية الاستقبالية',
              durationMinutes: 30,
              frequency: 'جلسة واحدة',
              difficulty: 2,
              targetArea: 'lexical_semantic'
            }
          ]
        },
        {
          phaseNumber: 2,
          titleAr: 'المرحلة الأساسية المكثفة',
          durationWeeks: 8,
          focusAr: 'بناء أساسيات الفهم اللغوي',
          activities: [
            {
              id: 'lr_ba_2',
              titleAr: 'تطوير المفردات الأساسية جدا',
              descriptionAr: 'تدريس الكلمات الأساسية الشائعة بطريقة مكثفة',
              durationMinutes: 25,
              frequency: '4 مرات أسبوعيا',
              difficulty: 1,
              targetArea: 'lexical_semantic'
            },
            {
              id: 'lr_ba_3',
              titleAr: 'فهم الأوامر والتعليمات',
              descriptionAr: 'تطوير القدرة على فهم التعليمات البسيطة',
              durationMinutes: 20,
              frequency: '4 مرات أسبوعيا',
              difficulty: 1,
              targetArea: 'pragmatic'
            }
          ]
        },
        {
          phaseNumber: 3,
          titleAr: 'مرحلة التعزيز',
          durationWeeks: 6,
          focusAr: 'تثبيت المهارات المكتسبة',
          activities: [
            {
              id: 'lr_ba_4',
              titleAr: 'تعزيز المفردات',
              descriptionAr: 'ممارسة وتثبيت الكلمات المتعلمة',
              durationMinutes: 20,
              frequency: '3 مرات أسبوعيا',
              difficulty: 2,
              targetArea: 'lexical_semantic'
            }
          ]
        }
      ],
      longTermGoals: ['الوصول إلى الأداء المتوسط', 'بناء أساس لغوي قوي', 'تمكين الطفل من التواصل الفعال'],
      precautions: ['تجنب الإحباط', 'تعزيز إيجابي منتظم', 'مراقبة التقدم عن كثب'],
      parentGuidance: 'قدم الدعم الإضافي في المنزل وكن صبورا وإيجابيا'
    },
    disordered: {
      phases: [
        {
          phaseNumber: 1,
          titleAr: 'التقييم السريري والتشخيص',
          durationWeeks: 2,
          focusAr: 'تقييم شامل بواسطة أخصائي',
          activities: [
            {
              id: 'lr_dis_1',
              titleAr: 'تقييم متخصص كامل',
              descriptionAr: 'تقييم سريري شامل للاضطراب اللغوي',
              durationMinutes: 60,
              frequency: 'جلسة واحدة',
              difficulty: 2,
              targetArea: 'lexical_semantic'
            }
          ]
        },
        {
          phaseNumber: 2,
          titleAr: 'العلاج المكثف',
          durationWeeks: 12,
          focusAr: 'علاج متخصص مكثف تحت إشراف أخصائي',
          activities: [
            {
              id: 'lr_dis_2',
              titleAr: 'جلسات علاجية فردية',
              descriptionAr: 'جلسات علاجية متخصصة فردية',
              durationMinutes: 45,
              frequency: '3 مرات أسبوعيا',
              difficulty: 2,
              targetArea: 'lexical_semantic'
            },
            {
              id: 'lr_dis_3',
              titleAr: 'برنامج منزلي',
              descriptionAr: 'برنامج علاجي منزلي يومي تحت إشراف الأخصائي',
              durationMinutes: 30,
              frequency: 'يومي',
              difficulty: 2,
              targetArea: 'pragmatic'
            }
          ]
        },
        {
          phaseNumber: 3,
          titleAr: 'المتابعة والتعزيز',
          durationWeeks: 8,
          focusAr: 'ضمان استمرارية التحسن والتطور',
          activities: [
            {
              id: 'lr_dis_4',
              titleAr: 'جلسات علاجية منتظمة',
              descriptionAr: 'جلسات متابعة ومتابعة العلاج',
              durationMinutes: 40,
              frequency: 'مرتين أسبوعيا',
              difficulty: 2,
              targetArea: 'lexical_semantic'
            }
          ]
        }
      ],
      longTermGoals: ['تصحيح الاضطراب اللغوي', 'تحسين الفهم والتعبير', 'تطوير التواصل الوظيفي', 'دمج الطفل بشكل فعال'],
      precautions: ['متابعة طبية عن كثب', 'تعاون وثيق مع الأخصائيين', 'دعم عائلي قوي', 'المثابرة والصبر'],
      parentGuidance: 'التزم بالبرنامج العلاجي وتعاون بشكل وثيق مع فريق العلاج والمتابعة المنتظمة ضرورية'
    }
  }
};

// Generate treatment plan based on assessment results
export function generateTreatmentPlan(
  childName: string,
  assessmentType: string,
  standardScore: number,
  clinicalCategory: string
): TreatmentPlan {
  const clinicalCategoryKey = clinicalCategory.toLowerCase().replace(/\s+/g, '_') as keyof typeof TREATMENT_PATHWAYS['language_receptive'];
  
  const pathway = (TREATMENT_PATHWAYS as any)[assessmentType]?.[clinicalCategoryKey] || 
                  (TREATMENT_PATHWAYS as any)['language_receptive']['average'];

  return {
    planId: `plan_${Date.now()}`,
    childName,
    assessmentType,
    standardScore,
    clinicalCategory,
    generatedDate: new Date().toLocaleDateString('ar-EG'),
    phases: pathway.phases,
    longTermGoalsAr: pathway.longTermGoals,
    precautionsAr: pathway.precautions,
    parentGuidanceAr: pathway.parentGuidance
  };
}

// Get phase-specific activities
export function getPhaseActivities(phase: TherapyPhase): TherapyActivity[] {
  return phase.activities;
}

// Calculate total treatment duration
export function getTotalDuration(plan: TreatmentPlan): number {
  return plan.phases.reduce((sum, phase) => sum + phase.durationWeeks, 0);
}
