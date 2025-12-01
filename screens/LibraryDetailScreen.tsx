import React, { useState } from 'react';
import { StyleSheet, View, Pressable, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { LIBRARY_EXERCISES, LIBRARY_ARTICLES, LIBRARY_VIDEOS } from '@/data/libraryMaterials';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface RouteParams {
  item: any;
  libraryType: string;
}

export default function LibraryDetailScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const route = useRoute();
  const { item, libraryType } = (route.params as RouteParams) || {};
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!item) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>محتوى غير متوفر</ThemedText>
      </ThemedView>
    );
  }

  let materials: any[] = [];
  if (libraryType === 'exercises') {
    const category = LIBRARY_EXERCISES.find((cat: any) => cat.id === item.id);
    materials = category?.materials || [];
  } else if (libraryType === 'articles') {
    const category = LIBRARY_ARTICLES.find((cat: any) => cat.id === item.id);
    materials = category?.materials || [];
  } else if (libraryType === 'videos') {
    const category = LIBRARY_VIDEOS.find((cat: any) => cat.id === item.id);
    materials = category?.materials || [];
  }

  const renderMaterialItem = ({ item: material, index }: { item: any; index: number }) => {
    const isExpanded = expandedId === material.id;
    const hasModeling = material.modelingInstructions && material.modelingInstructions.length > 0;

    return (
      <Pressable
        onPress={() => setExpandedId(isExpanded ? null : material.id)}
        style={[
          styles.materialCard,
          {
            backgroundColor: theme.backgroundSecondary,
            borderColor: isExpanded ? AppColors.primary : 'transparent',
            borderWidth: isExpanded ? 2 : 0,
          },
        ]}
      >
        {/* Left: Number Badge */}
        <View
          style={[
            styles.badge,
            { backgroundColor: AppColors.primary },
          ]}
        >
          <ThemedText style={styles.badgeText}>{index + 1}</ThemedText>
        </View>

        {/* Center: Content */}
        <View style={{ flex: 1 }}>
          <ThemedText
            type="bodyBold"
            style={{
              fontSize: 16,
              marginBottom: Spacing.xs,
              color: theme.text,
            }}
          >
            {material.titleAr}
          </ThemedText>

          <ThemedText
            type="small"
            style={{
              fontSize: 13,
              color: theme.textSecondary,
              lineHeight: 18,
            }}
          >
            {material.descAr}
          </ThemedText>

          {/* Expanded Modeling Section */}
          {isExpanded && hasModeling && (
            <View style={{ marginTop: Spacing.lg, paddingTop: Spacing.lg, borderTopWidth: 1, borderTopColor: theme.backgroundDefault }}>
              {/* Modeling Instructions */}
              <View style={{ marginBottom: Spacing.md }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm }}>
                  <Feather name="play-circle" size={16} color={AppColors.primary} />
                  <ThemedText
                    type="bodyBold"
                    style={{
                      fontSize: 14,
                      marginLeft: Spacing.sm,
                      color: theme.text,
                    }}
                  >
                    خطوات النمذجة
                  </ThemedText>
                </View>
                {material.modelingInstructions.map((instruction: string, idx: number) => (
                  <View key={idx} style={{ flexDirection: 'row', marginBottom: Spacing.sm, alignItems: 'flex-start' }}>
                    <View
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: BorderRadius.md,
                        backgroundColor: AppColors.primary + '20',
                        justifyContent: 'center',
                        alignItems: 'center',
                        marginRight: Spacing.sm,
                        flexShrink: 0,
                      }}
                    >
                      <ThemedText
                        type="small"
                        style={{
                          fontSize: 12,
                          color: AppColors.primary,
                          fontWeight: '600',
                        }}
                      >
                        {idx + 1}
                      </ThemedText>
                    </View>
                    <ThemedText
                      type="small"
                      style={{
                        fontSize: 12,
                        color: theme.text,
                        flex: 1,
                        lineHeight: 18,
                      }}
                    >
                      {instruction}
                    </ThemedText>
                  </View>
                ))}
              </View>

              {/* Repetitions */}
              {material.repetitions && (
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.md, paddingBottom: Spacing.md, borderBottomWidth: 1, borderBottomColor: theme.backgroundDefault }}>
                  <Feather name="repeat" size={16} color={AppColors.secondary} />
                  <ThemedText
                    type="small"
                    style={{
                      fontSize: 12,
                      marginLeft: Spacing.sm,
                      color: theme.textSecondary,
                    }}
                  >
                    عدد التكرارات:
                  </ThemedText>
                  <ThemedText
                    type="bodyBold"
                    style={{
                      fontSize: 13,
                      marginLeft: Spacing.sm,
                      color: AppColors.secondary,
                    }}
                  >
                    {material.repetitions} مرات
                  </ThemedText>
                </View>
              )}

              {/* Tips */}
              {material.tips && material.tips.length > 0 && (
                <View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm }}>
                    <Feather name="star" size={16} color={AppColors.accent} />
                    <ThemedText
                      type="bodyBold"
                      style={{
                        fontSize: 14,
                        marginLeft: Spacing.sm,
                        color: theme.text,
                      }}
                    >
                      نصائح مهمة
                    </ThemedText>
                  </View>
                  {material.tips.map((tip: string, idx: number) => (
                    <View key={idx} style={{ flexDirection: 'row', marginBottom: Spacing.sm, alignItems: 'flex-start' }}>
                      <Feather name="check-circle" size={14} color={AppColors.success} style={{ marginRight: Spacing.sm, marginTop: 2 }} />
                      <ThemedText
                        type="small"
                        style={{
                          fontSize: 12,
                          color: theme.textSecondary,
                          flex: 1,
                          lineHeight: 18,
                        }}
                      >
                        {tip}
                      </ThemedText>
                    </View>
                  ))}
                </View>
              )}

              {/* Practice Button */}
              <Pressable
                style={[
                  styles.practiceButton,
                  { backgroundColor: AppColors.primary },
                ]}
                onPress={() => {}}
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
            </View>
          )}
        </View>

        {/* Right: Chevron */}
        <View style={{ justifyContent: 'center', marginLeft: Spacing.md }}>
          <Feather
            name={isExpanded ? 'chevron-up' : 'chevron-down'}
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
        <View style={[styles.header, { paddingTop: insets.top + Spacing.lg, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.lg }]}>
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Feather name="arrow-right" size={24} color={theme.text} />
          </Pressable>
          <View style={{ flex: 1, marginHorizontal: Spacing.md }}>
            <ThemedText type="h2" style={{ fontSize: 20 }}>
              {item.titleAr}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>
              {materials.length} مورد متوفر
            </ThemedText>
          </View>
        </View>

        {/* Stats */}
        <View style={[styles.statsContainer, { backgroundColor: theme.backgroundSecondary, marginHorizontal: Spacing.lg, marginTop: Spacing.lg, marginBottom: Spacing.lg }]}>
          <View style={{ alignItems: 'center' }}>
            <ThemedText type="small" style={{ color: theme.textSecondary, fontSize: 12 }}>
              الموارد
            </ThemedText>
            <ThemedText
              type="bodyBold"
              style={{
                fontSize: 24,
                color: AppColors.primary,
                marginTop: Spacing.xs,
              }}
            >
              {materials.length}
            </ThemedText>
          </View>
        </View>

        {/* Materials List */}
        <View style={{ marginHorizontal: Spacing.lg }}>
          <FlatList
            data={materials}
            renderItem={renderMaterialItem}
            keyExtractor={(item, idx) => `${item.id}-${idx}`}
            scrollEnabled={false}
            ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
            ListEmptyComponent={
              <ThemedText type="body" style={{ color: theme.textSecondary, textAlign: 'center', marginTop: Spacing.lg }}>
                لا توجد موارد متوفرة
              </ThemedText>
            }
          />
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
    gap: Spacing.sm,
  },
  backButton: {
    padding: Spacing.sm,
  },
  statsContainer: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  materialCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  badgeText: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  practiceButton: {
    flexDirection: 'row',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.md,
  },
});
