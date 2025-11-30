import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Pressable, Alert } from 'react-native';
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
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { AVATARS, AssessmentResult, LevelProgress } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ProfileScreen() {
  const { theme } = useTheme();
  const { user, children, activeChild, signOut } = useAuth();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const [assessmentResults, setAssessmentResults] = useState<AssessmentResult[]>([]);
  const [levelProgress, setLevelProgress] = useState<LevelProgress[]>([]);

  useEffect(() => {
    loadData();
  }, [activeChild]);

  const loadData = async () => {
    const results = await storage.getAssessmentResults();
    const progress = await storage.getLevelProgress();
    setAssessmentResults(results);
    setLevelProgress(progress);
  };

  const avatar = user ? AVATARS[user.avatarIndex] : AVATARS[0];
  const isParent = user?.userType === 'parent';

  const completedExercises = levelProgress.reduce((sum, p) => sum + p.completedExercises, 0);
  const totalExercises = levelProgress.reduce((sum, p) => sum + p.totalExercises, 0);

  const handleSignOut = () => {
    Alert.alert(
      'تسجيل الخروج',
      'هل أنت متأكد من رغبتك في تسجيل الخروج؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'تسجيل الخروج',
          style: 'destructive',
          onPress: () => signOut(),
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <ThemedText type="h2">حسابي</ThemedText>
      </View>

      <ScreenScrollView contentContainerStyle={styles.content}>
        <View style={[styles.profileCard, { backgroundColor: theme.backgroundDefault }]}>
          <View style={[styles.avatarLarge, { backgroundColor: avatar.color }]}>
            <Feather name={avatar.icon as any} size={40} color="#FFFFFF" />
          </View>
          <ThemedText type="h3" style={styles.userName}>
            {user?.name}
          </ThemedText>
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            {user?.email}
          </ThemedText>
          <View
            style={[
              styles.typeBadge,
              { backgroundColor: isParent ? AppColors.secondary + '20' : AppColors.primary + '20' },
            ]}
          >
            <ThemedText
              type="small"
              style={{ color: isParent ? AppColors.secondary : AppColors.primary }}
            >
              {isParent ? 'ولي أمر' : 'بالغ'}
            </ThemedText>
          </View>
        </View>

        {isParent && children.length > 0 && (
          <View style={[styles.statsCard, { backgroundColor: theme.backgroundDefault }]}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              الأطفال ({children.length})
            </ThemedText>
            <View style={styles.childrenGrid}>
              {children.map((child) => {
                const childAvatar = AVATARS[child.avatarIndex];
                return (
                  <View
                    key={child.id}
                    style={[
                      styles.childItem,
                      { borderColor: child.id === activeChild?.id ? AppColors.primary : theme.border },
                    ]}
                  >
                    <View style={[styles.childAvatar, { backgroundColor: childAvatar.color }]}>
                      <Feather name={childAvatar.icon as any} size={20} color="#FFFFFF" />
                    </View>
                    <ThemedText type="bodyBold">{child.name}</ThemedText>
                    <ThemedText type="small" style={{ color: theme.textSecondary }}>
                      {child.age} سنوات
                    </ThemedText>
                    {child.languageAge !== undefined && (
                      <ThemedText type="small" style={{ color: AppColors.primary }}>
                        العمر اللغوي: {child.languageAge}
                      </ThemedText>
                    )}
                  </View>
                );
              })}
            </View>
            <Pressable
              style={[styles.manageButton, { borderColor: AppColors.primary }]}
              onPress={() => navigation.navigate('ManageChildren')}
            >
              <Feather name="settings" size={18} color={AppColors.primary} />
              <ThemedText type="body" style={{ color: AppColors.primary }}>
                إدارة الأطفال
              </ThemedText>
            </Pressable>
          </View>
        )}

        <View style={[styles.statsCard, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            الإحصائيات
          </ThemedText>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: AppColors.primary + '20' }]}>
                <Feather name="book-open" size={24} color={AppColors.primary} />
              </View>
              <ThemedText type="h3">{completedExercises}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                تمرين مكتمل
              </ThemedText>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: AppColors.secondary + '20' }]}>
                <Feather name="clipboard" size={24} color={AppColors.secondary} />
              </View>
              <ThemedText type="h3">{assessmentResults.length}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                تقييم
              </ThemedText>
            </View>
            <View style={styles.statItem}>
              <View style={[styles.statIcon, { backgroundColor: AppColors.accent + '20' }]}>
                <Feather name="target" size={24} color={AppColors.accent} />
              </View>
              <ThemedText type="h3">
                {totalExercises > 0 ? Math.round((completedExercises / totalExercises) * 100) : 0}%
              </ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                نسبة الإنجاز
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.menuCard, { backgroundColor: theme.backgroundDefault }]}>
          <MenuItem
            icon="settings"
            label="الإعدادات"
            onPress={() => navigation.navigate('Settings')}
            theme={theme}
          />
          {isParent && (
            <MenuItem
              icon="user-plus"
              label="إضافة طفل جديد"
              onPress={() => navigation.navigate('AddChild')}
              theme={theme}
            />
          )}
          <MenuItem
            icon="clipboard"
            label="إعادة التقييم"
            onPress={() => navigation.navigate('Assessment', { childId: activeChild?.id })}
            theme={theme}
          />
          <MenuItem
            icon="help-circle"
            label="المساعدة والدعم"
            onPress={() => {}}
            theme={theme}
          />
          <MenuItem
            icon="log-out"
            label="تسجيل الخروج"
            onPress={handleSignOut}
            theme={theme}
            isDestructive
          />
        </View>
      </ScreenScrollView>
    </ThemedView>
  );
}

function MenuItem({
  icon,
  label,
  onPress,
  theme,
  isDestructive = false,
}: {
  icon: string;
  label: string;
  onPress: () => void;
  theme: any;
  isDestructive?: boolean;
}) {
  return (
    <Pressable
      style={[styles.menuItem, { borderBottomColor: theme.border }]}
      onPress={onPress}
    >
      <Feather name="chevron-left" size={20} color={theme.textSecondary} />
      <View style={styles.menuItemContent}>
        <ThemedText
          type="body"
          style={{ color: isDestructive ? AppColors.error : theme.text }}
        >
          {label}
        </ThemedText>
        <Feather
          name={icon as any}
          size={22}
          color={isDestructive ? AppColors.error : theme.textSecondary}
        />
      </View>
    </Pressable>
  );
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
  content: {
    paddingTop: Spacing.md,
  },
  profileCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatarLarge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  userName: {
    marginBottom: Spacing.xs,
  },
  typeBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    marginTop: Spacing.sm,
  },
  statsCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    textAlign: 'right',
    marginBottom: Spacing.lg,
  },
  childrenGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  childItem: {
    flex: 1,
    minWidth: 140,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    alignItems: 'center',
    gap: Spacing.xs,
  },
  childAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  manageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  menuCard: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
  },
  menuItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: Spacing.md,
  },
});
