import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Pressable, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import { AppColors, Spacing } from '@/constants/theme';
import ThemedText from '@/components/ThemedText';
import ThemedView from '@/components/ThemedView';
import { ASSESSMENT_MODULES } from '@/data/assessmentQuestions';
import type { RootStackScreenProps } from '@/navigation/RootNavigator';

export default function AssessmentDashboardScreen({
  navigation,
}: RootStackScreenProps<'AssessmentDashboard'>) {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  const handleSelectAssessment = (assessmentId: string) => {
    const module = ASSESSMENT_MODULES.find(m => m.id === assessmentId);
    if (module) {
      navigation.navigate('Assessment', { assessmentType: assessmentId as any });
    }
  };

  const renderAssessmentCard = ({ item }: any) => (
    <Pressable
      onPress={() => handleSelectAssessment(item.id)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundSecondary,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <Feather
          name={item.icon as any}
          size={32}
          color="#FFFFFF"
        />
      </View>
      <View style={styles.cardContent}>
        <ThemedText style={styles.cardTitle}>{item.nameAr}</ThemedText>
        <ThemedText style={styles.cardDescription}>{item.descriptionAr}</ThemedText>
        <ThemedText style={[styles.cardSubtext, { color: item.color }]}>
          {item.questions.length} أسئلة
        </ThemedText>
      </View>
      <Feather name="chevron-left" size={24} color={item.color} />
    </Pressable>
  );

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>اختر التقييم</ThemedText>
        <ThemedText style={styles.headerSubtitle}>
          اختر وحدة التقييم المراد بدء تطبيقها
        </ThemedText>
      </View>

      {/* Assessments Grid */}
      <FlatList
        data={ASSESSMENT_MODULES}
        renderItem={renderAssessmentCard}
        keyExtractor={(item) => item.id}
        scrollEnabled={true}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + Spacing.xl },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    paddingVertical: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  listContent: {
    paddingTop: Spacing.sm,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.lg,
    marginBottom: Spacing.md,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  cardDescription: {
    fontSize: 13,
    opacity: 0.7,
    marginBottom: Spacing.xs,
  },
  cardSubtext: {
    fontSize: 12,
    fontWeight: '500',
  },
});
