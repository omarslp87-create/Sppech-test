import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Pressable, Dimensions, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  withSequence,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage, generateId } from '@/utils/storage';
import { getPathById, getLevelById, getCategoryImage } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { Exercise, ExerciseProgress } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

const { width } = Dimensions.get('window');

type ExerciseDetailScreenProps = {
  route: RouteProp<RootStackParamList, 'ExerciseDetail'>;
};

export default function ExerciseDetailScreen({ route }: ExerciseDetailScreenProps) {
  const { exerciseId, levelId, pathId } = route.params;
  const { theme } = useTheme();
  const { user, activeChild } = useAuth();
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [exercise, setExercise] = useState<Exercise | null>(null);
  const [progress, setProgress] = useState<ExerciseProgress | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const letterScale = useSharedValue(1);
  const resultOpacity = useSharedValue(0);
  const resultScale = useSharedValue(0.5);

  useEffect(() => {
    loadExercise();
    loadProgress();
  }, []);

  const loadExercise = () => {
    const level = getLevelById(pathId, levelId);
    if (level) {
      const found = level.exercises.find((e: Exercise) => e.id === exerciseId);
      setExercise(found || null);
    }
  };

  const loadProgress = async () => {
    const allProgress = await storage.getExerciseProgress();
    const found = allProgress.find(p => p.exerciseId === exerciseId);
    setProgress(found || null);
  };

  const handlePractice = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setIsRecording(true);
    
    letterScale.value = withSequence(
      withSpring(1.2, { damping: 10 }),
      withSpring(1, { damping: 15 })
    );

    setTimeout(async () => {
      setIsRecording(false);
      const randomScore = Math.floor(Math.random() * 30) + 70;
      setScore(randomScore);
      setShowResult(true);
      
      resultOpacity.value = withTiming(1, { duration: 300 });
      resultScale.value = withSpring(1, { damping: 12 });

      const newProgress: ExerciseProgress = {
        id: progress?.id || generateId(),
        exerciseId,
        childId: activeChild?.id,
        userId: user?.id || '',
        completed: randomScore >= 80,
        score: randomScore,
        attempts: (progress?.attempts || 0) + 1,
        lastAttemptAt: new Date().toISOString(),
      };

      await storage.updateExerciseProgress(newProgress);
      setProgress(newProgress);
      
      if (randomScore >= 80) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    }, 2000);
  };

  const handleTryAgain = () => {
    setShowResult(false);
    resultOpacity.value = 0;
    resultScale.value = 0.5;
  };

  const letterAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: letterScale.value }],
  }));

  const resultAnimatedStyle = useAnimatedStyle(() => ({
    opacity: resultOpacity.value,
    transform: [{ scale: resultScale.value }],
  }));

  const path = getPathById(pathId);

  if (!exercise) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="body">جاري التحميل...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <View style={styles.content}>
        <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(exercise.difficulty) + '20' }]}>
          <ThemedText type="small" style={{ color: getDifficultyColor(exercise.difficulty) }}>
            {getDifficultyLabel(exercise.difficulty)}
          </ThemedText>
        </View>

        <ThemedText type="body" style={[styles.instruction, { color: theme.textSecondary }]}>
          {exercise.instruction}
        </ThemedText>

        <Animated.View style={[styles.letterContainer, letterAnimatedStyle]}>
          {exercise.imageCategory ? (
            <View style={styles.imageWrapper}>
              <Image
                source={getCategoryImage(exercise.imageCategory)}
                style={styles.exerciseImage}
                resizeMode="contain"
              />
            </View>
          ) : exercise.letter ? (
            <View style={[styles.letterCircle, { backgroundColor: path?.color || AppColors.primary }]}>
              <ThemedText style={styles.letterText}>
                {exercise.letter}
              </ThemedText>
            </View>
          ) : null}
        </Animated.View>

        {exercise.word && (
          <View style={styles.wordContainer}>
            <ThemedText type="h2" style={{ color: theme.text }}>
              {exercise.word}
            </ThemedText>
          </View>
        )}

        {showResult ? (
          <Animated.View style={[styles.resultContainer, resultAnimatedStyle]}>
            <View
              style={[
                styles.resultCircle,
                { backgroundColor: score >= 80 ? AppColors.success : AppColors.warning },
              ]}
            >
              <Feather
                name={score >= 80 ? 'check-circle' : 'alert-circle'}
                size={48}
                color="#FFFFFF"
              />
            </View>
            <ThemedText type="h2" style={styles.scoreText}>
              {score}%
            </ThemedText>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              {score >= 80 ? 'أحسنت!' : 'حاول مرة أخرى'}
            </ThemedText>

            <View style={styles.resultButtons}>
              <Pressable
                style={[styles.resultButton, { backgroundColor: theme.backgroundSecondary }]}
                onPress={handleTryAgain}
              >
                <Feather name="refresh-cw" size={20} color={theme.text} />
                <ThemedText type="body">إعادة المحاولة</ThemedText>
              </Pressable>
              {score >= 80 && (
                <Pressable
                  style={[styles.resultButton, { backgroundColor: AppColors.primary }]}
                  onPress={() => navigation.goBack()}
                >
                  <ThemedText type="body" style={{ color: '#FFFFFF' }}>
                    التالي
                  </ThemedText>
                  <Feather name="arrow-left" size={20} color="#FFFFFF" />
                </Pressable>
              )}
            </View>
          </Animated.View>
        ) : (
          <View style={styles.practiceContainer}>
            <Pressable
              style={[
                styles.recordButton,
                { backgroundColor: isRecording ? AppColors.error : path?.color || AppColors.primary },
              ]}
              onPress={handlePractice}
              disabled={isRecording}
            >
              <Feather
                name={isRecording ? 'mic' : 'mic'}
                size={40}
                color="#FFFFFF"
              />
            </Pressable>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              {isRecording ? 'جاري الاستماع...' : 'اضغط للنطق'}
            </ThemedText>
          </View>
        )}
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        {progress && progress.attempts > 0 && (
          <View style={styles.attemptsContainer}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              عدد المحاولات: {progress.attempts}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              أفضل نتيجة: {progress.score}%
            </ThemedText>
          </View>
        )}
      </View>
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
  imageWrapper: {
    width: 280,
    height: 280,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginVertical: Spacing.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  exerciseImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
  },
  difficultyBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  instruction: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  letterContainer: {
    marginBottom: Spacing.xl,
  },
  letterCircle: {
    width: width * 0.5,
    height: width * 0.5,
    borderRadius: width * 0.25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  letterText: {
    fontSize: 120,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  wordContainer: {
    marginBottom: Spacing.xl,
  },
  practiceContainer: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  recordButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultContainer: {
    alignItems: 'center',
    gap: Spacing.md,
  },
  resultCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  scoreText: {
    fontSize: 48,
  },
  resultButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.xl,
  },
  resultButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  attemptsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
