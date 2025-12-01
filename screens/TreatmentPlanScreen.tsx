import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';

import { useTheme } from '@/hooks/useTheme';
import { Spacing, Typography, BorderRadius, AppColors } from '@/constants/theme';
import { generateTreatmentPlan, getTotalDuration, type TreatmentPlan } from '@/data/treatmentPlanGenerator';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type TreatmentPlanScreenProps = NativeStackScreenProps<any, 'TreatmentPlan'>;

export default function TreatmentPlanScreen({ navigation, route }: TreatmentPlanScreenProps) {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const [plan, setPlan] = useState<TreatmentPlan | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { childName, assessmentType, standardScore, clinicalCategory } = route.params as any;

  useEffect(() => {
    // Generate treatment plan based on assessment results
    const generatedPlan = generateTreatmentPlan(childName, assessmentType, standardScore, clinicalCategory);
    setPlan(generatedPlan);
    setIsLoading(false);
  }, [childName, assessmentType, standardScore, clinicalCategory]);

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top, backgroundColor: theme.backgroundDefault }]}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!plan) {
    return (
      <View style={[styles.container, { paddingTop: insets.top, backgroundColor: theme.backgroundDefault }]}>
        <Text style={{ color: theme.text }}>حدث خطأ في تحميل الخطة العلاجية</Text>
      </View>
    );
  }

  const totalWeeks = getTotalDuration(plan);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom, backgroundColor: theme.backgroundDefault }]}
      contentContainerStyle={{ paddingHorizontal: Spacing.lg, paddingVertical: Spacing.lg }}
    >
      {/* Header */}
      <Animated.View entering={FadeIn.delay(200)} style={styles.header}>
        <Pressable onPress={() => navigation.goBack()}>
          <Feather name="arrow-left" size={24} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>خطة العلاج الشخصية</Text>
        <View style={{ width: 24 }} />
      </Animated.View>

      {/* Success Banner */}
      <Animated.View entering={FadeInUp.delay(300)} style={[styles.banner, { backgroundColor: theme.primary }]}>
        <Feather name="check-circle" size={40} color="#FFFFFF" />
        <Text style={styles.bannerText}>تم إنشاء خطة علاجية مخصصة</Text>
      </Animated.View>

      {/* Child Info Card */}
      <Animated.View entering={FadeInUp.delay(400)} style={[styles.card, { backgroundColor: theme.backgroundSecondary }]}>
        <Text style={[styles.cardTitle, { color: theme.primary }]}>معلومات الطفل</Text>
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>الاسم:</Text>
          <Text style={[styles.infoValue, { color: theme.text }]}>{plan.childName}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>نوع التقييم:</Text>
          <Text style={[styles.infoValue, { color: theme.text }]}>{plan.assessmentType}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, { color: theme.textSecondary }]}>التصنيف:</Text>
          <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(plan.clinicalCategory) }]}>
            <Text style={styles.categoryText}>{plan.clinicalCategory}</Text>
          </View>
        </View>
      </Animated.View>

      {/* Treatment Timeline */}
      <Animated.View entering={FadeInUp.delay(500)} style={[styles.card, { backgroundColor: theme.backgroundSecondary }]}>
        <Text style={[styles.cardTitle, { color: theme.primary }]}>خطة العلاج</Text>
        <View style={styles.timelineInfo}>
          <Feather name="calendar" size={20} color={theme.primary} />
          <Text style={[styles.timelineText, { color: theme.text }]}>
            مدة العلاج: {totalWeeks} أسابيع
          </Text>
        </View>

        {plan.phases.map((phase, idx) => (
          <Animated.View
            key={phase.phaseNumber}
            entering={FadeInUp.delay(600 + idx * 100)}
            style={[styles.phase, { borderLeftColor: theme.primary }]}
          >
            <Text style={[styles.phaseTitle, { color: theme.primary }]}>
              المرحلة {phase.phaseNumber}: {phase.titleAr}
            </Text>
            <Text style={[styles.phaseDuration, { color: theme.textSecondary }]}>
              المدة: {phase.durationWeeks} أسابيع
            </Text>
            <Text style={[styles.phaseFocus, { color: theme.text }]}>
              التركيز: {phase.focusAr}
            </Text>

            <View style={styles.activitiesContainer}>
              {phase.activities.map((activity) => (
                <View key={activity.id} style={[styles.activity, { backgroundColor: theme.backgroundDefault, borderColor: theme.border }]}>
                  <Text style={[styles.activityTitle, { color: theme.primary }]}>
                    {activity.titleAr}
                  </Text>
                  <Text style={[styles.activityDescription, { color: theme.text }]}>
                    {activity.descriptionAr}
                  </Text>
                  <View style={styles.activityMeta}>
                    <View style={styles.metaItem}>
                      <Feather name="clock" size={14} color={theme.secondary} />
                      <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                        {activity.durationMinutes} دقيقة
                      </Text>
                    </View>
                    <View style={styles.metaItem}>
                      <Feather name="repeat" size={14} color={theme.secondary} />
                      <Text style={[styles.metaText, { color: theme.textSecondary }]}>
                        {activity.frequency}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>
        ))}
      </Animated.View>

      {/* Long Term Goals */}
      <Animated.View entering={FadeInUp.delay(700)} style={[styles.card, { backgroundColor: theme.backgroundSecondary }]}>
        <Text style={[styles.cardTitle, { color: theme.primary }]}>الأهداف طويلة الأجل</Text>
        {plan.longTermGoalsAr.map((goal, idx) => (
          <View key={idx} style={styles.goalItem}>
            <View style={[styles.goalBullet, { backgroundColor: theme.primary }]} />
            <Text style={[styles.goalText, { color: theme.text, flex: 1 }]}>{goal}</Text>
          </View>
        ))}
      </Animated.View>

      {/* Precautions */}
      <Animated.View entering={FadeInUp.delay(800)} style={[styles.card, { backgroundColor: `${theme.warning}15` }]}>
        <View style={styles.precautionHeader}>
          <Feather name="alert-triangle" size={20} color={AppColors.warning} />
          <Text style={[styles.cardTitle, { color: AppColors.warning, marginLeft: Spacing.sm }]}>
            تنبيهات واحتياطات
          </Text>
        </View>
        {plan.precautionsAr.map((precaution, idx) => (
          <View key={idx} style={styles.precautionItem}>
            <Text style={[styles.precautionText, { color: theme.text }]}>• {precaution}</Text>
          </View>
        ))}
      </Animated.View>

      {/* Parent Guidance */}
      <Animated.View entering={FadeInUp.delay(900)} style={[styles.card, { backgroundColor: `${theme.secondary}15` }]}>
        <View style={styles.guidanceHeader}>
          <Feather name="users" size={20} color={theme.secondary} />
          <Text style={[styles.cardTitle, { color: theme.secondary, marginLeft: Spacing.sm }]}>
            توجيهات للآباء
          </Text>
        </View>
        <Text style={[styles.guidanceText, { color: theme.text }]}>
          {plan.parentGuidanceAr}
        </Text>
      </Animated.View>

      {/* Action Buttons */}
      <Animated.View entering={FadeInUp.delay(1000)} style={styles.buttonContainer}>
        <Pressable
          style={[styles.button, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('Main' as any)}
        >
          <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>العودة للرئيسية</Text>
        </Pressable>

        <Pressable
          style={[styles.button, { backgroundColor: theme.secondary, borderWidth: 2, borderColor: theme.primary }]}
          onPress={() => navigation.navigate('ExerciseDetail' as any, { exerciseId: '', levelId: '', pathId: '' })}
        >
          <Feather name="play-circle" size={20} color={theme.primary} />
          <Text style={[styles.buttonText, { color: theme.primary }]}>بدء التمارين</Text>
        </Pressable>
      </Animated.View>
    </ScrollView>
  );
}

function getCategoryColor(category: string): string {
  switch (category.toLowerCase()) {
    case 'superior':
      return '#6BCB77';
    case 'high average':
      return '#4ECDC4';
    case 'average':
      return '#FFD93D';
    case 'low average':
      return '#FF8A65';
    case 'below average':
    case 'disordered':
      return '#FF6B6B';
    default:
      return AppColors.primary;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    textAlign: 'center',
    flex: 1,
  },
  banner: {
    flexDirection: 'column',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.md,
    fontWeight: '700',
    textAlign: 'center',
  },
  card: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  cardTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: '700',
    marginBottom: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  infoLabel: {
    fontSize: Typography.sizes.sm,
    fontWeight: '600',
  },
  infoValue: {
    fontSize: Typography.sizes.sm,
    fontWeight: '700',
  },
  categoryBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: Typography.sizes.xs,
    fontWeight: '700',
  },
  timelineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  timelineText: {
    fontSize: Typography.sizes.md,
    fontWeight: '600',
  },
  phase: {
    borderLeftWidth: 4,
    paddingLeft: Spacing.md,
    marginBottom: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  phaseTitle: {
    fontSize: Typography.sizes.md,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  phaseDuration: {
    fontSize: Typography.sizes.sm,
    marginBottom: Spacing.sm,
  },
  phaseFocus: {
    fontSize: Typography.sizes.sm,
    marginBottom: Spacing.md,
  },
  activitiesContainer: {
    gap: Spacing.md,
  },
  activity: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  activityTitle: {
    fontSize: Typography.sizes.sm,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  activityDescription: {
    fontSize: Typography.sizes.xs,
    marginBottom: Spacing.sm,
  },
  activityMeta: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaText: {
    fontSize: Typography.sizes.xs,
  },
  goalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  goalBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  goalText: {
    fontSize: Typography.sizes.sm,
  },
  precautionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  precautionItem: {
    paddingVertical: Spacing.sm,
  },
  precautionText: {
    fontSize: Typography.sizes.sm,
  },
  guidanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  guidanceText: {
    fontSize: Typography.sizes.sm,
    lineHeight: 20,
  },
  buttonContainer: {
    gap: Spacing.md,
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  button: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    gap: Spacing.sm,
  },
  buttonText: {
    fontSize: Typography.sizes.md,
    fontWeight: '700',
  },
});
