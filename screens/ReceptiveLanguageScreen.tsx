import React, { useState } from 'react';
import { View, Pressable, StyleSheet, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';

const { width } = Dimensions.get('window');
const BUTTON_WIDTH = (width - Spacing.lg * 2 - Spacing.md) / 2;

const TEST_ITEMS = [
  {
    id: '1',
    question: 'Point to: Book',
    options: [
      { id: 'a', text: 'Book', isCorrect: true },
      { id: 'b', text: 'Pen', isCorrect: false },
      { id: 'c', text: 'Table', isCorrect: false },
      { id: 'd', text: 'Chair', isCorrect: false },
    ]
  },
  {
    id: '2',
    question: 'Point to: Apple',
    options: [
      { id: 'a', text: 'Juice', isCorrect: false },
      { id: 'b', text: 'Apple', isCorrect: true },
      { id: 'c', text: 'Bread', isCorrect: false },
      { id: 'd', text: 'Banana', isCorrect: false },
    ]
  },
  {
    id: '3',
    question: 'Point to: Lion',
    options: [
      { id: 'a', text: 'Monkey', isCorrect: false },
      { id: 'b', text: 'Lion', isCorrect: true },
      { id: 'c', text: 'Elephant', isCorrect: false },
      { id: 'd', text: 'Parrot', isCorrect: false },
    ]
  },
  {
    id: '4',
    question: 'Point to: Nose',
    options: [
      { id: 'a', text: 'Eye', isCorrect: false },
      { id: 'b', text: 'Nose', isCorrect: true },
      { id: 'c', text: 'Ear', isCorrect: false },
      { id: 'd', text: 'Mouth', isCorrect: false },
    ]
  },
  {
    id: '5',
    question: 'Point to: Sun',
    options: [
      { id: 'a', text: 'Moon', isCorrect: false },
      { id: 'b', text: 'Star', isCorrect: false },
      { id: 'c', text: 'Sun', isCorrect: true },
      { id: 'd', text: 'Cloud', isCorrect: false },
    ]
  },
  {
    id: '6',
    question: 'Point to: Running',
    options: [
      { id: 'a', text: 'Sitting', isCorrect: false },
      { id: 'b', text: 'Running', isCorrect: true },
      { id: 'c', text: 'Sleeping', isCorrect: false },
      { id: 'd', text: 'Eating', isCorrect: false },
    ]
  },
];

interface Response {
  itemId: string;
  selectedId: string;
  isCorrect: boolean;
}

export default function ReceptiveLanguageScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { theme } = useTheme();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Response[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  const currentItem = TEST_ITEMS[currentIndex];
  const total = TEST_ITEMS.length;
  const progress = ((currentIndex + 1) / total) * 100;
  const correct = responses.filter(r => r.isCorrect).length;

  const handleSelect = (optionId: string, isCorrect: boolean) => {
    setSelectedId(optionId);
    setShowResult(true);
    
    setTimeout(() => {
      const newResponse: Response = {
        itemId: currentItem.id,
        selectedId: optionId,
        isCorrect,
      };
      setResponses([...responses, newResponse]);
      
      if (currentIndex < total - 1) {
        setTimeout(() => {
          setCurrentIndex(currentIndex + 1);
          setSelectedId(null);
          setShowResult(false);
        }, 1500);
      } else {
        setTimeout(() => {
          navigation.navigate('AssessmentResult' as any, {
            resultId: `receptive_${Date.now()}`,
            moduleId: 'language_receptive',
            rawScore: correct,
            totalItems: total,
            percentage: (correct / total) * 100,
          } as any);
        }, 1500);
      }
    }, 500);
  };

  return (
    <ScreenScrollView insets={insets} theme={theme}>
      <View style={styles.container}>
        <View style={[styles.header, { backgroundColor: AppColors.primary + '20' }]}>
          <ThemedText style={styles.headerTitle}>Language Receptive</ThemedText>
          <ThemedText style={styles.progress}>
            Item {currentIndex + 1} of {total}
          </ThemedText>
        </View>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: AppColors.primary },
            ]}
          />
        </View>

        <Animated.View entering={FadeInUp} style={styles.questionCard}>
          <ThemedText style={styles.question}>{currentItem.question}</ThemedText>
        </Animated.View>

        <View style={styles.optionsGrid}>
          {currentItem.options.map((option) => (
            <Pressable
              key={option.id}
              onPress={() => handleSelect(option.id, option.isCorrect)}
              disabled={showResult}
              style={[
                styles.option,
                {
                  backgroundColor: AppColors.surface,
                  borderColor:
                    selectedId === option.id
                      ? option.isCorrect
                        ? AppColors.success
                        : AppColors.error
                      : 'transparent',
                  opacity: showResult && selectedId !== option.id ? 0.5 : 1,
                },
              ]}
            >
              {showResult && selectedId === option.id && (
                <Feather
                  name={option.isCorrect ? 'check-circle' : 'x-circle'}
                  size={24}
                  color={option.isCorrect ? AppColors.success : AppColors.error}
                  style={styles.icon}
                />
              )}
              <ThemedText style={styles.optionText}>{option.text}</ThemedText>
            </Pressable>
          ))}
        </View>

        <View style={styles.scoreBoard}>
          <ThemedText style={styles.score}>
            Correct: {correct}/{total}
          </ThemedText>
        </View>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.lg,
  },
  header: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
  },
  progress: {
    fontSize: 14,
    opacity: 0.7,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: BorderRadius.full,
  },
  questionCard: {
    backgroundColor: 'rgba(0,0,0,0.05)',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  question: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    justifyContent: 'space-between',
  },
  option: {
    width: BUTTON_WIDTH,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  icon: {
    marginBottom: Spacing.sm,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  scoreBoard: {
    padding: Spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  score: {
    fontSize: 16,
    fontWeight: '600',
  },
});
