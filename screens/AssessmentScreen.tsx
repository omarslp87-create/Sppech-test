import React, { useState } from 'react';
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
import { ASSESSMENT_QUESTIONS, calculateLanguageAge, getRecommendedPath } from '@/data/assessmentQuestions';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { AssessmentResult } from '@/types';

const { width } = Dimensions.get('window');

type RootStackParamList = {
  Assessment: { childId?: string };
  AssessmentResult: { resultId: string };
};

type AssessmentScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Assessment'>;
  route: RouteProp<RootStackParamList, 'Assessment'>;
};

export default function AssessmentScreen({ navigation, route }: AssessmentScreenProps) {
  const { childId } = route.params || {};
  const { theme } = useTheme();
  const { user, activeChild, updateChild } = useAuth();
  const insets = useSafeAreaInsets();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<{ questionId: string; score: number }[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100;

  const handleSelectOption = (optionId: string, score: number) => {
    setSelectedOption(optionId);
    
    setTimeout(() => {
      const newAnswers = [...answers, { questionId: currentQuestion.id, score }];
      setAnswers(newAnswers);
      setSelectedOption(null);

      if (currentIndex < ASSESSMENT_QUESTIONS.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        completeAssessment(newAnswers);
      }
    }, 300);
  };

  const completeAssessment = async (finalAnswers: { questionId: string; score: number }[]) => {
    const { languageAge, categoryScores } = calculateLanguageAge(finalAnswers);
    const recommendedPathId = getRecommendedPath(categoryScores);
    
    const child = childId ? activeChild : null;
    const chronologicalAge = child?.age || 0;
    const delayMonths = Math.max(0, (chronologicalAge - languageAge) * 12);

    const result: AssessmentResult = {
      id: generateId(),
      childId: childId || undefined,
      userId: user?.id || '',
      languageAge,
      chronologicalAge,
      delayMonths,
      categoryScores,
      recommendedPathId,
      completedAt: new Date().toISOString(),
    };

    await storage.addAssessmentResult(result);
    
    if (childId && child) {
      await updateChild(childId, {
        assessmentCompleted: true,
        languageAge,
        currentPathId: recommendedPathId,
      });
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'AssessmentResult', params: { resultId: result.id } }],
    });
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setAnswers(answers.slice(0, -1));
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable
          style={styles.backButton}
          onPress={handleBack}
          disabled={currentIndex === 0}
        >
          <Feather
            name="arrow-right"
            size={24}
            color={currentIndex === 0 ? theme.textSecondary : theme.text}
          />
        </Pressable>
        <ThemedText type="body" style={{ color: theme.textSecondary }}>
          السؤال {currentIndex + 1} من {ASSESSMENT_QUESTIONS.length}
        </ThemedText>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.progressContainer}>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: AppColors.primary },
            ]}
          />
        </View>
      </View>

      <Animated.View
        key={currentQuestion.id}
        entering={FadeInRight.duration(300)}
        exiting={FadeOutLeft.duration(200)}
        style={styles.questionContainer}
      >
        <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(currentQuestion.category) }]}>
          <ThemedText type="small" style={styles.categoryText}>
            {getCategoryName(currentQuestion.category)}
          </ThemedText>
        </View>

        <ThemedText type="h2" style={styles.questionText}>
          {currentQuestion.question}
        </ThemedText>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option) => (
            <Pressable
              key={option.id}
              style={[
                styles.optionButton,
                {
                  backgroundColor: theme.backgroundDefault,
                  borderColor: selectedOption === option.id ? AppColors.primary : theme.border,
                },
                selectedOption === option.id && styles.optionButtonSelected,
              ]}
              onPress={() => handleSelectOption(option.id, option.score)}
            >
              <View
                style={[
                  styles.optionRadio,
                  { borderColor: selectedOption === option.id ? AppColors.primary : theme.textSecondary },
                  selectedOption === option.id && { backgroundColor: AppColors.primary },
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

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <ThemedText type="small" style={{ color: theme.textSecondary, textAlign: 'center' }}>
          اختر الإجابة الأقرب لحالة الطفل
        </ThemedText>
      </View>
    </ThemedView>
  );
}

function getCategoryColor(category: string): string {
  switch (category) {
    case 'vocabulary':
      return AppColors.secondary;
    case 'comprehension':
      return '#9B59B6';
    case 'articulation':
      return AppColors.primary;
    case 'expression':
      return AppColors.accent;
    default:
      return AppColors.primary;
  }
}

function getCategoryName(category: string): string {
  switch (category) {
    case 'vocabulary':
      return 'المفردات';
    case 'comprehension':
      return 'الفهم';
    case 'articulation':
      return 'النطق';
    case 'expression':
      return 'التعبير';
    default:
      return category;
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
    paddingBottom: Spacing.md,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 44,
  },
  progressContainer: {
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.xl,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  questionContainer: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  categoryText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  questionText: {
    textAlign: 'right',
    marginBottom: Spacing.xl,
  },
  optionsContainer: {
    gap: Spacing.md,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
  },
  optionButtonSelected: {
    backgroundColor: 'rgba(255, 107, 157, 0.1)',
  },
  optionRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  optionText: {
    flex: 1,
    textAlign: 'right',
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
});
