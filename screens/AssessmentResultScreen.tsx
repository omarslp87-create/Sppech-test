import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Pressable, ActivityIndicator } from 'react-native';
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
import { getPathById } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { AssessmentResult } from '@/types';

type RootStackParamList = {
  AssessmentResult: { resultId: string };
  Main: undefined;
};

type AssessmentResultScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AssessmentResult'>;
  route: RouteProp<RootStackParamList, 'AssessmentResult'>;
};

export default function AssessmentResultScreen({ navigation, route }: AssessmentResultScreenProps) {
  const { resultId } = route.params;
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadResult();
  }, []);

  const loadResult = async () => {
    const results = await storage.getAssessmentResults();
    const found = results.find(r => r.id === resultId);
    setResult(found || null);
    setIsLoading(false);
  };

  const handleStartTreatment = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Main' }],
    });
  };

  if (isLoading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={AppColors.primary} />
      </ThemedView>
    );
  }

  if (!result) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText type="body">لم يتم العثور على النتيجة</ThemedText>
      </ThemedView>
    );
  }

  const recommendedPath = getPathById(result.recommendedPathId);
  const delayLevel = result.delayMonths > 24 ? 'severe' : result.delayMonths > 12 ? 'moderate' : result.delayMonths > 0 ? 'mild' : 'none';

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.xl }]}>
        <Animated.View entering={FadeIn.delay(200)}>
          <View style={[styles.celebrationIcon, { backgroundColor: AppColors.success }]}>
            <Feather name="check-circle" size={48} color="#FFFFFF" />
          </View>
        </Animated.View>
        <Animated.View entering={FadeInUp.delay(400)}>
          <ThemedText type="h1" style={styles.headerTitle}>
            تم إكمال التقييم
          </ThemedText>
        </Animated.View>
      </View>

      <ScreenScrollView contentContainerStyle={styles.content}>
        <Animated.View entering={FadeInUp.delay(600)} style={[styles.resultCard, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h3" style={styles.sectionTitle}>
            العمر اللغوي
          </ThemedText>
          <View style={styles.ageContainer}>
            <View style={[styles.ageBadge, { backgroundColor: AppColors.primary }]}>
              <ThemedText type="h1" style={styles.ageText}>
                {result.languageAge}
              </ThemedText>
              <ThemedText type="body" style={styles.ageLabel}>
                سنوات
              </ThemedText>
            </View>
            {result.chronologicalAge > 0 && (
              <View style={styles.comparisonContainer}>
                <ThemedText type="body" style={{ color: theme.textSecondary }}>
                  العمر الفعلي: {result.chronologicalAge} سنوات
                </ThemedText>
                {result.delayMonths > 0 && (
                  <ThemedText type="bodyBold" style={{ color: getDelayColor(delayLevel) }}>
                    تأخر: {result.delayMonths} شهر
                  </ThemedText>
                )}
              </View>
            )}
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(800)} style={[styles.resultCard, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h3" style={styles.sectionTitle}>
            نتائج التقييم حسب الفئة
          </ThemedText>
          <View style={styles.categoriesContainer}>
            <CategoryBar
              name="المفردات"
              score={result.categoryScores.vocabulary}
              color={AppColors.secondary}
              theme={theme}
            />
            <CategoryBar
              name="الفهم"
              score={result.categoryScores.comprehension}
              color="#9B59B6"
              theme={theme}
            />
            <CategoryBar
              name="النطق"
              score={result.categoryScores.articulation}
              color={AppColors.primary}
              theme={theme}
            />
            <CategoryBar
              name="التعبير"
              score={result.categoryScores.expression}
              color={AppColors.accent}
              theme={theme}
            />
          </View>
        </Animated.View>

        {recommendedPath && (
          <Animated.View entering={FadeInUp.delay(1000)} style={[styles.recommendationCard, { backgroundColor: recommendedPath.color + '20', borderColor: recommendedPath.color }]}>
            <View style={[styles.pathIcon, { backgroundColor: recommendedPath.color }]}>
              <Feather name={recommendedPath.icon as any} size={28} color="#FFFFFF" />
            </View>
            <View style={styles.pathInfo}>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                المسار العلاجي الموصى به
              </ThemedText>
              <ThemedText type="h3" style={{ color: recommendedPath.color }}>
                {recommendedPath.nameAr}
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {recommendedPath.description}
              </ThemedText>
            </View>
          </Animated.View>
        )}

        <Animated.View entering={FadeInUp.delay(1200)}>
          <Pressable
            style={[styles.startButton, { backgroundColor: AppColors.primary }]}
            onPress={handleStartTreatment}
          >
            <ThemedText type="button" style={styles.startButtonText}>
              بدء العلاج
            </ThemedText>
            <Feather name="arrow-left" size={20} color="#FFFFFF" />
          </Pressable>
        </Animated.View>
      </ScreenScrollView>
    </ThemedView>
  );
}

function CategoryBar({ name, score, color, theme }: { name: string; score: number; color: string; theme: any }) {
  return (
    <View style={styles.categoryBar}>
      <View style={styles.categoryHeader}>
        <ThemedText type="body" style={styles.categoryName}>
          {name}
        </ThemedText>
        <ThemedText type="bodyBold" style={{ color }}>
          {score}%
        </ThemedText>
      </View>
      <View style={[styles.barBackground, { backgroundColor: theme.backgroundSecondary }]}>
        <View style={[styles.barFill, { width: `${score}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

function getDelayColor(level: string): string {
  switch (level) {
    case 'severe':
      return AppColors.error;
    case 'moderate':
      return AppColors.warning;
    case 'mild':
      return AppColors.accent;
    default:
      return AppColors.success;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  celebrationIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  headerTitle: {
    textAlign: 'center',
  },
  content: {
    paddingTop: 0,
  },
  resultCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    textAlign: 'right',
    marginBottom: Spacing.lg,
  },
  ageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  ageBadge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ageText: {
    color: '#FFFFFF',
    fontSize: 36,
  },
  ageLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  comparisonContainer: {
    flex: 1,
    alignItems: 'flex-end',
    marginRight: Spacing.lg,
    gap: Spacing.xs,
  },
  categoriesContainer: {
    gap: Spacing.md,
  },
  categoryBar: {
    gap: Spacing.xs,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    fontWeight: '500',
  },
  barBackground: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  recommendationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    marginBottom: Spacing.xl,
  },
  pathIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.lg,
  },
  pathInfo: {
    flex: 1,
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  startButton: {
    height: 56,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  startButtonText: {
    color: '#FFFFFF',
  },
});
