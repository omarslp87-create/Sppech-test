import React from 'react';
import { StyleSheet, View, Pressable, Alert } from 'react-native';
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
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ManageChildrenScreen() {
  const { theme } = useTheme();
  const { children, activeChild, setActiveChild, removeChild } = useAuth();
  const navigation = useNavigation<NavigationProp>();

  const handleRemoveChild = (childId: string, childName: string) => {
    Alert.alert(
      'حذف الطفل',
      `هل أنت متأكد من رغبتك في حذف ${childName}؟ سيتم حذف جميع بيانات التقدم.`,
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'حذف',
          style: 'destructive',
          onPress: () => removeChild(childId),
        },
      ]
    );
  };

  const handleSetActive = async (childId: string) => {
    await setActiveChild(childId);
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={styles.content}>
        {children.map((child) => {
          const avatar = AVATARS[child.avatarIndex];
          const isActive = child.id === activeChild?.id;

          return (
            <View
              key={child.id}
              style={[
                styles.childCard,
                { backgroundColor: theme.backgroundDefault },
                isActive && { borderColor: AppColors.primary, borderWidth: 2 },
              ]}
            >
              <View style={styles.childHeader}>
                <View style={[styles.avatar, { backgroundColor: avatar.color }]}>
                  <Feather name={avatar.icon as any} size={28} color="#FFFFFF" />
                </View>
                <View style={styles.childInfo}>
                  <ThemedText type="h4">{child.name}</ThemedText>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    {child.age} سنوات
                  </ThemedText>
                </View>
                {isActive && (
                  <View style={[styles.activeBadge, { backgroundColor: AppColors.primary + '20' }]}>
                    <ThemedText type="small" style={{ color: AppColors.primary }}>
                      نشط
                    </ThemedText>
                  </View>
                )}
              </View>

              <View style={styles.childStats}>
                {child.languageAge !== undefined && (
                  <View style={styles.statItem}>
                    <ThemedText type="small" style={{ color: theme.textSecondary }}>
                      العمر اللغوي
                    </ThemedText>
                    <ThemedText type="bodyBold" style={{ color: AppColors.primary }}>
                      {child.languageAge} سنوات
                    </ThemedText>
                  </View>
                )}
                <View style={styles.statItem}>
                  <ThemedText type="small" style={{ color: theme.textSecondary }}>
                    التقييم
                  </ThemedText>
                  <ThemedText
                    type="bodyBold"
                    style={{ color: child.assessmentCompleted ? AppColors.success : AppColors.warning }}
                  >
                    {child.assessmentCompleted ? 'مكتمل' : 'غير مكتمل'}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.childActions}>
                {!isActive && (
                  <Pressable
                    style={[styles.actionButton, { backgroundColor: AppColors.primary }]}
                    onPress={() => handleSetActive(child.id)}
                  >
                    <Feather name="check-circle" size={18} color="#FFFFFF" />
                    <ThemedText type="small" style={{ color: '#FFFFFF' }}>
                      تفعيل
                    </ThemedText>
                  </Pressable>
                )}
                <Pressable
                  style={[styles.actionButton, { backgroundColor: theme.backgroundSecondary }]}
                  onPress={() => navigation.navigate('Assessment', { childId: child.id })}
                >
                  <Feather name="clipboard" size={18} color={theme.text} />
                  <ThemedText type="small">إعادة التقييم</ThemedText>
                </Pressable>
                <Pressable
                  style={[styles.actionButton, { backgroundColor: AppColors.error + '20' }]}
                  onPress={() => handleRemoveChild(child.id, child.name)}
                >
                  <Feather name="trash-2" size={18} color={AppColors.error} />
                </Pressable>
              </View>
            </View>
          );
        })}

        <Pressable
          style={[styles.addButton, { borderColor: AppColors.primary }]}
          onPress={() => navigation.navigate('AddChild')}
        >
          <Feather name="plus-circle" size={24} color={AppColors.primary} />
          <ThemedText type="body" style={{ color: AppColors.primary }}>
            إضافة طفل جديد
          </ThemedText>
        </Pressable>
      </ScreenScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: Spacing.xl,
  },
  childCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  childHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  childInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  activeBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  childStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.05)',
    marginBottom: Spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  childActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'flex-end',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
});
