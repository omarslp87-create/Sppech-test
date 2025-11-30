import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Pressable, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage } from '@/utils/storage';
import { THERAPY_PATHS, getPathById } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { TherapyPath, TherapyLevel, Exercise, LevelProgress, ExerciseProgress } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ExercisesScreen() {
  const { theme } = useTheme();
  const { activeChild, user } = useAuth();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const [selectedPath, setSelectedPath] = useState<TherapyPath | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<TherapyLevel | null>(null);
  const [exerciseProgress, setExerciseProgress] = useState<ExerciseProgress[]>([]);
  const [levelProgress, setLevelProgress] = useState<LevelProgress[]>([]);

  useEffect(() => {
    const pathId = activeChild?.currentPathId || 'articulation';
    const path = getPathById(pathId) || THERAPY_PATHS[0];
    setSelectedPath(path);
    if (path.levels.length > 0) {
      setSelectedLevel(path.levels[0]);
    }
    loadProgress();
  }, [activeChild]);

  const loadProgress = async () => {
    const exProgress = await storage.getExerciseProgress();
    const lvlProgress = await storage.getLevelProgress();
    setExerciseProgress(exProgress);
    setLevelProgress(lvlProgress);
  };

  const getExerciseStatus = (exerciseId: string): 'completed' | 'in_progress' | 'locked' => {
    const progress = exerciseProgress.find(p => p.exerciseId === exerciseId);
    if (progress?.completed) return 'completed';
    if (progress) return 'in_progress';
    return 'locked';
  };

  const handleExercisePress = (exercise: Exercise) => {
    if (!selectedPath || !selectedLevel) return;
    navigation.navigate('ExerciseDetail', {
      exerciseId: exercise.id,
      levelId: selectedLevel.id,
      pathId: selectedPath.id,
    });
  };

  const renderExercise = ({ item, index }: { item: Exercise; index: number }) => {
    const status = getExerciseStatus(item.id);
    const progress = exerciseProgress.find(p => p.exerciseId === item.id);
    
    return (
      <Pressable
        style={[
          styles.exerciseCard,
          { backgroundColor: theme.backgroundDefault },
          status === 'completed' && styles.exerciseCompleted,
        ]}
        onPress={() => handleExercisePress(item)}
      >
        <View style={styles.exerciseHeader}>
          <View
            style={[
              styles.exerciseNumber,
              {
                backgroundColor:
                  status === 'completed'
                    ? AppColors.success
                    : status === 'in_progress'
                    ? AppColors.primary
                    : theme.backgroundSecondary,
              },
            ]}
          >
            {status === 'completed' ? (
              <Feather name="check" size={20} color="#FFFFFF" />
            ) : (
              <ThemedText
                type="bodyBold"
                style={{
                  color: status === 'in_progress' ? '#FFFFFF' : theme.textSecondary,
                }}
              >
                {index + 1}
              </ThemedText>
            )}
          </View>
          <View style={styles.exerciseInfo}>
            {item.letter && (
              <ThemedText type="h2" style={styles.letterText}>
                {item.letter}
              </ThemedText>
            )}
            {item.word && (
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                {item.word}
              </ThemedText>
            )}
          </View>
          <View style={styles.exerciseMeta}>
            <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(item.difficulty) + '20' }]}>
              <ThemedText type="small" style={{ color: getDifficultyColor(item.difficulty) }}>
                {getDifficultyLabel(item.difficulty)}
              </ThemedText>
            </View>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {item.duration} ثانية
            </ThemedText>
          </View>
        </View>
        <ThemedText type="small" style={[styles.instruction, { color: theme.textSecondary }]}>
          {item.instruction}
        </ThemedText>
        {progress && progress.attempts > 0 && (
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progress.score}%`, backgroundColor: AppColors.success },
                ]}
              />
            </View>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              النتيجة: {progress.score}%
            </ThemedText>
          </View>
        )}
      </Pressable>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <ThemedText type="h2">التمارين</ThemedText>
      </View>

      <View style={styles.pathsContainer}>
        <FlatList
          data={THERAPY_PATHS}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pathsList}
          renderItem={({ item }) => (
            <Pressable
              style={[
                styles.pathTab,
                {
                  backgroundColor:
                    selectedPath?.id === item.id ? item.color : theme.backgroundDefault,
                  borderColor: item.color,
                },
              ]}
              onPress={() => {
                setSelectedPath(item);
                if (item.levels.length > 0) {
                  setSelectedLevel(item.levels[0]);
                }
              }}
            >
              <Feather
                name={item.icon as any}
                size={20}
                color={selectedPath?.id === item.id ? '#FFFFFF' : item.color}
              />
              <ThemedText
                type="small"
                style={{
                  color: selectedPath?.id === item.id ? '#FFFFFF' : theme.text,
                  fontWeight: '600',
                }}
              >
                {item.nameAr}
              </ThemedText>
            </Pressable>
          )}
          keyExtractor={(item) => item.id}
        />
      </View>

      {selectedPath && (
        <View style={styles.levelsContainer}>
          <FlatList
            data={selectedPath.levels}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.levelsList}
            renderItem={({ item }) => (
              <Pressable
                style={[
                  styles.levelTab,
                  {
                    backgroundColor:
                      selectedLevel?.id === item.id
                        ? selectedPath.color + '20'
                        : 'transparent',
                    borderColor:
                      selectedLevel?.id === item.id ? selectedPath.color : theme.border,
                  },
                ]}
                onPress={() => setSelectedLevel(item)}
              >
                <ThemedText
                  type="body"
                  style={{
                    color: selectedLevel?.id === item.id ? selectedPath.color : theme.text,
                    fontWeight: selectedLevel?.id === item.id ? '600' : '400',
                  }}
                >
                  المستوى {item.level}
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  {item.nameAr}
                </ThemedText>
              </Pressable>
            )}
            keyExtractor={(item) => item.id}
          />
        </View>
      )}

      {selectedLevel && (
        <FlatList
          data={selectedLevel.exercises}
          renderItem={renderExercise}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.exercisesList}
          showsVerticalScrollIndicator={false}
        />
      )}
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
      return AppColors.error;
    default:
      return AppColors.primary;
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
      return difficulty;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    alignItems: 'flex-end',
  },
  pathsContainer: {
    marginBottom: Spacing.md,
  },
  pathsList: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  pathTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    gap: Spacing.sm,
  },
  levelsContainer: {
    marginBottom: Spacing.md,
  },
  levelsList: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  levelTab: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    minWidth: 100,
  },
  exercisesList: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 100,
    gap: Spacing.md,
  },
  exerciseCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  exerciseCompleted: {
    opacity: 0.8,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  exerciseNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  exerciseInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  letterText: {
    fontSize: 32,
    lineHeight: 40,
  },
  exerciseMeta: {
    alignItems: 'flex-end',
    gap: Spacing.xs,
  },
  difficultyBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  instruction: {
    textAlign: 'right',
  },
  progressContainer: {
    marginTop: Spacing.md,
    gap: Spacing.xs,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
});
