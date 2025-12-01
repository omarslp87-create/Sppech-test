import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Pressable, ActivityIndicator, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { storage } from '@/utils/storage';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { generateTreatmentPlan } from '@/data/treatmentPlanGenerator';
import type { AssessmentResult } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type AssessmentResultScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AssessmentResult'>;
  route: RouteProp<RootStackParamList, 'AssessmentResult'>;
};

export default function AssessmentResultScreen({ navigation, route }: AssessmentResultScreenProps) {
  const { resultId } = route.params;
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [clinicalData, setClinicalData] = useState<any>(null);
  const [treatmentPlan, setTreatmentPlan] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadResult();
  }, []);

  const loadResult = async () => {
    const results = await storage.getAssessmentResults();
    const found = results.find(r => r.id === resultId);
    if (found) {
      setResult(found);
      try {
        if (found.clinicalData) {
          setClinicalData(JSON.parse(found.clinicalData));
        }
      } catch (e) {
        // If parsing fails, create basic clinical data from score
        setClinicalData({
          standardScore: found.score,
          percentileRank: found.categoryScores?.percentile || 0,
          interpretation: found.score >= 85 ? 'Average' : found.score >= 70 ? 'Below Average' : 'Possibly Disordered',
          severity: found.score >= 85 ? 'normal' : found.score >= 70 ? 'below_average' : 'severe',
        });
      }

      // Generate treatment plan based on assessment results
      if (found.clinicalData) {
        try {
          const data = JSON.parse(found.clinicalData);
          const plan = generateTreatmentPlan(
            'الطفل',
            found.moduleId || 'language_receptive',
            data.standardScore || found.score,
            data.categoryAr || 'متوسط'
          );
          setTreatmentPlan(plan);
        } catch (error) {
          console.log('Error generating treatment plan');
        }
      }
    }
    setIsLoading(false);
  };

  const getSeverityColor = (severity?: string): string => {
    switch (severity) {
      case 'exceptional':
        return '#6BCB77';
      case 'above_average':
        return '#4ECDC4';
      case 'average':
        return '#FFD93D';
      case 'below_average':
        return '#FF8A65';
      case 'disorder':
        return '#FF6B6B';
      default:
        return AppColors.primary;
    }
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </ThemedView>
    );
  }

  if (!result || !clinicalData) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="body">لم يتم العثور على النتيجة</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable onPress={() => navigation.goBack()}>
          <Feather name="arrow-right" size={24} color={theme.text} />
        </Pressable>
        <ThemedText type="h3">نتائج التقييم</ThemedText>
        <View style={{ width: 24 }} />
      </View>

      <ScreenScrollView contentContainerStyle={styles.content}>
        {/* Celebration Header */}
        <Animated.View entering={FadeIn.delay(200)} style={styles.celebrationContainer}>
          <View style={[styles.successIcon, { backgroundColor: getSeverityColor(clinicalData.severity) }]}>
            <Feather name="check-circle" size={48} color="#FFFFFF" />
          </View>
          <ThemedText type="h2" style={styles.completedText}>
            تم إكمال التقييم
          </ThemedText>
        </Animated.View>

        {/* Professional Score Card */}
        <Animated.View
          entering={FadeInUp.delay(400)}
          style={[styles.scoreCard, { backgroundColor: theme.backgroundDefault, borderLeftColor: getSeverityColor(clinicalData.severity) }]}
        >
          <View style={styles.scoreHeader}>
            <View>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                الدرجة المعيارية
              </ThemedText>
              <ThemedText type="h1" style={styles.standardScore}>
                {clinicalData.standardScore}
              </ThemedText>
            </View>
            <View style={styles.scoreMetrics}>
              <View style={styles.metricItem}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  النسبة المئوية
                </ThemedText>
                <ThemedText type="bodyBold">
                  {clinicalData.percentileRank}%
                </ThemedText>
              </View>
              <View style={styles.metricItem}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  التفسير
                </ThemedText>
                <ThemedText type="bodyBold">
                  {clinicalData.interpretation}
                </ThemedText>
              </View>
            </View>
          </View>

          {clinicalData.confidenceInterval && (
            <View style={[styles.confidenceInterval, { borderTopColor: theme.border }]}>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                فترة الثقة (95%)
              </ThemedText>
              <ThemedText type="bodyBold">
                {clinicalData.confidenceInterval.lower}-{clinicalData.confidenceInterval.upper}
              </ThemedText>
            </View>
          )}
        </Animated.View>

        {/* Score Interpretation Scale */}
        <Animated.View entering={FadeInUp.delay(600)} style={styles.scaleContainer}>
          <ThemedText type="h3" style={styles.sectionTitle}>
            مقياس الأداء
          </ThemedText>
          <View style={styles.scale}>
            <ScaleSegment label="استثنائي" range=">130" color="#6BCB77" active={clinicalData.standardScore > 130} />
            <ScaleSegment label="فوق المتوسط" range="116-130" color="#4ECDC4" active={clinicalData.standardScore >= 116 && clinicalData.standardScore <= 130} />
            <ScaleSegment label="متوسط" range="85-115" color="#FFD93D" active={clinicalData.standardScore >= 85 && clinicalData.standardScore < 116} />
            <ScaleSegment label="دون المتوسط" range="70-84" color="#FF8A65" active={clinicalData.standardScore >= 70 && clinicalData.standardScore < 85} />
            <ScaleSegment label="اضطراب محتمل" range="<70" color="#FF6B6B" active={clinicalData.standardScore < 70} />
          </View>
        </Animated.View>

        {/* Recommendations */}
        <Animated.View entering={FadeInUp.delay(800)} style={[styles.recommendationCard, { backgroundColor: theme.backgroundSecondary }]}>
          <View style={styles.recommendationHeader}>
            <Feather name="award" size={20} color={AppColors.primary} />
            <ThemedText type="h4" style={styles.recommendationTitle}>
              التوصيات
            </ThemedText>
          </View>
          <ThemedText type="body" style={styles.recommendationText}>
            {result.recommendations}
          </ThemedText>
        </Animated.View>

        {/* Treatment Plan Section */}
        {treatmentPlan && (
          <Animated.View entering={FadeInUp.delay(900)} style={[styles.treatmentContainer, { backgroundColor: theme.backgroundSecondary }]}>
            <View style={styles.treatmentHeader}>
              <Feather name="activity" size={20} color={AppColors.secondary} />
              <ThemedText type="h3" style={styles.treatmentTitle}>
                خطة العلاج الشخصية
              </ThemedText>
            </View>

            {/* Long-term Goals */}
            <View style={styles.treatmentSection}>
              <ThemedText type="bodyBold" style={{ color: AppColors.secondary, marginBottom: Spacing.md }}>
                الأهداف طويلة المدى:
              </ThemedText>
              {treatmentPlan.longTermGoalsAr.map((goal: string, index: number) => (
                <View key={index} style={{ flexDirection: 'row', marginBottom: Spacing.sm, alignItems: 'flex-start' }}>
                  <ThemedText type="body" style={{ color: AppColors.secondary, marginRight: Spacing.sm }}>
                    •
                  </ThemedText>
                  <ThemedText type="body" style={{ flex: 1 }}>
                    {goal}
                  </ThemedText>
                </View>
              ))}
            </View>

            {/* Treatment Phases */}
            <View style={styles.treatmentSection}>
              <ThemedText type="bodyBold" style={{ color: AppColors.secondary, marginBottom: Spacing.md }}>
                مراحل العلاج:
              </ThemedText>
              {treatmentPlan.phases.map((phase: any, idx: number) => (
                <View key={idx} style={[styles.phaseCard, { backgroundColor: theme.backgroundDefault, marginBottom: Spacing.md }]}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: Spacing.sm }}>
                    <ThemedText type="bodyBold">
                      المرحلة {phase.phaseNumber}: {phase.titleAr}
                    </ThemedText>
                    <ThemedText type="small" style={{ color: AppColors.accent }}>
                      {phase.durationWeeks} أسابيع
                    </ThemedText>
                  </View>
                  <ThemedText type="small" style={{ color: theme.textSecondary, marginBottom: Spacing.md }}>
                    {phase.focusAr}
                  </ThemedText>
                  {phase.activities.map((activity: any) => (
                    <View key={activity.id} style={{ marginBottom: Spacing.sm }}>
                      <ThemedText type="bodyBold" style={{ fontSize: 12 }}>
                        • {activity.titleAr}
                      </ThemedText>
                      <ThemedText type="small" style={{ color: theme.textSecondary, marginLeft: Spacing.lg }}>
                        {activity.descriptionAr}
                      </ThemedText>
                    </View>
                  ))}
                </View>
              ))}
            </View>

            {/* Parent Guidance */}
            <View style={styles.treatmentSection}>
              <ThemedText type="bodyBold" style={{ color: AppColors.secondary, marginBottom: Spacing.sm }}>
                إرشادات الوالدين:
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {treatmentPlan.parentGuidanceAr}
              </ThemedText>
            </View>

            {/* Precautions */}
            {treatmentPlan.precautionsAr.length > 0 && (
              <View style={[styles.treatmentSection, { backgroundColor: '#FFE5E5', borderRadius: BorderRadius.md, padding: Spacing.md }]}>
                <ThemedText type="bodyBold" style={{ color: '#FF6B6B', marginBottom: Spacing.sm }}>
                  ملاحظات مهمة:
                </ThemedText>
                {treatmentPlan.precautionsAr.map((precaution: string, index: number) => (
                  <View key={index} style={{ flexDirection: 'row', marginBottom: Spacing.sm, alignItems: 'flex-start' }}>
                    <ThemedText type="body" style={{ color: '#FF6B6B', marginRight: Spacing.sm }}>
                      ⚠
                    </ThemedText>
                    <ThemedText type="small" style={{ flex: 1 }}>
                      {precaution}
                    </ThemedText>
                  </View>
                ))}
              </View>
            )}
          </Animated.View>
        )}

        {/* Clinical Summary */}
        {clinicalData.clinicalSummary && (
          <Animated.View entering={FadeInUp.delay(1000)} style={[styles.clinicalCard, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText type="h4" style={styles.clinicalTitle}>
              الملخص الإكلينيكي
            </ThemedText>
            <ThemedText type="small" style={[styles.clinicalText, { color: theme.textSecondary }]}>
              {clinicalData.clinicalSummary}
            </ThemedText>
          </Animated.View>
        )}

        {/* Action Buttons */}
        <Animated.View entering={FadeInUp.delay(1200)} style={styles.actionButtons}>
          <Pressable
            style={[styles.button, { backgroundColor: AppColors.primary }]}
            onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Main' }] })}
          >
            <ThemedText type="button" style={{ color: '#FFFFFF' }}>
              العودة للرئيسية
            </ThemedText>
          </Pressable>
          <Pressable
            style={[styles.button, { backgroundColor: theme.backgroundSecondary }]}
            onPress={() => navigation.navigate('AssessmentSelection')}
          >
            <ThemedText type="button">تقييم آخر</ThemedText>
          </Pressable>
        </Animated.View>
      </ScreenScrollView>
    </ThemedView>
  );
}

function ScaleSegment({ label, range, color, active }: any) {
  const { theme } = useTheme();
  return (
    <View style={[styles.segment, { backgroundColor: active ? color + '30' : theme.backgroundSecondary }]}>
      <View
        style={[
          styles.segmentColor,
          { backgroundColor: color, opacity: active ? 1 : 0.3 },
        ]}
      />
      <View style={{ flex: 1 }}>
        <ThemedText type="small" style={{ fontWeight: active ? '700' : '400' }}>
          {label}
        </ThemedText>
        <ThemedText type="small" style={{ fontSize: 11, opacity: 0.7 }}>
          {range}
        </ThemedText>
      </View>
    </View>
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
    paddingBottom: Spacing.lg,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    gap: Spacing.lg,
  },
  celebrationContainer: {
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  completedText: {
    textAlign: 'center',
  },
  scoreCard: {
    borderLeftWidth: 4,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  scoreHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  standardScore: {
    marginTop: Spacing.sm,
  },
  scoreMetrics: {
    gap: Spacing.md,
  },
  metricItem: {
    gap: Spacing.xs,
  },
  confidenceInterval: {
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    gap: Spacing.xs,
  },
  scaleContainer: {
    gap: Spacing.md,
  },
  sectionTitle: {
    marginBottom: Spacing.sm,
  },
  scale: {
    gap: Spacing.sm,
  },
  segment: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  segmentColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  recommendationCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  recommendationTitle: {
    flex: 1,
  },
  recommendationText: {
    lineHeight: 24,
  },
  clinicalCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  clinicalTitle: {
    marginBottom: Spacing.sm,
  },
  clinicalText: {
    lineHeight: 22,
  },
  actionButtons: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
  },
  button: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  treatmentContainer: {
    marginTop: Spacing.lg,
  },
  treatmentHeader: {
    marginBottom: Spacing.md,
  },
  treatmentTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  treatmentSection: {
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
  },
  phaseCard: {
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
});
