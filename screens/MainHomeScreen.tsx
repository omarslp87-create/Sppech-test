import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView, Image } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage } from '@/utils/storage';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import { AVATARS } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function MainHomeScreen() {
  const { theme } = useTheme();
  const { user, activeChild, children } = useAuth();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  
  const [assessmentStatus, setAssessmentStatus] = useState<any>(null);
  const [treatmentPlans, setTreatmentPlans] = useState<any[]>([]);
  const [showChildPicker, setShowChildPicker] = useState(false);

  useEffect(() => {
    loadData();
  }, [activeChild]);

  const loadData = async () => {
    if (activeChild) {
      try {
        // Load assessment status from storage
        const allChildren = await storage.getChildren();
        const childData = allChildren.find(c => c.id === activeChild.id);
        if (childData?.assessmentCompleted) {
          setAssessmentStatus({ completed: true });
        }
        
        // Treatment plans will be loaded when assessments are completed
        setTreatmentPlans([]);
      } catch (error) {
        console.error('Error loading home data:', error);
      }
    }
  };

  const avatar = activeChild ? AVATARS[activeChild.avatarIndex] : (user ? AVATARS[user.avatarIndex] : AVATARS[0]);
  const displayName = activeChild?.name || user?.name || 'المستخدم';
  const isParent = user?.userType === 'parent';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'صباح الخير';
    if (hour < 17) return 'مساء الخير';
    return 'مساء الخير';
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={{ paddingBottom: Spacing.xl * 2 }}>
        {/* Header with App Logo */}
        <View style={[styles.header, { paddingTop: insets.top + Spacing.lg, paddingHorizontal: Spacing.lg, paddingBottom: Spacing.lg }]}>
          <View style={styles.headerContent}>
            <View style={styles.logoSection}>
              <Image
                source={require('../assets/images/icon.png')}
                style={styles.appIcon}
                resizeMode="contain"
              />
              <View>
                <ThemedText type="h3" style={styles.appName}>نُطق</ThemedText>
                <ThemedText type="small" style={[styles.greeting, { color: theme.textSecondary }]}>
                  {getGreeting()} {displayName}
                </ThemedText>
              </View>
            </View>

            {/* Settings Button */}
            <Pressable 
              onPress={() => navigation.navigate('Settings')}
              style={[styles.settingsButton, { backgroundColor: theme.backgroundSecondary }]}
            >
              <Feather name="settings" size={20} color={theme.text} />
            </Pressable>
          </View>

          {/* Child Picker for Parents */}
          {isParent && children.length > 1 && (
            <Pressable
              style={[styles.childPickerButton, { backgroundColor: theme.backgroundSecondary, marginTop: Spacing.md }]}
              onPress={() => setShowChildPicker(!showChildPicker)}
            >
              <View style={[styles.avatarSmall, { backgroundColor: avatar.color }]}>
                <Feather name={avatar.icon as any} size={14} color="#FFFFFF" />
              </View>
              <ThemedText type="small" style={{ flex: 1, textAlign: 'right' }}>
                {activeChild?.name}
              </ThemedText>
              <Feather name={showChildPicker ? 'chevron-up' : 'chevron-down'} size={16} color={theme.textSecondary} />
            </Pressable>
          )}

          {/* Child Picker Dropdown */}
          {showChildPicker && isParent && (
            <View style={[styles.childPickerDropdown, { backgroundColor: theme.backgroundSecondary, marginTop: Spacing.md }]}>
              {children.map((child) => {
                const childAvatar = AVATARS[child.avatarIndex];
                return (
                  <Pressable
                    key={child.id}
                    style={[
                      styles.childPickerItem,
                      { borderBottomColor: theme.backgroundDefault, borderBottomWidth: 1 },
                    ]}
                    onPress={() => {
                      setShowChildPicker(false);
                    }}
                  >
                    <View style={[styles.avatarSmall, { backgroundColor: childAvatar.color }]}>
                      <Feather name={childAvatar.icon as any} size={14} color="#FFFFFF" />
                    </View>
                    <ThemedText type="small" style={{ flex: 1, textAlign: 'right' }}>
                      {child.name}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>

        {/* Assessments Section */}
        <View style={[styles.section, { paddingHorizontal: Spacing.lg }]}>
          <View style={styles.sectionHeader}>
            <ThemedText type="bodyBold" style={styles.sectionTitle}>التقييمات اللغوية</ThemedText>
            <Feather name="clipboard" size={24} color={AppColors.primary} />
          </View>
          
          <Pressable
            onPress={() => navigation.navigate('AssessmentSelection')}
            style={[styles.assessmentCard, { backgroundColor: theme.backgroundSecondary }]}
          >
            <View style={[styles.assessmentIconContainer, { backgroundColor: AppColors.primary + '20' }]}>
              <Feather name="activity" size={28} color={AppColors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <ThemedText type="bodyBold" style={styles.assessmentTitle}>إجراء تقييم جديد</ThemedText>
              <ThemedText type="small" style={[styles.assessmentDesc, { color: theme.textSecondary }]}>
                8 تقييمات معايير سريرية
              </ThemedText>
            </View>
            <Feather name="chevron-left" size={20} color={theme.textSecondary} />
          </Pressable>

          {assessmentStatus && (
            <View style={[styles.assessmentStatus, { backgroundColor: AppColors.success + '15', borderColor: AppColors.success, borderWidth: 1 }]}>
              <Feather name="check-circle" size={20} color={AppColors.success} />
              <ThemedText type="small" style={[{ color: AppColors.success, marginLeft: Spacing.sm }]}>
                تم إكمال التقييم
              </ThemedText>
            </View>
          )}
        </View>

        {/* Treatment Plans Section */}
        {treatmentPlans.length > 0 && (
          <View style={[styles.section, { paddingHorizontal: Spacing.lg, marginTop: Spacing.lg }]}>
            <View style={styles.sectionHeader}>
              <ThemedText type="bodyBold" style={styles.sectionTitle}>خطط العلاج المخصصة</ThemedText>
              <Feather name="target" size={24} color={AppColors.secondary} />
            </View>

            {treatmentPlans.map((plan, idx) => (
              <Animated.View
                key={plan.planId}
                entering={FadeInUp.delay(idx * 100)}
              >
                <Pressable
                  onPress={() => navigation.navigate('TreatmentPlan', {
                    childName: plan.childName,
                    assessmentType: plan.assessmentType,
                    standardScore: plan.standardScore,
                    clinicalCategory: plan.clinicalCategory,
                  })}
                  style={[styles.treatmentCard, { backgroundColor: theme.backgroundSecondary }]}
                >
                  <View style={styles.treatmentCardContent}>
                    <ThemedText type="bodyBold" style={styles.treatmentTitle}>
                      {plan.assessmentType}
                    </ThemedText>
                    <ThemedText type="small" style={[styles.treatmentPhase, { color: theme.textSecondary }]}>
                      {plan.phases?.length || 0} مراحل علاجية
                    </ThemedText>
                  </View>
                  <View style={[styles.scoreContainer, { backgroundColor: AppColors.secondary + '20' }]}>
                    <ThemedText type="small" style={{ color: AppColors.secondary, fontWeight: '700' }}>
                      {plan.standardScore}
                    </ThemedText>
                  </View>
                </Pressable>
              </Animated.View>
            ))}
          </View>
        )}

        {/* Resource Libraries Section */}
        <View style={[styles.section, { paddingHorizontal: Spacing.lg, marginTop: Spacing.lg }]}>
          <View style={styles.sectionHeader}>
            <ThemedText type="bodyBold" style={styles.sectionTitle}>مكتبات الموارد</ThemedText>
            <Feather name="book-open" size={24} color={AppColors.accent} />
          </View>

          {[
            { id: 'exercises' as const, title: 'التمارين', desc: 'تمارين نطق وتطوير لغوي', icon: 'play-circle', color: AppColors.primary },
            { id: 'articles' as const, title: 'المقالات التثقيفية', desc: 'موارد تعليمية للآباء', icon: 'file-text', color: AppColors.secondary },
            { id: 'videos' as const, title: 'الفيديوهات التعليمية', desc: 'شروحات فيديو متخصصة', icon: 'video', color: AppColors.accent },
          ].map((lib, idx) => (
            <Animated.View key={lib.id} entering={FadeInUp.delay(idx * 100)}>
              <Pressable
                onPress={() => navigation.navigate('ResourceLibrary', { libraryType: lib.id })}
                style={[styles.libraryCard, { backgroundColor: theme.backgroundSecondary }]}
              >
                <View style={[styles.libraryIconContainer, { backgroundColor: lib.color + '20' }]}>
                  <Feather name={lib.icon as any} size={24} color={lib.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <ThemedText type="bodyBold" style={styles.libraryTitle}>{lib.title}</ThemedText>
                  <ThemedText type="small" style={[styles.libraryDesc, { color: theme.textSecondary }]}>
                    {lib.desc}
                  </ThemedText>
                </View>
                <Feather name="chevron-left" size={20} color={theme.textSecondary} />
              </Pressable>
            </Animated.View>
          ))}
        </View>

        {/* Consultants Quick Access */}
        <View style={[styles.section, { paddingHorizontal: Spacing.lg, marginTop: Spacing.lg }]}>
          <View style={styles.sectionHeader}>
            <ThemedText type="bodyBold" style={styles.sectionTitle}>الاستشاريون المتخصصون</ThemedText>
            <Feather name="users" size={24} color={AppColors.primary} />
          </View>

          <Pressable
            onPress={() => navigation.navigate('Consultants')}
            style={[styles.consultantCard, { backgroundColor: theme.backgroundSecondary }]}
          >
            <ThemedText type="bodyBold">احجز جلسة مع متخصص</ThemedText>
            <ThemedText type="small" style={[{ color: theme.textSecondary, marginTop: Spacing.sm }]}>
              استشارات فيديو مباشرة مع أخصائيين مرخصين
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
    backgroundColor: 'transparent',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logoSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  appIcon: {
    width: 40,
    height: 40,
  },
  appName: {
    marginBottom: Spacing.xs,
  },
  greeting: {
    marginTop: Spacing.xs,
  },
  settingsButton: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  childPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    gap: Spacing.sm,
  },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  childPickerDropdown: {
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  childPickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  section: {
    marginTop: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 16,
  },
  assessmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  assessmentIconContainer: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assessmentTitle: {
    fontSize: 14,
  },
  assessmentDesc: {
    marginTop: Spacing.xs,
  },
  assessmentStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  treatmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  treatmentCardContent: {
    flex: 1,
  },
  treatmentTitle: {
    fontSize: 14,
  },
  treatmentPhase: {
    marginTop: Spacing.xs,
  },
  scoreContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  libraryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    gap: Spacing.lg,
    marginBottom: Spacing.md,
  },
  libraryIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  libraryTitle: {
    fontSize: 14,
  },
  libraryDesc: {
    marginTop: Spacing.xs,
  },
  consultantCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
});
