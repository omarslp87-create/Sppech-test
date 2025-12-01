import React from 'react';
import { StyleSheet, View, Pressable, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { LIBRARY_EXERCISES, LIBRARY_ARTICLES, LIBRARY_VIDEOS } from '@/data/libraryMaterials';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface LibraryItem {
  id: string;
  titleAr: string;
  descAr: string;
  icon: string;
  count: number;
}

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

  if (!item) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>محتوى غير متوفر</ThemedText>
      </ThemedView>
    );
  }

  // Select library data based on type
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

  const renderMaterialItem = ({ item: material, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInUp.delay(index * 20)}>
      <Pressable
        style={[
          styles.materialItem,
          {
            backgroundColor: theme.backgroundSecondary,
            marginBottom: Spacing.xl,
            paddingVertical: Spacing.xl + 4,
            paddingHorizontal: Spacing.lg,
            borderRadius: BorderRadius.lg,
            flexDirection: 'row',
            alignItems: 'center',
          },
        ]}
        onPress={() => {
          // Material selection action
        }}
      >
        <View
          style={{
            flexDirection: 'column',
            flex: 1,
            marginRight: Spacing.lg,
          }}
        >
          <ThemedText
            type="bodyBold"
            style={{
              fontSize: 18,
              fontWeight: '700',
              marginBottom: Spacing.sm,
              color: theme.text,
            }}
          >
            {material.titleAr}
          </ThemedText>
          <ThemedText
            type="body"
            style={{
              color: theme.textSecondary,
              fontSize: 13,
              lineHeight: 18,
            }}
          >
            {material.descAr}
          </ThemedText>
        </View>

        <View
          style={{
            backgroundColor: AppColors.primary,
            width: 56,
            height: 56,
            borderRadius: 16,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <ThemedText
            type="bodyBold"
            style={{
              color: 'white',
              fontWeight: '700',
              fontSize: 20,
            }}
          >
            {index + 1}
          </ThemedText>
        </View>
      </Pressable>
    </Animated.View>
  );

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
          <ThemedText type="h2" style={styles.title}>{item.titleAr}</ThemedText>
        </View>

        {/* Icon Section */}
        <View style={[styles.iconSection, { marginHorizontal: Spacing.lg }]}>
          <View style={[styles.largeIconContainer, { backgroundColor: AppColors.primary + '15' }]}>
            <Feather name={item.icon as any} size={60} color={AppColors.primary} />
          </View>
        </View>

        {/* Content */}
        <View style={[styles.contentSection, { marginHorizontal: Spacing.lg, marginTop: Spacing.xl }]}>
          <ThemedText type="bodyBold" style={[styles.sectionTitle, { marginBottom: Spacing.md }]}>
            الوصف
          </ThemedText>
          <ThemedText type="body" style={[styles.description, { color: theme.textSecondary }]}>
            {item.descAr}
          </ThemedText>

          <ThemedText type="bodyBold" style={[styles.sectionTitle, { marginTop: Spacing.xl, marginBottom: Spacing.md }]}>
            المحتوى المتاح
          </ThemedText>
          <View style={[styles.statsContainer, { backgroundColor: theme.backgroundSecondary, paddingVertical: Spacing.xl }]}>
            <View style={styles.statBox}>
              <ThemedText type="small" style={{ color: theme.textSecondary, fontSize: 14 }}>عدد الموارد</ThemedText>
              <ThemedText type="h2" style={[styles.statNumber, { color: AppColors.primary, fontSize: 40, fontWeight: '700' }]}>
                {materials.length}
              </ThemedText>
            </View>
          </View>

          <ThemedText type="bodyBold" style={[styles.sectionTitle, { marginTop: Spacing.xl, marginBottom: Spacing.md }]}>
            معلومات إضافية
          </ThemedText>
          <View style={[styles.infoBox, { backgroundColor: theme.backgroundSecondary }]}>
            <View style={styles.infoRow}>
              <Feather name="check-circle" size={20} color={AppColors.secondary} />
              <ThemedText type="body" style={{ marginLeft: Spacing.md, flex: 1, color: theme.text }}>
                محتوى متخصص للعلاج اللغوي
              </ThemedText>
            </View>
            <View style={[styles.infoRow, { marginTop: Spacing.md }]}>
              <Feather name="check-circle" size={20} color={AppColors.secondary} />
              <ThemedText type="body" style={{ marginLeft: Spacing.md, flex: 1, color: theme.text }}>
                تم إعداده بواسطة متخصصين
              </ThemedText>
            </View>
            <View style={[styles.infoRow, { marginTop: Spacing.md }]}>
              <Feather name="check-circle" size={20} color={AppColors.secondary} />
              <ThemedText type="body" style={{ marginLeft: Spacing.md, flex: 1, color: theme.text }}>
                محدث بشكل منتظم
              </ThemedText>
            </View>
          </View>

          <ThemedText type="bodyBold" style={[styles.sectionTitle, { marginTop: Spacing.xl, marginBottom: Spacing.md }]}>
            المواد والموارد ({materials.length})
          </ThemedText>

          <View style={{ marginTop: Spacing.lg }}>
            <FlatList
              data={materials}
              renderItem={renderMaterialItem}
              keyExtractor={(item, idx) => `${item.id}-${idx}`}
              scrollEnabled={false}
              contentContainerStyle={{ paddingHorizontal: 0 }}
            />
          </View>

          <Pressable
            style={[styles.accessButton, { backgroundColor: AppColors.primary, marginTop: Spacing.xl }]}
            onPress={() => {
              // Action button for accessing content
            }}
          >
            <Feather name="play-circle" size={20} color="white" />
            <ThemedText type="bodyBold" style={[styles.buttonText]}>
              ابدأ الآن
            </ThemedText>
          </Pressable>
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
    gap: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: 20,
  },
  iconSection: {
    alignItems: 'center',
    marginTop: Spacing.lg,
  },
  largeIconContainer: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contentSection: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: 16,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  statsContainer: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  statBox: {
    alignItems: 'center',
  },
  statNumber: {
    marginTop: Spacing.sm,
  },
  infoBox: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  materialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.lg,
  },
  numberBadge: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  materialTitle: {
    fontSize: 14,
    marginBottom: Spacing.xs,
  },
  materialDesc: {
    fontSize: 12,
  },
  accessButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
  },
});
