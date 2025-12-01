import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Pressable, FlatList, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage, generateId } from '@/utils/storage';
import { getPathById, getLevelById } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { Exercise, ExerciseProgress } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type ExerciseDetailScreenProps = {
  route: RouteProp<RootStackParamList, 'ExerciseDetail'>;
};

interface ExerciseWithProgress extends Exercise {
  index: number;
  progress?: ExerciseProgress;
}

const REPETITIONS: Record<string, number> = {
  easy: 5,
  medium: 8,
  hard: 10,
};

export default function ExerciseDetailScreen({ route }: ExerciseDetailScreenProps) {
  const { exerciseId, levelId, pathId } = route.params;
  const { theme } = useTheme();
  const { user, activeChild } = useAuth();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [exercises, setExercises] = useState<ExerciseWithProgress[]>([]);
  const [level, setLevel] = useState<any>(null);
  const [path, setPath] = useState<any>(null);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const pathData = getPathById(pathId);
    const levelData = getLevelById(pathId, levelId);
    setPath(pathData);
    setLevel(levelData);

    if (levelData) {
      const allProgress = await storage.getExerciseProgress();
      const exercisesWithProgress = (levelData.exercises || []).map((ex: Exercise, idx: number) => ({
        ...ex,
        index: idx + 1,
        progress: allProgress.find(p => p.exerciseId === ex.id),
      }));
      setExercises(exercisesWithProgress);

      const completed = new Set(
        allProgress
          .filter(p => p.completed)
          .map(p => p.exerciseId)
      );
      setCompletedExercises(completed);
    }
  };

  const handleCompleteExercise = async (exercise: ExerciseWithProgress) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    const newProgress: ExerciseProgress = {
      id: exercise.progress?.id || generateId(),
      exerciseId: exercise.id,
      childId: activeChild?.id,
      userId: user?.id || '',
      completed: true,
      score: 85 + Math.floor(Math.random() * 15),
      attempts: (exercise.progress?.attempts || 0) + 1,
      lastAttemptAt: new Date().toISOString(),
    };

    await storage.updateExerciseProgress(newProgress);
    
    setCompletedExercises(prev => new Set([...prev, exercise.id]));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const renderExerciseItem = ({ item }: { item: ExerciseWithProgress }) => {
    const isCompleted = completedExercises.has(item.id);
    const reps = REPETITIONS[item.difficulty] || 5;

    return (
      <Pressable
        onPress={() => setSelectedExerciseId(selectedExerciseId === item.id ? null : item.id)}
        style={[
          styles.exerciseCard,
          {
            backgroundColor: theme.backgroundSecondary,
            borderColor: isCompleted ? AppColors.success : 'transparent',
            borderWidth: isCompleted ? 2 : 0,
          },
        ]}
      >
        {/* Left: Number Badge */}
        <View
          style={[
            styles.numberBadge,
            { backgroundColor: isCompleted ? AppColors.success : AppColors.primary },
          ]}
        >
          {isCompleted ? (
            <Feather name="check" size={24} color="white" />
          ) : (
            <ThemedText style={styles.numberText}>{item.index}</ThemedText>
          )}
        </View>

        {/* Right: Content */}
        <View style={styles.exerciseContent}>
          <ThemedText
            type="bodyBold"
            style={{
              fontSize: 16,
              marginBottom: Spacing.xs,
              color: theme.text,
            }}
          >
            {item.word || item.letter || 'تمرين'}
          </ThemedText>

          <ThemedText
            type="small"
            style={{
              fontSize: 13,
              color: theme.textSecondary,
              marginBottom: Spacing.sm,
              lineHeight: 18,
            }}
          >
            {item.instruction}
          </ThemedText>

          {/* Expanded Details */}
          {selectedExerciseId === item.id && (
            <View style={{ marginTop: Spacing.md, paddingTop: Spacing.md, borderTopWidth: 1, borderTopColor: theme.backgroundDefault }}>
              <View style={styles.detailRow}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  عدد التكرارات:
                </ThemedText>
                <ThemedText
                  type="bodyBold"
                  style={{
                    fontSize: 14,
                    color: AppColors.primary,
                  }}
                >
                  {reps} مرات
                </ThemedText>
              </View>

              <View style={[styles.detailRow, { marginTop: Spacing.sm }]}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  مستوى الصعوبة:
                </ThemedText>
                <ThemedText
                  type="small"
                  style={{
                    fontSize: 12,
                    color: getDifficultyColor(item.difficulty),
                    fontWeight: '600',
                  }}
                >
                  {getDifficultyLabel(item.difficulty)}
                </ThemedText>
              </View>

              <View style={[styles.detailRow, { marginTop: Spacing.sm }]}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  المدة:
                </ThemedText>
                <ThemedText type="small" style={{ fontSize: 12 }}>
                  {item.duration || 30} ثانية
                </ThemedText>
              </View>

              {item.progress && (
                <View style={[styles.detailRow, { marginTop: Spacing.sm }]}>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    عدد المحاولات:
                  </ThemedText>
                  <ThemedText type="small" style={{ fontSize: 12 }}>
                    {item.progress.attempts}
                  </ThemedText>
                </View>
              )}

              {!isCompleted && (
                <Pressable
                  onPress={() => handleCompleteExercise(item)}
                  style={[
                    styles.completeButton,
                    { backgroundColor: AppColors.primary },
                  ]}
                >
                  <Feather name="play" size={16} color="white" />
                  <ThemedText
                    type="bodyBold"
                    style={{
                      color: 'white',
                      fontSize: 13,
                      marginLeft: Spacing.sm,
                    }}
                  >
                    مارس الآن
                  </ThemedText>
                </Pressable>
              )}
            </View>
          )}
        </View>

        {/* Right Arrow */}
        <View style={styles.chevron}>
          <Feather
            name={selectedExerciseId === item.id ? 'chevron-up' : 'chevron-down'}
            size={20}
            color={theme.textSecondary}
          />
        </View>
      </Pressable>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={{ paddingBottom: Spacing.xl * 2 }}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + Spacing.lg, paddingHorizontal: Spacing.lg }]}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
            <Feather name="arrow-right" size={24} color={theme.text} />
          </Pressable>
          <View style={{ flex: 1, marginHorizontal: Spacing.md }}>
            <ThemedText type="h2" style={{ fontSize: 20 }}>
              {level?.nameAr || 'التمارين'}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>
              {exercises.length} تمرين متوفر
            </ThemedText>
          </View>
          {path && (
            <View
              style={[
                styles.pathBadge,
                { backgroundColor: path.color + '20' },
              ]}
            >
              <Feather name="check-circle" size={20} color={path.color} />
            </View>
          )}
        </View>

        {/* Stats Bar */}
        <View style={[styles.statsBar, { backgroundColor: theme.backgroundSecondary, marginHorizontal: Spacing.lg, marginTop: Spacing.lg }]}>
          <View style={styles.statItem}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              المكتملة
            </ThemedText>
            <ThemedText
              type="bodyBold"
              style={{
                fontSize: 18,
                color: AppColors.success,
                marginTop: Spacing.xs,
              }}
            >
              {completedExercises.size}
            </ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              المتبقية
            </ThemedText>
            <ThemedText
              type="bodyBold"
              style={{
                fontSize: 18,
                color: AppColors.accent,
                marginTop: Spacing.xs,
              }}
            >
              {exercises.length - completedExercises.size}
            </ThemedText>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              النسبة المئوية
            </ThemedText>
            <ThemedText
              type="bodyBold"
              style={{
                fontSize: 18,
                color: AppColors.secondary,
                marginTop: Spacing.xs,
              }}
            >
              {exercises.length > 0
                ? Math.round((completedExercises.size / exercises.length) * 100)
                : 0}
              %
            </ThemedText>
          </View>
        </View>

        {/* Exercises List */}
        <View style={{ marginHorizontal: Spacing.lg, marginTop: Spacing.lg }}>
          <FlatList
            data={exercises}
            renderItem={renderExerciseItem}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
            ListEmptyComponent={
              <ThemedText type="body" style={{ color: theme.textSecondary, textAlign: 'center', marginTop: Spacing.lg }}>
                لا توجد تمارين متوفرة
              </ThemedText>
            }
          />
        </View>
      </ScreenScrollView>
    </ThemedView>
  );
}

function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'easy':
      return AppColors.success;
    case 'medium':
      return AppColors.accent;
    case 'hard':
      return AppColors.primary;
    default:
      return AppColors.secondary;
  }
}

function getDifficultyLabel(difficulty: string): string {
  switch (difficulty) {
    case 'easy':
      return 'سهل';
    case 'medium':
      return 'متوسط';
    case 'hard':
      return 'صعب';
    default:
      return 'عام';
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingBottom: Spacing.lg,
  },
  backButton: {
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  pathBadge: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsBar: {
    flexDirection: 'row',
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    justifyContent: 'space-around',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E0E0E0',
    marginHorizontal: Spacing.md,
  },
  exerciseCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  numberBadge: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  numberText: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  exerciseContent: {
    flex: 1,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  completeButton: {
    flexDirection: 'row',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
  chevron: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 24,
  },
});
