import React, { useState, useEffect } from 'react';
import { View, Pressable, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import Animated, { FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { ASSESSMENT_MODULES } from '@/data/assessmentQuestions';

const { width } = Dimensions.get('window');
const BUTTON_WIDTH = (width - Spacing.lg * 2 - Spacing.md) / 2;

// Receptive Language Test Data - Word-to-Picture Matching
const RECEPTIVE_TEST_ITEMS = [
  {
    id: 'r001',
    questionAr: 'أشر إلى الكتاب',
    questionEn: 'Point to: Book',
    category: 'Objects',
    options: [
      { id: 'a', text: 'كتاب', emoji: '📚', isCorrect: true },
      { id: 'b', text: 'قلم', emoji: '✏️', isCorrect: false },
      { id: 'c', text: 'طاولة', emoji: '🪑', isCorrect: false },
      { id: 'd', text: 'كرسي', emoji: '🛏️', isCorrect: false },
    ]
  },
  {
    id: 'r002',
    questionAr: 'أشر إلى التفاحة',
    questionEn: 'Point to: Apple',
    category: 'Food',
    options: [
      { id: 'a', text: 'عصير', emoji: '🧃', isCorrect: false },
      { id: 'b', text: 'تفاحة', emoji: '🍎', isCorrect: true },
      { id: 'c', text: 'خبز', emoji: '🍞', isCorrect: false },
      { id: 'd', text: 'موز', emoji: '🍌', isCorrect: false },
    ]
  },
  {
    id: 'r003',
    questionAr: 'أشر إلى الأسد',
    questionEn: 'Point to: Lion',
    category: 'Animals',
    options: [
      { id: 'a', text: 'قرد', emoji: '🐵', isCorrect: false },
      { id: 'b', text: 'أسد', emoji: '🦁', isCorrect: true },
      { id: 'c', text: 'فيل', emoji: '🐘', isCorrect: false },
      { id: 'd', text: 'ببغاء', emoji: '🦜', isCorrect: false },
    ]
  },
  {
    id: 'r004',
    questionAr: 'أشر إلى الأنف',
    questionEn: 'Point to: Nose',
    category: 'Body Parts',
    options: [
      { id: 'a', text: 'العين', emoji: '👁️', isCorrect: false },
      { id: 'b', text: 'الأنف', emoji: '👃', isCorrect: true },
      { id: 'c', text: 'الأذن', emoji: '👂', isCorrect: false },
      { id: 'd', text: 'الفم', emoji: '👄', isCorrect: false },
    ]
  },
  {
    id: 'r005',
    questionAr: 'أشر إلى الشمس',
    questionEn: 'Point to: Sun',
    category: 'Nature',
    options: [
      { id: 'a', text: 'القمر', emoji: '🌙', isCorrect: false },
      { id: 'b', text: 'النجم', emoji: '⭐', isCorrect: false },
      { id: 'c', text: 'الشمس', emoji: '☀️', isCorrect: true },
      { id: 'd', text: 'السحابة', emoji: '☁️', isCorrect: false },
    ]
  },
  {
    id: 'r006',
    questionAr: 'أشر إلى يركض',
    questionEn: 'Point to: Running',
    category: 'Actions',
    options: [
      { id: 'a', text: 'يجلس', emoji: '🪑', isCorrect: false },
      { id: 'b', text: 'يركض', emoji: '🏃', isCorrect: true },
      { id: 'c', text: 'ينام', emoji: '😴', isCorrect: false },
      { id: 'd', text: 'يأكل', emoji: '🍴', isCorrect: false },
    ]
  },
];

interface Response {
  itemId: string;
  selectedId: string;
  isCorrect: boolean;
}

export default function ReceptiveLanguageScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const { theme } = useTheme();
  
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [responses, setResponses] = useState<Response[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const currentItem = RECEPTIVE_TEST_ITEMS[currentItemIndex];
  const totalItems = RECEPTIVE_TEST_ITEMS.length;
  const progress = ((currentItemIndex) / totalItems) * 100;

  const handleSelectOption = (optionId: string, isCorrect: boolean) => {
    setSelectedOption(optionId);
    setShowResult(true);
    setIsProcessing(true);

    setTimeout(() => {
      const newResponse: Response = {
        itemId: currentItem.id,
        selectedId: optionId,
        isCorrect,
      };
      setResponses([...responses, newResponse]);
      
      // Move to next item or finish
      if (currentItemIndex < totalItems - 1) {
        setTimeout(() => {
          setCurrentItemIndex(currentItemIndex + 1);
          setSelectedOption(null);
          setShowResult(false);
          setIsProcessing(false);
        }, 1500);
      } else {
        setTimeout(() => {
          handleFinishAssessment();
        }, 1500);
      }
    }, 500);
  };

  const handleFinishAssessment = () => {
    const correctCount = responses.filter(r => r.isCorrect).length;
    const percentage = (correctCount / totalItems) * 100;
    
    // Navigate to results with assessment data
    navigation.navigate('AssessmentResult' as any, {
      resultId: `receptive_${Date.now()}`,
      moduleId: 'language_receptive',
      rawScore: correctCount,
      totalItems,
      percentage,
      responses,
    } as any);
  };

  const currentItemOptions = currentItem.options;

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <Pressable onPress={() => navigation.goBack()}>
          <Feather name="chevron-left" size={28} color={AppColors.primary} />
        </Pressable>
        <View style={styles.headerCenter}>
          <ThemedText style={styles.headerTitle}>التقييم اللغوي الاستقبالي</ThemedText>
          <ThemedText style={styles.headerSubtitle}>اختر الصورة الصحيحة</ThemedText>
        </View>
        <View style={{ width: 28 }} />
      </View>

      {/* Progress Bar */}
      <View style={[styles.progressContainer, { backgroundColor: theme.backgroundSecondary }]}>
        <View style={styles.progressTextContainer}>
          <ThemedText style={styles.progressText}>{currentItemIndex + 1} / {totalItems}</ThemedText>
        </View>
        <View style={[styles.progressBar, { backgroundColor: theme.backgroundDefault }]}>
          <Animated.View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: AppColors.primary },
            ]}
          />
        </View>
      </View>

      <ScreenScrollView contentContainerStyle={styles.content}>
        {/* Question */}
        <Animated.View entering={FadeInUp} style={styles.questionContainer}>
          <ThemedText style={styles.questionText}>{currentItem.questionAr}</ThemedText>
          <ThemedText style={styles.categoryBadge}>{currentItem.category}</ThemedText>
        </Animated.View>

        {/* Options Grid */}
        <View style={styles.optionsGrid}>
          {currentItemOptions.map((option, idx) => (
            <Animated.View
              key={option.id}
              entering={ZoomIn.delay(idx * 100)}
              style={styles.optionWrapper}
            >
              <Pressable
                onPress={() => !isProcessing && handleSelectOption(option.id, option.isCorrect)}
                disabled={isProcessing}
                style={[
                  styles.optionButton,
                  {
                    backgroundColor: selectedOption === option.id
                      ? option.isCorrect
                        ? '#D4EDDA'
                        : '#F8D7DA'
                      : theme.backgroundSecondary,
                    borderColor: selectedOption === option.id
                      ? option.isCorrect
                        ? AppColors.success
                        : AppColors.error
                      : 'transparent',
                    opacity: isProcessing && selectedOption !== option.id ? 0.5 : 1,
                  },
                ]}
              >
                <ThemedText style={styles.emoji}>{option.emoji}</ThemedText>
                <ThemedText style={styles.optionText}>{option.text}</ThemedText>

                {showResult && selectedOption === option.id && (
                  <View style={styles.resultIcon}>
                    <Feather
                      name={option.isCorrect ? 'check-circle' : 'x-circle'}
                      size={24}
                      color={option.isCorrect ? AppColors.success : AppColors.error}
                    />
                  </View>
                )}
              </Pressable>
            </Animated.View>
          ))}
        </View>

        {/* Feedback Message */}
        {showResult && selectedOption && (
          <Animated.View entering={FadeInUp} style={styles.feedbackContainer}>
            {currentItemOptions.find(o => o.id === selectedOption)?.isCorrect ? (
              <View style={[styles.feedback, { backgroundColor: '#D4EDDA' }]}>
                <Feather name="check-circle" size={20} color={AppColors.success} />
                <ThemedText style={[styles.feedbackText, { color: AppColors.success }]}>
                  إجابة صحيحة!
                </ThemedText>
              </View>
            ) : (
              <View style={[styles.feedback, { backgroundColor: '#F8D7DA' }]}>
                <Feather name="alert-circle" size={20} color={AppColors.error} />
                <ThemedText style={[styles.feedbackText, { color: AppColors.error }]}>
                  حاول مرة أخرى
                </ThemedText>
              </View>
            )}
          </Animated.View>
        )}
      </ScreenScrollView>

      {/* Score Counter at Bottom */}
      <View style={[styles.scoreBar, { paddingBottom: insets.bottom + Spacing.md, backgroundColor: theme.backgroundSecondary }]}>
        <ThemedText style={styles.scoreText}>
          صحيح: {responses.filter(r => r.isCorrect).length}/{responses.length}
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
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    fontSize: 13,
    opacity: 0.7,
  },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  progressTextContainer: {
    marginBottom: Spacing.sm,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.7,
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
  },
  questionContainer: {
    marginBottom: Spacing.xl,
    alignItems: 'center',
  },
  questionText: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  categoryBadge: {
    fontSize: 12,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    backgroundColor: AppColors.primary + '20',
    color: AppColors.primary,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginVertical: Spacing.lg,
  },
  optionWrapper: {
    width: BUTTON_WIDTH,
  },
  optionButton: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    minHeight: 140,
    gap: Spacing.sm,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  emoji: {
    fontSize: 48,
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  resultIcon: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
  },
  feedbackContainer: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  feedback: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  feedbackText: {
    fontSize: 16,
    fontWeight: '600',
  },
  scoreBar: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  scoreText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
});
