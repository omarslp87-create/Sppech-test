import React, { useState, useEffect } from 'react';
import { View, ScrollView, Pressable, StyleSheet, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface AssessmentQuestion {
  id: string;
  question: string;
  options: { id: string; text: string; score: number }[];
}

interface Props {
  moduleId: string;
  questions: AssessmentQuestion[];
  onComplete: (scores: number[]) => void;
}

export default function AssessmentScreenWithImages({
  moduleId,
  questions,
  onComplete,
}: Props) {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<number[]>([]);
  
  const currentQuestion = questions[currentIndex];
  const progress = Math.round((currentIndex / questions.length) * 100);

  const handleSelectOption = (score: number) => {
    const newResponses = [...responses, score];
    setResponses(newResponses);
    
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete(newResponses);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setResponses(responses.slice(0, -1));
    }
  };

  return (
    <ThemedView style={styles.container}>
      {/* Header with Progress */}
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg, backgroundColor: theme.backgroundSecondary }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.md }}>
          <Pressable onPress={() => navigation.goBack()}>
            <Feather name="arrow-right" size={24} color={theme.text} />
          </Pressable>
          <View style={{ flex: 1, marginHorizontal: Spacing.lg }}>
            <ThemedText type="bodyBold" style={{ fontSize: 16 }}>
              تقييم {moduleId}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>
              السؤال {currentIndex + 1} من {questions.length}
            </ThemedText>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={[styles.progressContainer, { backgroundColor: theme.backgroundDefault }]}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${progress}%`,
                backgroundColor: AppColors.primary,
              },
            ]}
          />
        </View>
        <ThemedText type="small" style={{ color: theme.textSecondary, textAlign: 'center', marginTop: Spacing.sm }}>
          {progress}% مكتمل
        </ThemedText>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: Spacing.lg }}>
        {/* Question */}
        <View style={{ marginBottom: Spacing.lg }}>
          <ThemedText type="h2" style={{ fontSize: 20, lineHeight: 28 }}>
            {currentQuestion.question}
          </ThemedText>
        </View>

        {/* Options - Each shows a visual representation */}
        <View style={{ gap: Spacing.md }}>
          {currentQuestion.options.map((option, index) => (
            <Pressable
              key={option.id}
              onPress={() => handleSelectOption(option.score)}
              style={[
                styles.optionCard,
                {
                  backgroundColor: theme.backgroundSecondary,
                  borderColor: theme.backgroundDefault,
                  borderWidth: 2,
                },
              ]}
            >
              {/* Colored Badge with Option Letter */}
              <View
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: BorderRadius.lg,
                  backgroundColor: [AppColors.primary, AppColors.secondary, AppColors.accent, '#95E1D3'][index % 4],
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: Spacing.md,
                }}
              >
                <ThemedText
                  type="bodyBold"
                  style={{
                    fontSize: 24,
                    color: 'white',
                    fontWeight: '700',
                  }}
                >
                  {String.fromCharCode(65 + index)}
                </ThemedText>
              </View>

              {/* Option Text */}
              <ThemedText
                type="bodyBold"
                style={{
                  fontSize: 14,
                  textAlign: 'center',
                  lineHeight: 20,
                }}
              >
                {option.text}
              </ThemedText>

              {/* Tap Indicator */}
              <View style={{ marginTop: Spacing.md, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                <Feather name="mouse-pointer" size={14} color={theme.textSecondary} />
                <ThemedText type="small" style={{ color: theme.textSecondary, marginLeft: Spacing.xs }}>
                  اضغط للاختيار
                </ThemedText>
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      {/* Navigation Buttons */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg, backgroundColor: theme.backgroundSecondary }]}>
        <View style={{ flexDirection: 'row', gap: Spacing.md }}>
          <Pressable
            onPress={handlePrevious}
            disabled={currentIndex === 0}
            style={[
              styles.button,
              {
                backgroundColor: currentIndex === 0 ? theme.backgroundDefault : AppColors.secondary,
                flex: 1,
              },
            ]}
          >
            <Feather name="arrow-left" size={20} color={currentIndex === 0 ? theme.textSecondary : 'white'} />
            <ThemedText
              type="bodyBold"
              style={{
                color: currentIndex === 0 ? theme.textSecondary : 'white',
                marginLeft: Spacing.sm,
                fontSize: 14,
              }}
            >
              السابق
            </ThemedText>
          </Pressable>

          <ThemedText
            type="small"
            style={{
              flex: 1,
              textAlign: 'center',
              color: theme.textSecondary,
              fontSize: 12,
            }}
          >
            استخدم الخيارات أعلاه
          </ThemedText>
        </View>
      </View>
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
  },
  progressContainer: {
    height: 8,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: BorderRadius.lg,
  },
  optionCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
});
