import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Image,
  ActivityIndicator,
  Dimensions,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

import { useTheme } from '@/hooks/useTheme';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/theme';
import { LANGUAGE_RECEPTIVE_QUESTIONS } from '@/data/arabicAssessmentQuestions';
import { convertToStandardScore, getClinicalRecommendations, getScoreInterpretation } from '@/data/arabicScoringEngine';
import { getImageSource } from '@/constants/assessmentImages';
import type { AssessmentType } from '@/types';

const { width } = Dimensions.get('window');

interface RouteParams {
  assessmentType: AssessmentType;
  childAge: number;
}

interface Response {
  questionId: string;
  isCorrect: boolean;
  questionNumber: number;
}

export default function InteractiveAssessmentScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const { theme: colors } = useTheme();

  const { assessmentType, childAge } = (route.params as RouteParams);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Response[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Get ALL relevant questions based on age - calculated directly
  let allQuestions = LANGUAGE_RECEPTIVE_QUESTIONS.filter(
    q => q.ageRange.min <= childAge && childAge <= q.ageRange.max
  );
  
  // If no exact match, get closest age group or all questions
  if (allQuestions.length === 0) {
    allQuestions = LANGUAGE_RECEPTIVE_QUESTIONS.filter(
      q => Math.abs(q.ageRange.min - childAge) <= 2 || Math.abs(q.ageRange.max - childAge) <= 2
    );
  }
  
  // If still empty, use all questions regardless of age
  if (allQuestions.length === 0) {
    allQuestions = LANGUAGE_RECEPTIVE_QUESTIONS;
  }

  useEffect(() => {
    // Just hide loading once component mounts
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  const currentQuestion = allQuestions[currentQuestionIndex];

  const handleResponse = (isCorrect: boolean) => {
    if (!currentQuestion) return;
    
    const newResponse = {
      questionId: currentQuestion.id,
      isCorrect,
      questionNumber: currentQuestion.questionNumber,
    };

    setResponses([...responses, newResponse]);

    // Move to next question or show summary
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setShowSummary(true);
    }
  };

  // Calculate raw score
  const rawScore = responses.filter(r => r.isCorrect).length;
  const standardScore = rawScore > 0 ? convertToStandardScore(rawScore, childAge) : null;

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom, backgroundColor: colors.backgroundDefault }]}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={[styles.loadingText, { color: colors.text }]}>جاري التحضير للتقييم...</Text>
        </View>
      </View>
    );
  }

  if (showSummary && standardScore) {
    const recommendations = getClinicalRecommendations(standardScore);
    const interpretation = getScoreInterpretation(standardScore);

    return (
      <ScrollView
        style={[
          styles.container,
          { paddingTop: insets.top, paddingBottom: insets.bottom + Spacing.xl, backgroundColor: colors.backgroundDefault },
        ]}
        contentContainerStyle={{ paddingHorizontal: Spacing.lg }}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Feather name="arrow-left" size={24} color={colors.text} />
          </Pressable>
          <Text style={[styles.headerTitle, { color: colors.text }]}>نتائج التقييم</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Success Badge */}
        <View style={[styles.successBadge, { backgroundColor: colors.primary }]}>
          <Feather name="check-circle" size={32} color="#FFFFFF" />
          <Text style={styles.successText}>تم إكمال التقييم</Text>
        </View>

        {/* Summary Card */}
        <View style={[styles.card, { backgroundColor: colors.backgroundSecondary, borderColor: colors.primary, borderWidth: 2 }]}>
          <Text style={[styles.cardTitle, { color: colors.primary }]}>الملخص السريري</Text>

          <View style={styles.scoreRow}>
            <Text style={[styles.label, { color: colors.text }]}>الدرجة الخام:</Text>
            <Text style={[styles.value, { color: colors.primary }]}>{rawScore} / {allQuestions.length}</Text>
          </View>

          <View style={styles.scoreRow}>
            <Text style={[styles.label, { color: colors.text }]}>الدرجة المعيارية:</Text>
            <Text style={[styles.valueLarge, { color: colors.primary }]}>{standardScore.standardScore}</Text>
          </View>

          <View style={styles.scoreRow}>
            <Text style={[styles.label, { color: colors.text }]}>الفئة المئوية:</Text>
            <Text style={[styles.value, { color: colors.primary }]}>{standardScore.percentileRank}%</Text>
          </View>

          <View style={[styles.confidenceInterval, { borderColor: colors.primary, borderWidth: 1 }]}>
            <Text style={[styles.confidenceLabel, { color: colors.text }]}>فترة الثقة 95%:</Text>
            <Text style={[styles.confidenceValue, { color: colors.primary }]}>
              {standardScore.confidenceInterval95.lower} - {standardScore.confidenceInterval95.upper}
            </Text>
          </View>
        </View>

        {/* Clinical Classification */}
        <View style={[styles.card, { backgroundColor: colors.backgroundSecondary }]}>
          <Text style={[styles.cardTitle, { color: colors.primary }]}>التصنيف السريري</Text>
          <View
            style={[
              styles.categoryBadge,
              { backgroundColor: getCategoryColor(standardScore.clinicalCategory) },
            ]}
          >
            <Text style={styles.categoryText}>{getCategoryArabic(standardScore.clinicalCategory)}</Text>
          </View>
          <Text style={[styles.interpretationText, { color: colors.text }]}>
            {interpretation.interpretation}
          </Text>
          <Text style={[styles.percentileText, { color: colors.secondary }]}>
            {interpretation.percentileExplanation}
          </Text>
        </View>

        {/* Clinical Recommendations */}
        <View style={[styles.card, { backgroundColor: colors.backgroundSecondary }]}>
          <Text style={[styles.cardTitle, { color: colors.primary }]}>التوصيات السريرية</Text>
          {recommendations.map((rec, idx) => (
            <Text key={idx} style={[styles.recommendation, { color: colors.text }]}>
              {rec}
            </Text>
          ))}
        </View>

        {/* Performance Breakdown */}
        <View style={[styles.card, { backgroundColor: colors.backgroundSecondary }]}>
          <Text style={[styles.cardTitle, { color: colors.primary }]}>نسبة النجاح</Text>
          <View style={styles.performanceBar}>
            <View
              style={[
                styles.performanceFill,
                {
                  width: `${(rawScore / allQuestions.length) * 100}%`,
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
          <Text style={[styles.performanceText, { color: colors.text }]}>
            {Math.round((rawScore / allQuestions.length) * 100)}% من الأسئلة صحيحة
          </Text>
        </View>

        {/* Age Equivalent */}
        {standardScore.ageEquivalent && (
          <View style={[styles.card, { backgroundColor: colors.backgroundSecondary }]}>
            <Text style={[styles.cardTitle, { color: colors.primary }]}>المعادل العمري</Text>
            <Text style={[styles.ageEquivalent, { color: colors.primary }]}>
              {standardScore.ageEquivalent}
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.buttonGroup}>
          <Pressable
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={() => {
              (navigation as any).navigate('TreatmentPlan', {
                childName: 'الطفل',
                assessmentType: 'language_receptive',
                standardScore: standardScore.standardScore,
                clinicalCategory: standardScore.clinicalCategory
              });
            }}
          >
            <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>عرض خطة العلاج</Text>
          </Pressable>

          <Pressable
            style={[styles.button, { backgroundColor: colors.secondary, borderWidth: 2, borderColor: colors.primary }]}
            onPress={() => navigation.goBack()}
          >
            <Text style={[styles.buttonText, { color: colors.primary }]}>العودة</Text>
          </Pressable>
        </View>
      </ScrollView>
    );
  }

  if (!currentQuestion) {
    return (
      <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>لا توجد أسئلة متاحة للعمر المحدد</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={[
        styles.container,
        { paddingTop: insets.top, paddingBottom: insets.bottom, backgroundColor: colors.backgroundDefault },
      ]}
      contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg }}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => (navigation as any).navigate('AssessmentSelection')}>
          <Feather name="arrow-left" size={24} color={colors.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.text }]}>التقييم التفاعلي</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Progress Bar */}
      <View style={[styles.progressContainer, { backgroundColor: colors.backgroundSecondary }]}>
        <View
          style={[
            styles.progressBar,
            {
              width: `${((currentQuestionIndex + 1) / allQuestions.length) * 100}%`,
              backgroundColor: colors.primary,
            },
          ]}
        />
      </View>

      <Text style={[styles.progressText, { color: colors.text }]}>
        السؤال {currentQuestionIndex + 1} من {allQuestions.length}
      </Text>

      {/* Question Card */}
      <View style={[styles.card, { backgroundColor: colors.backgroundSecondary }]}>
        {/* Stimulus - All in Arabic */}
        <View style={styles.stimulusContainer}>
          <Text style={[styles.stimulusText, { color: colors.text }]}>
            {currentQuestion.arabicStimulus}
          </Text>
        </View>

        {/* Answer Options - Picture Based Grid - IMAGES INSIDE CARDS */}
        {currentQuestion.pictures && currentQuestion.pictures.length > 0 && (
          <View style={[styles.pictureGridContainer]}>
            {currentQuestion.pictures.map((picture, idx) => {
              const imageSource = getImageSource(picture.imageUrl);
              return (
                <Pressable
                  key={`${currentQuestion.id}-${idx}`}
                  style={styles.pictureOptionWrapper}
                  onPress={() => handleResponse(picture.isCorrect)}
                >
                  {/* Picture Card with Image INSIDE */}
                  <View style={[styles.pictureOptionCard, { borderColor: colors.primary, backgroundColor: colors.backgroundDefault }]}>
                    {imageSource ? (
                      <Image
                        source={imageSource}
                        style={styles.pictureImage}
                        resizeMode="contain"
                      />
                    ) : (
                      <View style={[styles.pictureImage, { backgroundColor: colors.border, justifyContent: 'center', alignItems: 'center' }]}>
                        <Text style={{ color: colors.textSecondary }}>صورة</Text>
                      </View>
                    )}
                    {/* Letter Badge OVERLAID on top */}
                    <View style={[styles.pictureLetterBadge, { backgroundColor: colors.primary }]}>
                      <Text style={styles.pictureLetterText}>{String.fromCharCode(65 + idx)}</Text>
                    </View>
                  </View>
                  {/* Label BELOW card */}
                  <Text style={[styles.pictureLabelText, { color: colors.text }]}>
                    {picture.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* For Comprehension Questions - Manual marking */}
        {currentQuestion.type === 'comprehension' && (
          <View style={styles.responseButtons}>
            <Pressable
              style={[styles.responseButton, { backgroundColor: '#27AE60' }]}
              onPress={() => handleResponse(true)}
            >
              <Feather name="check" size={20} color="#FFFFFF" />
              <Text style={styles.responseButtonText}>صحيح</Text>
            </Pressable>
            <Pressable
              style={[styles.responseButton, { backgroundColor: '#E74C3C' }]}
              onPress={() => handleResponse(false)}
            >
              <Feather name="x" size={20} color="#FFFFFF" />
              <Text style={styles.responseButtonText}>غير صحيح</Text>
            </Pressable>
          </View>
        )}

        {/* Scoring Rules */}
        <View style={[styles.rulesContainer, { backgroundColor: colors.backgroundDefault }]}>
          <Text style={[styles.rulesTitle, { color: colors.primary }]}>معايير التصحيح:</Text>
          <Text style={[styles.rulesText, { color: colors.text }]}>
            {currentQuestion.scoringRules}
          </Text>
        </View>

        {/* Linguistic Structure Info */}
        <View style={styles.structureInfo}>
          <Feather name="layers" size={16} color={colors.secondary} />
          <Text style={[styles.structureLabel, { color: colors.secondary }]}>
            البناء اللغوي: {getLinguisticLabel(currentQuestion.linguisticStructure)}
          </Text>
        </View>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.navButtons}>
        {currentQuestionIndex > 0 && (
          <Pressable
            style={[styles.navButton, { borderColor: colors.secondary, borderWidth: 2 }]}
            onPress={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
          >
            <Feather name="arrow-right" size={20} color={colors.secondary} />
            <Text style={[styles.navButtonText, { color: colors.secondary }]}>السابق</Text>
          </Pressable>
        )}

        <Pressable
          style={[styles.navButton, { borderColor: colors.primary, borderWidth: 2 }]}
          onPress={() => {
            if (currentQuestion) {
              setResponses([...responses, { questionId: currentQuestion.id, isCorrect: false, questionNumber: currentQuestion.questionNumber }]);
            }
            if (currentQuestionIndex < allQuestions.length - 1) {
              setCurrentQuestionIndex(currentQuestionIndex + 1);
            } else {
              setShowSummary(true);
            }
          }}
        >
          <Text style={[styles.navButtonText, { color: colors.primary }]}>تخطي</Text>
          <Feather name="arrow-left" size={20} color={colors.primary} />
        </Pressable>
      </View>
    </ScrollView>
  );
}

function getCategoryColor(category: string): string {
  switch (category) {
    case 'Superior':
      return '#27AE60';
    case 'High Average':
      return '#2ECC71';
    case 'Average':
      return '#3498DB';
    case 'Low Average':
      return '#F39C12';
    case 'Below Average':
      return '#E74C3C';
    default:
      return '#95A5A6';
  }
}

function getCategoryArabic(category: string): string {
  switch (category) {
    case 'Superior':
      return 'متفوق جداً';
    case 'High Average':
      return 'أعلى من المتوسط';
    case 'Average':
      return 'متوسط';
    case 'Low Average':
      return 'أقل من المتوسط';
    case 'Below Average':
      return 'تحت المتوسط';
    default:
      return 'غير محدد';
  }
}

function getLinguisticLabel(structure: string): string {
  const labels: { [key: string]: string } = {
    lexical_semantic: 'دلالي / معجمي',
    syntactic: 'نحوي / صيغة الجملة',
    supralinguistic: 'لغة عليا / مجازي',
    pragmatic: 'وظيفي / براغماتي',
  };
  return labels[structure] || structure;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pictureGridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.md,
    marginVertical: Spacing.lg,
    width: '100%',
  },
  pictureOptionWrapper: {
    width: '48%',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  pictureOptionCard: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
    position: 'relative',
  },
  pictureImage: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pictureLetterBadge: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pictureLetterText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  pictureLabelText: {
    fontSize: Typography.sizes.sm,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  optionsContainer: {
    gap: Spacing.md,
    marginVertical: Spacing.lg,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  optionLetter: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionLetterText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  loadingText: {
    fontSize: Typography.sizes.md,
    marginTop: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: '700',
  },
  progressContainer: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  progressBar: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: Typography.sizes.sm,
    marginBottom: Spacing.lg,
    textAlign: 'center',
    fontWeight: '500',
  },
  card: {
    borderRadius: 12,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: '700',
    marginBottom: Spacing.md,
    textAlign: 'right',
  },
  successBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    borderRadius: 12,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  successText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.lg,
    fontWeight: '700',
  },
  stimulusContainer: {
    marginBottom: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  stimulusText: {
    fontSize: Typography.sizes.lg,
    fontWeight: '600',
    lineHeight: 28,
    textAlign: 'right',
  },
  pictureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: Spacing.lg,
    gap: Spacing.md,
  },
  pictureOption: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    borderRadius: 12,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  picture: {
    width: '100%',
    height: 120,
    marginBottom: Spacing.sm,
  },
  placeholderPicture: {
    width: '100%',
    height: 120,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  pictureLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: '600',
    textAlign: 'center',
  },
  responseButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: Spacing.lg,
    gap: Spacing.md,
  },
  responseButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: 10,
  },
  responseButtonText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.md,
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  rulesContainer: {
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
    borderRadius: 8,
    padding: Spacing.md,
  },
  rulesTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: '700',
    marginBottom: Spacing.sm,
    textAlign: 'right',
  },
  rulesText: {
    fontSize: Typography.sizes.xs,
    lineHeight: 20,
    textAlign: 'right',
  },
  structureInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    gap: Spacing.sm,
  },
  structureLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: '500',
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: Spacing.sm,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  label: {
    fontSize: Typography.sizes.md,
    fontWeight: '500',
  },
  value: {
    fontSize: Typography.sizes.lg,
    fontWeight: '700',
  },
  valueLarge: {
    fontSize: Typography.sizes.xl,
    fontWeight: '700',
  },
  confidenceInterval: {
    borderRadius: 8,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },
  confidenceLabel: {
    fontSize: Typography.sizes.sm,
    marginBottom: Spacing.sm,
    textAlign: 'right',
  },
  confidenceValue: {
    fontSize: Typography.sizes.lg,
    fontWeight: '700',
    textAlign: 'right',
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    marginVertical: Spacing.md,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.md,
    fontWeight: '700',
  },
  interpretationText: {
    fontSize: Typography.sizes.md,
    lineHeight: 24,
    marginVertical: Spacing.md,
    textAlign: 'right',
  },
  percentileText: {
    fontSize: Typography.sizes.sm,
    fontStyle: 'italic',
    marginTop: Spacing.md,
    textAlign: 'right',
  },
  recommendation: {
    fontSize: Typography.sizes.md,
    lineHeight: 24,
    marginVertical: Spacing.sm,
    textAlign: 'right',
  },
  performanceBar: {
    height: 12,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 6,
    overflow: 'hidden',
    marginVertical: Spacing.md,
  },
  performanceFill: {
    height: '100%',
    borderRadius: 6,
  },
  performanceText: {
    fontSize: Typography.sizes.md,
    textAlign: 'center',
    fontWeight: '600',
  },
  ageEquivalent: {
    fontSize: Typography.sizes.xl,
    fontWeight: '700',
    textAlign: 'center',
    paddingVertical: Spacing.lg,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
    gap: Spacing.md,
  },
  button: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: Typography.sizes.md,
    fontWeight: '700',
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
    marginVertical: Spacing.lg,
  },
  navButton: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 10,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  navButtonText: {
    fontSize: Typography.sizes.md,
    fontWeight: '700',
  },
  errorText: {
    fontSize: Typography.sizes.lg,
    textAlign: 'center',
    marginTop: Spacing.xl,
  },
});
