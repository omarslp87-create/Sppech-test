import React, { useState, useEffect } from 'react';
import { View, ScrollView, Pressable, StyleSheet, FlatList, Image, ActivityIndicator } from 'react-native';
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
  options: { id: string; text: string; score: number; imageUrl?: string }[];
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

  // Get image source URL from attached assets
  const getImageSource = (imageUrl?: string) => {
    if (!imageUrl) return null;
    return `https://replit.com/${imageUrl}`;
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
              {moduleId}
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

        {/* Options - OWLS-II Format: Each option has distinct image */}
        <View style={{ gap: Spacing.md }}>
          {currentQuestion.options.map((option, index) => (
            <Pressable
              key={option.id}
              onPress={() => handleSelectOption(option.score)}
              style={[
                styles.optionCard,
                {
                  backgroundColor: theme.backgroundSecondary,
                  borderColor: [AppColors.primary, AppColors.secondary, AppColors.accent, '#95E1D3'][index % 4],
                  borderWidth: 3,
                },
              ]}
            >
              {/* Image Display Area */}
              {option.imageUrl ? (
                <Image
                  source={{ uri: option.imageUrl }}
                  style={styles.optionImage}
                  resizeMode="contain"
                />
              ) : (
                <View style={[styles.optionImagePlaceholder, { backgroundColor: theme.backgroundDefault }]}>
                  <Feather name="image" size={40} color={theme.textSecondary} />
                </View>
              )}

              {/* Option Letter Badge */}
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 24,
                  backgroundColor: [AppColors.primary, AppColors.secondary, AppColors.accent, '#95E1D3'][index % 4],
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: Spacing.md,
                  marginBottom: Spacing.sm,
                }}
              >
                <ThemedText
                  type="bodyBold"
                  style={{
                    fontSize: 20,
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
                  fontSize: 13,
                  textAlign: 'center',
                  lineHeight: 18,
                  marginHorizontal: Spacing.md,
                }}
              >
                {option.text}
              </ThemedText>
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

          <Pressable
            onPress={() => handleSelectOption(currentQuestion.options[0]?.score || 0)}
            style={[
              styles.button,
              {
                backgroundColor: AppColors.primary,
                flex: 1,
              },
            ]}
          >
            <Feather name="arrow-right" size={20} color="white" />
            <ThemedText
              type="bodyBold"
              style={{
                color: 'white',
                marginLeft: Spacing.sm,
                fontSize: 14,
              }}
            >
              {currentIndex === questions.length - 1 ? 'إنهاء' : 'التالي'}
            </ThemedText>
          </Pressable>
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
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  optionCard: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionImage: {
    width: 140,
    height: 140,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  optionImagePlaceholder: {
    width: 140,
    height: 140,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
