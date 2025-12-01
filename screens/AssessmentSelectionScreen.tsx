import React from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { ASSESSMENT_MODULES } from '@/data/assessmentQuestions';
import type { AssessmentType } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type AssessmentSelectionScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AssessmentSelection'>;
};

export default function AssessmentSelectionScreen({ navigation }: AssessmentSelectionScreenProps) {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();

  const handleSelectAssessment = (assessmentType: AssessmentType) => {
    navigation.navigate('Assessment', { assessmentType });
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.xl }]}>
        <Pressable onPress={() => navigation.canGoBack() ? navigation.goBack() : navigation.navigate('Main' as any)} style={styles.backButton}>
          <Feather name="arrow-right" size={24} color={theme.text} />
        </Pressable>
        <ThemedText type="h1" style={styles.title}>
          اختر التقييم
        </ThemedText>
      </View>

      <ScreenScrollView contentContainerStyle={styles.content}>
        <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
          اختر نوع التقييم الذي تريد إجراؤه
        </ThemedText>

        <View style={styles.modulesContainer}>
          {ASSESSMENT_MODULES.map((module: any, index: number) => (
            <Animated.View
              key={module.id}
              entering={FadeInUp.delay(index * 100)}
            >
              <Pressable
                onPress={() => handleSelectAssessment(module.id)}
                style={({ pressed }) => [
                  styles.moduleCard,
                  {
                    backgroundColor: theme.backgroundSecondary,
                    opacity: pressed ? 0.7 : 1,
                  },
                ]}
              >
                <View style={[styles.iconContainer, { backgroundColor: module.color + '20' }]}>
                  <Feather name={module.icon as any} size={32} color={module.color} />
                </View>
                <View style={styles.moduleInfo}>
                  <ThemedText type="bodyBold" style={styles.moduleName}>
                    {module.nameAr}
                  </ThemedText>
                  <ThemedText type="small" style={[styles.moduleDescription, { color: theme.textSecondary }]}>
                    {module.descriptionAr}
                  </ThemedText>
                  <ThemedText type="small" style={[styles.questionCount, { color: theme.textSecondary }]}>
                    {module.questions.length} سؤال
                  </ThemedText>
                </View>
                <Feather name="chevron-left" size={20} color={theme.textSecondary} />
              </Pressable>
            </Animated.View>
          ))}
        </View>
      </ScreenScrollView>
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
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.lg,
    gap: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  modulesContainer: {
    gap: Spacing.md,
  },
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.lg,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moduleInfo: {
    flex: 1,
    gap: Spacing.xs,
  },
  moduleName: {
    fontSize: 16,
  },
  moduleDescription: {
    fontSize: 13,
  },
  questionCount: {
    fontSize: 12,
    marginTop: Spacing.xs,
  },
});
