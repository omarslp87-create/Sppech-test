import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Pressable, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage } from '@/utils/storage';
import { getPathById, THERAPY_PATHS } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { AVATARS, LevelProgress } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const { theme, isDark } = useTheme();
  const { user, children, activeChild, setActiveChild } = useAuth();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const [showChildPicker, setShowChildPicker] = useState(false);
  const [levelProgress, setLevelProgress] = useState<LevelProgress[]>([]);

  useEffect(() => {
    loadProgress();
  }, [activeChild]);

  const loadProgress = async () => {
    const progress = await storage.getLevelProgress();
    setLevelProgress(progress);
  };

  const currentPath = activeChild?.currentPathId ? getPathById(activeChild.currentPathId) : THERAPY_PATHS[0];
  const avatar = activeChild ? AVATARS[activeChild.avatarIndex] : (user ? AVATARS[user.avatarIndex] : AVATARS[0]);
  const displayName = activeChild?.name || user?.name || 'المستخدم';
  const isParent = user?.userType === 'parent';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'صباح الخير';
    if (hour < 17) return 'مساء الخير';
    return 'مساء الخير';
  };

  const getCurrentLevelProgress = () => {
    if (!currentPath || currentPath.levels.length === 0) return { level: 1, progress: 0 };
    const pathProgress = levelProgress.filter(p => 
      currentPath.levels.some(l => l.id === p.levelId)
    );
    if (pathProgress.length === 0) return { level: 1, progress: 0 };
    
    const lastProgress = pathProgress[pathProgress.length - 1];
    const level = currentPath.levels.find(l => l.id === lastProgress.levelId);
    const levelNum = level?.level || 1;
    const progress = lastProgress.totalExercises > 0 
      ? (lastProgress.completedExercises / lastProgress.totalExercises) * 100 
      : 0;
    return { level: levelNum, progress };
  };

  const { level: currentLevel, progress: levelProgressPercent } = getCurrentLevelProgress();

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <View style={styles.headerLeft}>
          <Image
            source={require('../assets/images/icon.png')}
            style={styles.appIcon}
            resizeMode="contain"
          />
          <ThemedText type="h3" style={styles.appName}>
            نُطق
          </ThemedText>
        </View>
        {isParent && children.length > 1 && (
          <Pressable
            style={[styles.childPicker, { backgroundColor: theme.backgroundDefault }]}
            onPress={() => setShowChildPicker(!showChildPicker)}
          >
            <View style={[styles.avatarSmall, { backgroundColor: avatar.color }]}>
              <Feather name={avatar.icon as any} size={16} color="#FFFFFF" />
            </View>
            <ThemedText type="small" style={styles.childName}>
              {activeChild?.name}
            </ThemedText>
            <Feather name="chevron-down" size={16} color={theme.textSecondary} />
          </Pressable>
        )}
      </View>

      {showChildPicker && isParent && (
        <View style={[styles.childPickerDropdown, { backgroundColor: theme.backgroundDefault }]}>
          {children.map((child) => {
            const childAvatar = AVATARS[child.avatarIndex];
            return (
              <Pressable
                key={child.id}
                style={[
                  styles.childPickerItem,
                  child.id === activeChild?.id && { backgroundColor: theme.backgroundSecondary },
                ]}
                onPress={() => {
                  setActiveChild(child.id);
                  setShowChildPicker(false);
                }}
              >
                <View style={[styles.avatarSmall, { backgroundColor: childAvatar.color }]}>
                  <Feather name={childAvatar.icon as any} size={16} color="#FFFFFF" />
                </View>
                <ThemedText type="body">{child.name}</ThemedText>
                {child.id === activeChild?.id && (
                  <Feather name="check" size={20} color={AppColors.primary} />
                )}
              </Pressable>
            );
          })}
        </View>
      )}

      <ScreenScrollView contentContainerStyle={styles.content}>
        <View style={styles.greetingContainer}>
          <View style={[styles.avatarLarge, { backgroundColor: avatar.color }]}>
            <Feather name={avatar.icon as any} size={32} color="#FFFFFF" />
          </View>
          <View style={styles.greetingText}>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              {getGreeting()}
            </ThemedText>
            <ThemedText type="h2">{displayName}</ThemedText>
          </View>
        </View>

        {activeChild?.languageAge !== undefined && (
          <View style={[styles.languageAgeCard, { backgroundColor: AppColors.primary }]}>
            <View style={styles.languageAgeContent}>
              <View>
                <ThemedText type="body" style={styles.languageAgeLabel}>
                  العمر اللغوي
                </ThemedText>
                <ThemedText type="h1" style={styles.languageAgeValue}>
                  {activeChild.languageAge} سنوات
                </ThemedText>
              </View>
              <Pressable
                style={styles.retakeButton}
                onPress={() => navigation.navigate('Assessment', { childId: activeChild.id })}
              >
                <Feather name="refresh-cw" size={16} color="#FFFFFF" />
                <ThemedText type="small" style={{ color: '#FFFFFF' }}>
                  إعادة التقييم
                </ThemedText>
              </Pressable>
            </View>
          </View>
        )}

        {currentPath && (
          <View style={[styles.pathCard, { backgroundColor: theme.backgroundDefault }]}>
            <View style={styles.pathHeader}>
              <View style={[styles.pathIcon, { backgroundColor: currentPath.color }]}>
                <Feather name={currentPath.icon as any} size={24} color="#FFFFFF" />
              </View>
              <View style={styles.pathInfo}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  المسار الحالي
                </ThemedText>
                <ThemedText type="h4">{currentPath.nameAr}</ThemedText>
              </View>
            </View>
            <View style={styles.levelContainer}>
              <View style={styles.levelHeader}>
                <ThemedText type="body">
                  المستوى {currentLevel}
                </ThemedText>
                <ThemedText type="bodyBold" style={{ color: currentPath.color }}>
                  {Math.round(levelProgressPercent)}%
                </ThemedText>
              </View>
              <View style={[styles.progressBar, { backgroundColor: theme.backgroundSecondary }]}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${levelProgressPercent}%`, backgroundColor: currentPath.color },
                  ]}
                />
              </View>
            </View>
            <Pressable
              style={[styles.continueButton, { backgroundColor: currentPath.color }]}
              onPress={() => navigation.navigate('ExercisesTab' as any)}
            >
              <ThemedText type="button" style={{ color: '#FFFFFF' }}>
                متابعة التمارين
              </ThemedText>
              <Feather name="arrow-left" size={20} color="#FFFFFF" />
            </Pressable>
          </View>
        )}

        <ThemedText type="h3" style={styles.sectionTitle}>
          الوصول السريع
        </ThemedText>

        <View style={styles.quickAccessGrid}>
          <Pressable
            style={[styles.quickAccessCard, { backgroundColor: AppColors.secondary + '20' }]}
            onPress={() => navigation.navigate('ExercisesTab' as any)}
          >
            <View style={[styles.quickAccessIcon, { backgroundColor: AppColors.secondary }]}>
              <Feather name="book-open" size={24} color="#FFFFFF" />
            </View>
            <ThemedText type="bodyBold">التمارين</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              تمارين الحروف والكلمات
            </ThemedText>
          </Pressable>

          <Pressable
            style={[styles.quickAccessCard, { backgroundColor: AppColors.accent + '20' }]}
            onPress={() => navigation.navigate('ConsultantsTab' as any)}
          >
            <View style={[styles.quickAccessIcon, { backgroundColor: AppColors.accent }]}>
              <Feather name="users" size={24} color="#FFFFFF" />
            </View>
            <ThemedText type="bodyBold">الاستشاريون</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              حجز جلسات متخصصة
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.quickAccessGrid}>
          <Pressable
            style={[styles.quickAccessCard, { backgroundColor: '#9B59B6' + '20' }]}
            onPress={() => navigation.navigate('Assessment', { childId: activeChild?.id })}
          >
            <View style={[styles.quickAccessIcon, { backgroundColor: '#9B59B6' }]}>
              <Feather name="clipboard" size={24} color="#FFFFFF" />
            </View>
            <ThemedText type="bodyBold">التقييم</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              تقييم العمر اللغوي
            </ThemedText>
          </Pressable>

          <Pressable
            style={[styles.quickAccessCard, { backgroundColor: AppColors.success + '20' }]}
            onPress={() => navigation.navigate('ProfileTab' as any)}
          >
            <View style={[styles.quickAccessIcon, { backgroundColor: AppColors.success }]}>
              <Feather name="bar-chart-2" size={24} color="#FFFFFF" />
            </View>
            <ThemedText type="bodyBold">التقدم</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              متابعة الإنجازات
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
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  appIcon: {
    width: 32,
    height: 32,
  },
  appName: {
    color: AppColors.primary,
  },
  childPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },
  childPickerDropdown: {
    position: 'absolute',
    top: 100,
    left: Spacing.xl,
    right: Spacing.xl,
    borderRadius: BorderRadius.lg,
    zIndex: 100,
    padding: Spacing.sm,
  },
  childPickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childName: {
    fontWeight: '500',
  },
  content: {
    paddingTop: Spacing.md,
  },
  greetingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  avatarLarge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.lg,
  },
  greetingText: {
    flex: 1,
    alignItems: 'flex-end',
  },
  languageAgeCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  languageAgeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  languageAgeLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'right',
  },
  languageAgeValue: {
    color: '#FFFFFF',
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  pathCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
  },
  pathHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  pathIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  pathInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  levelContainer: {
    marginBottom: Spacing.lg,
  },
  levelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  continueButton: {
    height: 48,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  sectionTitle: {
    textAlign: 'right',
    marginBottom: Spacing.lg,
  },
  quickAccessGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  quickAccessCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'flex-end',
  },
  quickAccessIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
});
