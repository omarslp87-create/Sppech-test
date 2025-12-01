import React, { useState, useMemo, useEffect } from 'react';
import { StyleSheet, View, Pressable, Dimensions, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage, generateId } from '@/utils/storage';
import { LISTENING_COMPREHENSION_TASKS, ORAL_EXPRESSION_TASKS, calculateBasalCeiling, calculateRawScore, analyzeByLinguisticStructure, generateItemAnalysisRecommendations, ItemResponse } from '@/data/interactiveAssessmentTasks';
import { scoreAssessment } from '@/data/assessmentScoringEngine';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { AssessmentResult, AssessmentType } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

const { width } = Dimensions.get('window');

type InteractiveAssessmentScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Assessment'>;
  route: RouteProp<RootStackParamList, 'Assessment'>;
};

export default function InteractiveAssessmentScreen({ navigation, route }: InteractiveAssessmentScreenProps) {
  const { assessmentType } = route.params;
  const { theme } = useTheme();
  const { user, activeChild } = useAuth();
  const insets = useSafeAreaInsets();

  // Select tasks based on assessment type
  const tasks = useMemo(() => {
    if (assessmentType === 'language_receptive') {
      return LISTENING_COMPREHENSION_TASKS;
    } else if (assessmentType === 'language_expressive') {
      return ORAL_EXPRESSION_TASKS;
    }
    return [];
  }, [assessmentType]);

  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [responses, setResponses] = useState<ItemResponse[]>([]);
  const [basalCeiling, setBasalCeiling] = useState<any>(null);
  const [selectedPicture, setSelectedPicture] = useState<string | null>(null);
  const [showInstructions, setShowInstructions] = useState(true);

  const currentTask = tasks[currentTaskIndex];
  const isListeningComprehension = assessmentType === 'language_receptive';

  // Auto-advance if ceiling reached
  useEffect(() => {
    if (basalCeiling?.ceilingAchieved) {
      setTimeout(() => completeAssessment(), 1500);
    }
  }, [basalCeiling]);

  const handleSelectPicture = (pictureId: string, isCorrect: boolean) => {
    setSelectedPicture(pictureId);

    setTimeout(() => {
      const newResponse: ItemResponse = {
        taskId: currentTask.id,
        isCorrect,
        response: pictureId,
        linguisticStructure: currentTask.linguisticStructure,
        timestamp: Date.now(),
      };

      const newResponses = [...responses, newResponse];
      setResponses(newResponses);

      // Check basal/ceiling
      const bc = calculateBasalCeiling(newResponses, tasks);
      setBasalCeiling(bc);

      setSelectedPicture(null);

      // Continue to next task or stop if ceiling reached
      if (bc.ceilingAchieved || currentTaskIndex >= tasks.length - 1) {
        if (!bc.ceilingAchieved) {
          completeAssessment();
        }
      } else {
        setCurrentTaskIndex(currentTaskIndex + 1);
      }
    }, 500);
  };

  const completeAssessment = async () => {
    if (responses.length === 0) return;

    // Calculate raw score using basal/ceiling
    const rawScore = calculateRawScore(responses, basalCeiling);
    const childAgeMonths = activeChild?.age ? activeChild.age * 12 : 0;

    // Analyze performance by linguistic structure
    const linguisticAnalysis = analyzeByLinguisticStructure(responses);
    const itemAnalysisRecommendations = generateItemAnalysisRecommendations(linguisticAnalysis);

    // Score using standardized scoring engine
    const scoreResult = scoreAssessment(assessmentType, 
      responses.map(r => ({ questionId: r.taskId, score: r.isCorrect ? 3 : 0 })), 
      childAgeMonths
    );

    // Store result with extended clinical data
    const result: AssessmentResult = {
      id: generateId(),
      childId: activeChild?.id,
      userId: user?.id || '',
      assessmentType,
      score: scoreResult.standardScore,
      categoryScores: {
        raw_score: rawScore,
        total_tasks: responses.length,
        standard_score: scoreResult.standardScore,
        percentile: scoreResult.percentileRank,
      },
      recommendations: scoreResult.recommendations + '\n\n' + itemAnalysisRecommendations,
      completedAt: new Date().toISOString(),
      clinicalData: JSON.stringify({
        ...scoreResult,
        basalCeiling,
        linguisticAnalysis,
        totalTasksAdministered: responses.length,
        interactiveAssessment: true,
      }),
    };

    await storage.addAssessmentResult(result);

    navigation.reset({
      index: 0,
      routes: [{ name: 'AssessmentResult', params: { resultId: result.id } }],
    });
  };

  if (!currentTask) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="body">تقييم غير متوفر</ThemedText>
      </ThemedView>
    );
  }

  if (showInstructions) {
    return (
      <ScreenScrollView contentContainerStyle={[styles.instructionsContainer, { paddingTop: insets.top + Spacing.lg }]}>
        <ThemedView style={{ flex: 1 }}>
          <View style={styles.instructionHeader}>
            <ThemedText type="h2">تعليمات التقييم</ThemedText>
          </View>

          <View style={[styles.instructionCard, { backgroundColor: theme.backgroundDefault }]}>
            <Feather name="info" size={24} color={AppColors.primary} />
            <ThemedText type="body" style={styles.instructionText}>
              {isListeningComprehension
                ? 'سيستمع الطفل إلى سؤال ويختار الصورة الصحيحة من بين 4 خيارات.'
                : 'سيشاهد الطفل صورة ويُطلب منه أن يجيب شفهياً على السؤال.'}
            </ThemedText>
          </View>

          <View style={[styles.instructionCard, { backgroundColor: theme.backgroundDefault }]}>
            <Feather name="alert-circle" size={24} color={AppColors.secondary} />
            <ThemedText type="body" style={styles.instructionText}>
              التقييم متكيف: قد يتم إيقافه عندما يصل الطفل إلى 5 إجابات خاطئة متتالية (ceiling).
            </ThemedText>
          </View>

          <View style={[styles.instructionCard, { backgroundColor: theme.backgroundDefault }]}>
            <Feather name="clock" size={24} color={AppColors.accent} />
            <ThemedText type="body" style={styles.instructionText}>
              المدة المتوقعة: 10-15 دقيقة
            </ThemedText>
          </View>

          <Pressable
            style={[styles.startButton, { backgroundColor: AppColors.primary }]}
            onPress={() => setShowInstructions(false)}
          >
            <ThemedText type="button" style={{ color: '#FFFFFF' }}>
              ابدأ التقييم
            </ThemedText>
          </Pressable>
        </ThemedView>
      </ScreenScrollView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable onPress={() => navigation.goBack()}>
          <Feather name="arrow-right" size={24} color={theme.text} />
        </Pressable>
        <ThemedText type="body" style={{ color: theme.textSecondary }}>
          المهمة {currentTaskIndex + 1} من {tasks.length}
        </ThemedText>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
          <View style={[styles.progressFill, { width: `${((currentTaskIndex + 1) / tasks.length) * 100}%` }]} />
        </View>
      </View>

      <ScreenScrollView contentContainerStyle={styles.taskContent}>
        {/* Stimulus Text */}
        <Animated.View
          key={currentTask.id}
          entering={FadeInRight.duration(300)}
          exiting={FadeOutLeft.duration(200)}
        >
          <View style={[styles.stimulusBox, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText type="body" style={styles.stimulusText}>
              {currentTask.stimulus}
            </ThemedText>
          </View>

          {/* Picture Grid for Listening Comprehension */}
          {isListeningComprehension && (
            <View style={styles.pictureGrid}>
              {currentTask.pictures.map((picture, index) => (
                <Pressable
                  key={picture.id}
                  style={[
                    styles.pictureCard,
                    {
                      backgroundColor: selectedPicture === picture.id ? AppColors.primary : theme.backgroundDefault,
                    },
                  ]}
                  onPress={() => handleSelectPicture(picture.id, picture.isCorrect)}
                >
                  <Image
                    source={{ uri: picture.imageUrl }}
                    style={styles.picture}
                  />
                  <ThemedText
                    type="small"
                    style={[
                      styles.pictureLabel,
                      { color: selectedPicture === picture.id ? '#FFFFFF' : theme.text },
                    ]}
                  >
                    {picture.label}
                  </ThemedText>
                </Pressable>
              ))}
            </View>
          )}

          {/* Visual Prompt for Oral Expression */}
          {!isListeningComprehension && currentTask.pictures.length > 0 && (
            <View style={styles.visualPromptContainer}>
              <Image
                source={{ uri: currentTask.pictures[0].imageUrl }}
                style={styles.visualPrompt}
              />
              <View style={[styles.responseBox, { backgroundColor: theme.backgroundSecondary }]}>
                <Feather name="mic" size={24} color={AppColors.primary} />
                <ThemedText type="body" style={{ color: theme.textSecondary, marginLeft: Spacing.md }}>
                  انقر الزر وأجب شفهياً
                </ThemedText>
              </View>

              <View style={styles.responseButtonContainer}>
                <Pressable
                  style={[styles.responseButton, { backgroundColor: AppColors.primary }]}
                  onPress={() => handleSelectPicture('verbal_response', true)}
                >
                  <Feather name="check" size={24} color="#FFFFFF" />
                  <ThemedText type="button" style={{ color: '#FFFFFF' }}>
                    الإجابة صحيحة
                  </ThemedText>
                </Pressable>

                <Pressable
                  style={[styles.responseButton, { backgroundColor: AppColors.secondary }]}
                  onPress={() => handleSelectPicture('verbal_response', false)}
                >
                  <Feather name="x" size={24} color="#FFFFFF" />
                  <ThemedText type="button" style={{ color: '#FFFFFF' }}>
                    الإجابة خاطئة
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          )}

          {/* Scoring Rules */}
          <View style={[styles.scoringBox, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText type="small" style={{ color: theme.textSecondary, fontWeight: '500' }}>
              دليل التصحيح:
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.sm }}>
              {currentTask.scoringRules}
            </ThemedText>
          </View>

          {/* Linguistic Structure Badge */}
          <View style={styles.structureBadge}>
            <ThemedText type="small" style={{ color: AppColors.primary, fontWeight: '600' }}>
              البناء اللغوي: {getLinguisticLabel(currentTask.linguisticStructure)}
            </ThemedText>
          </View>
        </Animated.View>
      </ScreenScrollView>
    </ThemedView>
  );
}

function getLinguisticLabel(structure: string): string {
  switch (structure) {
    case 'lexical_semantic':
      return 'دلالة / معجم';
    case 'syntactic':
      return 'نحو / بناء جملة';
    case 'supralinguistic':
      return 'لغة عليا / مجاز';
    case 'pragmatic':
      return 'لغة وظيفية';
    default:
      return structure;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: AppColors.primary,
    borderRadius: 3,
  },
  taskContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    gap: Spacing.lg,
  },
  stimulusBox: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  stimulusText: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '600',
  },
  pictureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  pictureCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    aspectRatio: 1,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
  },
  picture: {
    width: '100%',
    height: '70%',
    resizeMode: 'contain',
  },
  pictureLabel: {
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  visualPromptContainer: {
    gap: Spacing.lg,
    alignItems: 'center',
  },
  visualPrompt: {
    width: '100%',
    height: 200,
    borderRadius: BorderRadius.lg,
    resizeMode: 'contain',
  },
  responseBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    width: '100%',
  },
  responseButtonContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    width: '100%',
  },
  responseButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  scoringBox: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  structureBadge: {
    alignItems: 'center',
  },
  instructionsContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    gap: Spacing.lg,
  },
  instructionHeader: {
    marginBottom: Spacing.lg,
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  instructionText: {
    flex: 1,
    lineHeight: 22,
  },
  startButton: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
});
