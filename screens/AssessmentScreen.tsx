import React, { useState, useMemo } from 'react';
import { StyleSheet, View, Pressable, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage, generateId } from '@/utils/storage';
import { ASSESSMENT_MODULES } from '@/data/assessmentQuestions';
import { scoreAssessment } from '@/data/assessmentScoringEngine';
// This file kept for backward compatibility - routes to InteractiveAssessmentScreen
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { AssessmentResult, AssessmentType } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

const { width } = Dimensions.get('window');

type AssessmentScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Assessment'>;
  route: RouteProp<RootStackParamList, 'Assessment'>;
};

export default function AssessmentScreen({ navigation, route }: AssessmentScreenProps) {
  const { assessmentType } = route.params;
  const { theme } = useTheme();
  const { user, activeChild } = useAuth();
  const insets = useSafeAreaInsets();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; score: number }[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  // Get the current assessment module
  const currentModule = useMemo(
    () => ASSESSMENT_MODULES.find(m => m.id === assessmentType),
    [assessmentType]
  );

  const questions = currentModule?.questions || [];
  const currentQuestion = questions[currentIndex];
  const progress = questions.length > 0 ? ((currentIndex + 1) / questions.length) * 100 : 0;

  const handleSelectOption = (optionId: string, score: number) => {
    setSelectedOption(optionId);
    
    setTimeout(() => {
      const newAnswers = [...answers, { questionId: currentQuestion.id, score }];
      setAnswers(newAnswers);
      setSelectedOption(null);

      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        completeAssessment(newAnswers);
      }
    }, 300);
  };

  const completeAssessment = async (finalAnswers: { questionId: string; score: number }[]) => {
    // Calculate child age in months
    const childAgeMonths = activeChild?.age ? activeChild.age * 12 : 0;
    
    // Use professional standardized scoring engine
    const scoreResult = scoreAssessment(assessmentType, finalAnswers, childAgeMonths);
    
    // Store assessment result with full clinical data
    const result: AssessmentResult = {
      id: generateId(),
      childId: activeChild?.id,
      userId: user?.id || '',
      assessmentType,
      score: scoreResult.standardScore,
      categoryScores: {
        raw_score: scoreResult.rawScore,
        standard_score: scoreResult.standardScore,
        percentile: scoreResult.percentileRank,
      },
      recommendations: scoreResult.recommendations,
      completedAt: new Date().toISOString(),
      // Store full clinical data as JSON string
      clinicalData: JSON.stringify({
        rawScore: scoreResult.rawScore,
        maxRawScore: scoreResult.maxRawScore,
        standardScore: scoreResult.standardScore,
        percentileRank: scoreResult.percentileRank,
        ageEquivalent: scoreResult.ageEquivalent,
        confidenceInterval: scoreResult.confidenceInterval,
        interpretation: scoreResult.interpretation,
        severity: scoreResult.severity,
        clinicalSummary: scoreResult.clinicalSummary,
      }),
    };

    await storage.addAssessmentResult(result);
    
    navigation.reset({
      index: 0,
      routes: [{ name: 'AssessmentResult', params: { resultId: result.id } }],
    });
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setAnswers(answers.slice(0, -1));
    } else {
      navigation.goBack();
    }
  };

  if (!currentModule || questions.length === 0) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="body">التقييم غير متوفر</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable
          style={styles.backButton}
          onPress={handleBack}
        >
          <Feather
            name="arrow-right"
            size={24}
            color={theme.text}
          />
        </Pressable>
        <ThemedText type="body" style={{ color: theme.textSecondary }}>
          السؤال {currentIndex + 1} من {questions.length}
        </ThemedText>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: currentModule.color },
            ]}
          />
        </View>
      </View>

      {currentQuestion && (
        <Animated.View
          key={currentQuestion.id}
          entering={FadeInRight.duration(300)}
          exiting={FadeOutLeft.duration(200)}
          style={styles.questionContainer}
        >
          <View style={[styles.categoryBadge, { backgroundColor: currentModule.color + '30' }]}>
            <ThemedText type="small" style={{ color: currentModule.color }}>
              {currentModule.nameAr}
            </ThemedText>
          </View>

          <ThemedText type="h2" style={styles.questionText}>
            {currentQuestion.question}
          </ThemedText>

          <View style={styles.optionsContainer}>
            {currentQuestion.options.map((option: any) => (
              <Pressable
                key={option.id}
                style={[
                  styles.optionButton,
                  {
                    backgroundColor: theme.backgroundDefault,
                    borderColor: selectedOption === option.id ? currentModule.color : theme.border,
                  },
                  selectedOption === option.id && styles.optionButtonSelected,
                ]}
                onPress={() => handleSelectOption(option.id, option.score)}
              >
                <View
                  style={[
                    styles.optionRadio,
                    { borderColor: selectedOption === option.id ? currentModule.color : theme.textSecondary },
                    selectedOption === option.id && { backgroundColor: currentModule.color },
                  ]}
                >
                  {selectedOption === option.id && (
                    <Feather name="check" size={14} color="#FFFFFF" />
                  )}
                </View>
                <ThemedText type="body" style={styles.optionText}>
                  {option.text}
                </ThemedText>
              </Pressable>
            ))}
          </View>
        </Animated.View>
      )}

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <ThemedText type="small" style={{ color: theme.textSecondary, textAlign: 'center' }}>
          اختر الإجابة الأقرب لحالة الطفل
        </ThemedText>
      </View>
    </ThemedView>
  );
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
    paddingBottom: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
  },
  placeholder: {
    width: 32,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  questionContainer: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
  },
  categoryBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
    alignSelf: 'flex-start',
  },
  questionText: {
    marginBottom: Spacing.xl,
    lineHeight: 32,
  },
  optionsContainer: {
    gap: Spacing.md,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    gap: Spacing.md,
  },
  optionButtonSelected: {
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  optionRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    flex: 1,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
  },
});
