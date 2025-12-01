import React, { useState } from 'react';
import { StyleSheet, View, Pressable, FlatList, TextInput } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const LIBRARY_DATA = {
  exercises: {
    titleAr: 'مكتبة التمارين',
    descAr: 'تمارين متخصصة لكل نوع تقييم',
    items: [
      { id: 'articulation', titleAr: 'تمارين نطق الحروف', descAr: 'تدريبات على النطق الصحيح', icon: 'volume-2', count: 40 },
      { id: 'tongue-strength', titleAr: 'تمارين تقوية اللسان', descAr: 'تقوية عضلات النطق', icon: 'activity', count: 20 },
      { id: 'breathing', titleAr: 'تمارين التنفس والصوت', descAr: 'تحكم بالنفس والصوت', icon: 'wind', count: 20 },
      { id: 'fluency', titleAr: 'تمارين الطلاقة', descAr: 'تحسين سلاسة الكلام', icon: 'zap', count: 20 },
      { id: 'expression', titleAr: 'تمارين اللغة التعبيرية', descAr: 'تطوير التعبير اللغوي', icon: 'message-circle', count: 20 },
      { id: 'comprehension', titleAr: 'تمارين الفهم اللغوي', descAr: 'تعزيز الفهم والاستيعاب', icon: 'eye', count: 20 },
    ],
  },
  articles: {
    titleAr: 'مكتبة المقالات التثقيفية',
    descAr: 'موارد تعليمية للآباء والمتخصصين',
    items: [
      { id: 'development', titleAr: 'تطور اللغة عند الأطفال', descAr: 'مراحل النمو اللغوي الطبيعي', icon: 'book-open', count: 50 },
      { id: 'delay', titleAr: 'تأخر اللغة عند الأطفال', descAr: 'الأسباب والتدخل المبكر', icon: 'alert-circle', count: 50 },
      { id: 'fluency-disorders', titleAr: 'التلعثم والطلاقة', descAr: 'فهم وعلاج مشاكل الطلاقة', icon: 'help-circle', count: 50 },
      { id: 'articulation-tips', titleAr: 'تحسين النطق عند الأطفال', descAr: 'نصائح عملية للآباء', icon: 'lightbulb', count: 50 },
      { id: 'home-activities', titleAr: 'الأنشطة المنزلية للتطور اللغوي', descAr: 'ألعاب وأنشطة سهلة', icon: 'home', count: 50 },
      { id: 'bilingualism', titleAr: 'ثنائية اللغة والنمو اللغوي', descAr: 'تأثير تعدد اللغات على الأطفال', icon: 'globe', count: 50 },
    ],
  },
  videos: {
    titleAr: 'مكتبة الفيديوهات التعليمية',
    descAr: 'شروحات فيديو متخصصة وإرشادات عملية',
    items: [
      { id: 'letter-pronunciation', titleAr: 'كيفية النطق الصحيح للحروف', descAr: 'شرح مفصل لكل حرف', icon: 'video', count: 50 },
      { id: 'home-exercises', titleAr: 'تمارين عملية في المنزل', descAr: 'تطبيقات سهلة يومية', icon: 'home', count: 50 },
      { id: 'assessment-explained', titleAr: 'فهم التقييمات اللغوية', descAr: 'شرح معايير التقييم', icon: 'clipboard', count: 50 },
      { id: 'parent-tips', titleAr: 'نصائح للآباء والمعلمين', descAr: 'توجيهات مهنية عملية', icon: 'users', count: 50 },
      { id: 'case-studies', titleAr: 'دراسات حالة وتحسن', descAr: 'قصص نجاح وتطور', icon: 'trending-up', count: 50 },
      { id: 'modern-techniques', titleAr: 'التقنيات الحديثة في العلاج', descAr: 'أحدث المناهج والطرق', icon: 'zap', count: 50 },
    ],
  },
};

interface RouteParams {
  libraryType: keyof typeof LIBRARY_DATA;
}

export default function ResourceLibraryScreen() {
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const route = useRoute();
  const { libraryType = 'exercises' } = (route.params as RouteParams) || {};

  const [searchText, setSearchText] = useState('');
  const currentLibrary = LIBRARY_DATA[libraryType];
  const filteredItems = currentLibrary.items.filter(item =>
    item.titleAr.includes(searchText) || item.descAr.includes(searchText)
  );

  const renderItem = ({ item, index }: { item: any; index: number }) => (
    <Animated.View entering={FadeInUp.delay(index * 50)}>
      <Pressable
        style={[styles.libraryItem, { backgroundColor: theme.backgroundSecondary, marginBottom: Spacing.md }]}
        onPress={() => {
          navigation.navigate('LibraryDetail', { item, libraryType });
        }}
      >
        <View style={[styles.itemIconContainer, { backgroundColor: AppColors.primary + '15' }]}>
          <Feather name={item.icon} size={24} color={AppColors.primary} />
        </View>
        
        <View style={{ flex: 1 }}>
          <ThemedText type="bodyBold" style={styles.itemTitle}>{item.titleAr}</ThemedText>
          <ThemedText type="small" style={[styles.itemDesc, { color: theme.textSecondary }]}>
            {item.descAr}
          </ThemedText>
          <ThemedText type="small" style={[styles.itemCount, { color: theme.textSecondary }]}>
            {item.count} محتوى متاح
          </ThemedText>
        </View>

        <View style={[styles.badge, { backgroundColor: AppColors.primary + '20' }]}>
          <ThemedText type="small" style={{ color: AppColors.primary, fontWeight: '700' }}>
            {item.count}
          </ThemedText>
        </View>
      </Pressable>
    </Animated.View>
  );

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.lg }]}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Feather name="arrow-right" size={24} color={theme.text} />
        </Pressable>
        <View style={{ flex: 1 }}>
          <ThemedText type="h2" style={styles.title}>{currentLibrary.titleAr}</ThemedText>
          <ThemedText type="small" style={[styles.subtitle, { color: theme.textSecondary }]}>
            {currentLibrary.descAr}
          </ThemedText>
        </View>
      </View>

      {/* Search Bar */}
      <View style={[styles.searchContainer, { paddingHorizontal: Spacing.lg, marginBottom: Spacing.lg, backgroundColor: theme.backgroundSecondary }]}>
        <Feather name="search" size={20} color={theme.textSecondary} />
        <TextInput
          placeholder="ابحث في المحتوى..."
          placeholderTextColor={theme.textSecondary}
          value={searchText}
          onChangeText={setSearchText}
          style={[styles.searchInput, { color: theme.text }]}
        />
      </View>

      {/* Library Items List */}
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingHorizontal: Spacing.lg }]}
        scrollEnabled={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Feather name="inbox" size={40} color={theme.textSecondary} />
            <ThemedText type="body" style={[styles.emptyText, { color: theme.textSecondary, marginTop: Spacing.md }]}>
              لم يتم العثور على محتوى
            </ThemedText>
          </View>
        }
      />

      {/* Stats Footer */}
      <View style={[styles.footer, { backgroundColor: theme.backgroundSecondary, paddingBottom: insets.bottom + Spacing.lg }]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingHorizontal: Spacing.lg }}>
          <View style={styles.statItem}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>إجمالي المحتوى</ThemedText>
            <ThemedText type="bodyBold" style={styles.statValue}>
              {currentLibrary.items.reduce((sum, item) => sum + item.count, 0)}
            </ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>الفئات</ThemedText>
            <ThemedText type="bodyBold" style={styles.statValue}>
              {currentLibrary.items.length}
            </ThemedText>
          </View>
          <View style={styles.statItem}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>آخر تحديث</ThemedText>
            <ThemedText type="bodyBold" style={styles.statValue}>
              هذا الشهر
            </ThemedText>
          </View>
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
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
    marginTop: Spacing.xs,
  },
  title: {
    fontSize: 18,
  },
  subtitle: {
    marginTop: Spacing.xs,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  listContent: {
    paddingBottom: Spacing.lg,
  },
  libraryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.lg,
  },
  itemIconContainer: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 14,
  },
  itemDesc: {
    marginTop: Spacing.xs,
  },
  itemCount: {
    marginTop: Spacing.xs,
    fontSize: 12,
  },
  badge: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xl * 2,
  },
  emptyText: {
    textAlign: 'center',
  },
  footer: {
    paddingTop: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: 'transparent',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    marginTop: Spacing.xs,
    fontSize: 16,
  },
});
