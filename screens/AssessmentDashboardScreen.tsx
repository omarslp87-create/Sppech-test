import React from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTheme } from '@/hooks/useTheme';
import { AppColors, Spacing, BorderRadius } from '@/constants/theme';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ASSESSMENT_MODULES } from '@/data/assessmentQuestions';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function AssessmentDashboardScreen() {
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const handleSelectAssessment = (assessmentId: string) => {
    // Navigate to Receptive Language screen for now (demo)
    if (assessmentId === 'language_receptive') {
      navigation.navigate('ReceptiveLanguage' as any);
    } else {
      navigation.navigate('Assessment', { assessmentType: assessmentId as any });
    }
  };

  const renderAssessmentCard = ({ item }: { item: any }) => (
    <Pressable
      onPress={() => handleSelectAssessment(item.id)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.backgroundSecondary,
          opacity: pressed ? 0.7 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
        <Feather name={item.icon as any} size={32} color="#FFFFFF" />
      </View>
      <View style={styles.cardContent}>
        <ThemedText style={styles.cardTitle}>{item.nameAr}</ThemedText>
        <ThemedText style={styles.cardDescription}>{item.descriptionAr}</ThemedText>
        <View style={styles.cardFooter}>
          <ThemedText style={[styles.cardCount, { color: item.color }]}>
            {item.questions.length} أسئلة
          </ThemedText>
          <Feather name="chevron-left" size={20} color={item.color} />
        </View>
      </View>
    </Pressable>
  );

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={{ paddingBottom: insets.bottom + Spacing.xl }}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
          <View style={[styles.headerBadge, { backgroundColor: AppColors.primary + '20' }]}>
            <Feather name="clipboard" size={20} color={AppColors.primary} />
          </View>
          <ThemedText style={styles.headerTitle}>التقييمات الشاملة</ThemedText>
          <ThemedText style={styles.headerSubtitle}>
            اختر من بين 8 تقييمات معيارية لقياس مهارات النطق والسمع واللغة
          </ThemedText>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText style={styles.statValue}>8</ThemedText>
            <ThemedText style={styles.statLabel}>تقييمات</ThemedText>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText style={styles.statValue}>96</ThemedText>
            <ThemedText style={styles.statLabel}>سؤال</ThemedText>
          </View>
          <View style={[styles.statCard, { backgroundColor: theme.backgroundSecondary }]}>
            <ThemedText style={styles.statValue}>معياري</ThemedText>
            <ThemedText style={styles.statLabel}>مصادق</ThemedText>
          </View>
        </View>

        {/* Category Labels */}
        <View style={styles.categorySection}>
          <ThemedText style={styles.categoryLabel}>أختر التقييم:</ThemedText>
        </View>

        {/* Assessments List */}
        <FlatList
          data={ASSESSMENT_MODULES}
          renderItem={renderAssessmentCard}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          contentContainerStyle={styles.listContent}
          ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
        />

        {/* Footer Info */}
        <View style={[styles.infoBox, { backgroundColor: AppColors.primary + '10' }]}>
          <Feather name="info" size={20} color={AppColors.primary} />
          <ThemedText style={[styles.infoText, { color: AppColors.primary }]}>
            كل تقييم يستخدم منهجية سريرية معيارية معتمدة من أخصائيي النطق واللغة
          </ThemedText>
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
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  headerBadge: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.7,
    textAlign: 'center',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  statCard: {
    flex: 1,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  statLabel: {
    fontSize: 11,
    opacity: 0.7,
  },
  categorySection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '600',
    opacity: 0.8,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.lg,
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
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardCount: {
    fontSize: 12,
    fontWeight: '500',
  },
  infoBox: {
    marginHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
});
