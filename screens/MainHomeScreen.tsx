import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView, Image, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { AVATARS } from '@/types';
import { ASSESSMENT_MODULES } from '@/data/assessmentQuestions';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function MainHomeScreen() {
  const { theme } = useTheme();
  const { user, activeChild, children } = useAuth();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const [showChildPicker, setShowChildPicker] = useState(false);

  const avatar = activeChild ? AVATARS[activeChild.avatarIndex] : (user ? AVATARS[user.avatarIndex] : AVATARS[0]);
  const displayName = activeChild?.name || user?.name || 'المستخدم';
  const isParent = user?.userType === 'parent';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'صباح الخير';
    if (hour < 17) return 'مساء الخير';
    return 'مساء الخير';
  };

  const renderAssessmentModule = ({ item, index }: { item: any; index: number }) => (
    <Pressable
      onPress={() => navigation.navigate('AssessmentDashboard')}
      style={[
        styles.assessmentCard,
        {
          backgroundColor: theme.backgroundSecondary,
          marginBottom: Spacing.md,
          marginRight: index % 2 === 0 ? Spacing.md : 0,
          flex: 1,
        },
      ]}
    >
      <View
        style={[
          styles.assessmentIcon,
          { backgroundColor: item.color + '20' },
        ]}
      >
        <Feather name={item.icon} size={28} color={item.color} />
      </View>
      <ThemedText
        type="bodyBold"
        style={{
          fontSize: 14,
          marginTop: Spacing.md,
          textAlign: 'center',
          color: theme.text,
        }}
      >
        {item.nameAr}
      </ThemedText>
      <ThemedText
        type="small"
        style={{
          fontSize: 11,
          color: theme.textSecondary,
          marginTop: Spacing.xs,
          textAlign: 'center',
        }}
      >
        {item.questions.length} سؤال
      </ThemedText>
    </Pressable>
  );

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={{ paddingBottom: Spacing.xl * 2 }}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + Spacing.lg, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.lg }]}>
          <View style={styles.headerContent}>
            <View style={styles.logoSection}>
              <View style={{ width: 48, height: 48, borderRadius: BorderRadius.lg, backgroundColor: AppColors.primary + '20', justifyContent: 'center', alignItems: 'center' }}>
                <ThemedText type="h2" style={{ fontSize: 24, color: AppColors.primary }}>ن</ThemedText>
              </View>
              <View style={{ flex: 1, marginRight: Spacing.md }}>
                <ThemedText type="h3" style={styles.appName}>نُطق</ThemedText>
                <ThemedText type="small" style={[styles.greeting, { color: theme.textSecondary }]}>
                  {getGreeting()} {displayName}
                </ThemedText>
              </View>
            </View>

            <Pressable 
              onPress={() => navigation.navigate('Settings')}
              style={[styles.settingsButton, { backgroundColor: theme.backgroundSecondary }]}
            >
              <Feather name="settings" size={20} color={theme.text} />
            </Pressable>
          </View>

          {isParent && children.length > 0 && (
            <>
              <Pressable
                style={[styles.childPickerButton, { backgroundColor: theme.backgroundSecondary, marginTop: Spacing.md }]}
                onPress={() => setShowChildPicker(!showChildPicker)}
              >
                <View style={[styles.avatarSmall, { backgroundColor: avatar.color }]}>
                  <Feather name={avatar.icon as any} size={14} color="#FFFFFF" />
                </View>
                <ThemedText type="small" style={{ flex: 1, textAlign: 'right', marginRight: Spacing.sm }}>
                  {activeChild?.name}
                </ThemedText>
                <Feather name={showChildPicker ? 'chevron-up' : 'chevron-down'} size={16} color={theme.textSecondary} />
              </Pressable>

              {showChildPicker && (
                <View style={[styles.childPickerDropdown, { backgroundColor: theme.backgroundSecondary, marginTop: Spacing.md }]}>
                  {children.map((child, idx) => {
                    const childAvatar = AVATARS[child.avatarIndex];
                    return (
                      <Pressable
                        key={child.id}
                        style={[
                          styles.childPickerItem,
                          { borderBottomColor: theme.backgroundDefault, borderBottomWidth: idx < children.length - 1 ? 1 : 0 },
                        ]}
                        onPress={() => {
                          setShowChildPicker(false);
                        }}
                      >
                        <View style={[styles.avatarSmall, { backgroundColor: childAvatar.color }]}>
                          <Feather name={childAvatar.icon as any} size={14} color="#FFFFFF" />
                        </View>
                        <ThemedText type="small" style={{ flex: 1, textAlign: 'right', marginRight: Spacing.sm }}>
                          {child.name}
                        </ThemedText>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </>
          )}
        </View>

        {/* Quick Stats */}
        <View style={{ marginHorizontal: Spacing.lg, marginTop: Spacing.lg, marginBottom: Spacing.lg }}>
          <View style={[styles.statsBar, { backgroundColor: theme.backgroundSecondary }]}>
            <View style={{ alignItems: 'center', flex: 1 }}>
              <ThemedText type="small" style={{ color: theme.textSecondary, fontSize: 12 }}>التقييمات المكتملة</ThemedText>
              <ThemedText type="h2" style={{ fontSize: 20, color: AppColors.primary, marginTop: Spacing.xs }}>0</ThemedText>
            </View>
            <View style={{ width: 1, backgroundColor: theme.backgroundDefault, height: 40 }} />
            <View style={{ alignItems: 'center', flex: 1 }}>
              <ThemedText type="small" style={{ color: theme.textSecondary, fontSize: 12 }}>الجلسات المتممة</ThemedText>
              <ThemedText type="h2" style={{ fontSize: 20, color: AppColors.secondary, marginTop: Spacing.xs }}>0</ThemedText>
            </View>
            <View style={{ width: 1, backgroundColor: theme.backgroundDefault, height: 40 }} />
            <View style={{ alignItems: 'center', flex: 1 }}>
              <ThemedText type="small" style={{ color: theme.textSecondary, fontSize: 12 }}>التقدم</ThemedText>
              <ThemedText type="h2" style={{ fontSize: 20, color: AppColors.accent, marginTop: Spacing.xs }}>0%</ThemedText>
            </View>
          </View>
        </View>

        {/* Assessment Modules Section */}
        <View style={{ marginHorizontal: Spacing.lg }}>
          <ThemedText type="h3" style={{ fontSize: 18, marginBottom: Spacing.md }}>
            التقييمات الشاملة
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary, marginBottom: Spacing.lg }}>
            اختر واحداً من 8 تقييمات معيارية شاملة
          </ThemedText>

          <FlatList
            data={ASSESSMENT_MODULES}
            renderItem={renderAssessmentModule}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            columnWrapperStyle={{ gap: Spacing.md }}
            ItemSeparatorComponent={() => <View style={{ height: 0 }} />}
          />
        </View>

        {/* Quick Actions */}
        <View style={{ marginHorizontal: Spacing.lg, marginTop: Spacing.xl }}>
          <ThemedText type="h3" style={{ fontSize: 18, marginBottom: Spacing.md }}>
            الخدمات السريعة
          </ThemedText>

          <Pressable
            onPress={() => navigation.navigate('ResourceLibrary', { libraryType: 'exercises' })}
            style={[styles.actionCard, { backgroundColor: theme.backgroundSecondary }]}
          >
            <View style={[styles.actionIcon, { backgroundColor: AppColors.secondary + '20' }]}>
              <Feather name="book-open" size={24} color={AppColors.secondary} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText type="bodyBold" style={{ fontSize: 16 }}>مكتبة الموارد</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>تمارين وموارد تعليمية</ThemedText>
            </View>
            <Feather name="arrow-left" size={20} color={theme.textSecondary} />
          </Pressable>

          <Pressable
            onPress={() => navigation.navigate('Consultants')}
            style={[styles.actionCard, { backgroundColor: theme.backgroundSecondary, marginTop: Spacing.md }]}
          >
            <View style={[styles.actionIcon, { backgroundColor: AppColors.accent + '20' }]}>
              <Feather name="user-check" size={24} color={AppColors.accent} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText type="bodyBold" style={{ fontSize: 16 }}>استشارة متخصص</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary, marginTop: Spacing.xs }}>حجز جلسة مع متخصص</ThemedText>
            </View>
            <Feather name="arrow-left" size={20} color={theme.textSecondary} />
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
    paddingBottom: Spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontWeight: '700',
  },
  greeting: {
    fontSize: 12,
    marginTop: Spacing.xs,
  },
  settingsButton: {
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.md,
  },
  childPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.md,
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Spacing.sm,
  },
  childPickerDropdown: {
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.md,
  },
  childPickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  statsBar: {
    flexDirection: 'row',
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
  },
  assessmentCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 160,
  },
  assessmentIcon: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.md,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
