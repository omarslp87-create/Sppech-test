import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Pressable, Switch, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage } from '@/utils/storage';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';

export default function SettingsScreen() {
  const { theme, isDark } = useTheme();
  const { user, deleteAccount } = useAuth();
  const navigation = useNavigation();

  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  const [dailyReminderTime, setDailyReminderTime] = useState('09:00');

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    const notifications = await storage.getNotificationsEnabled();
    const reminderTime = await storage.getDailyReminderTime();
    setNotificationsEnabled(notifications);
    if (reminderTime) {
      setDailyReminderTime(reminderTime);
    }
  };

  const handleNotificationsToggle = async (value: boolean) => {
    setNotificationsEnabled(value);
    await storage.setNotificationsEnabled(value);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'حذف الحساب',
      'هل أنت متأكد من رغبتك في حذف حسابك؟ سيتم حذف جميع البيانات بشكل نهائي.',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'حذف',
          style: 'destructive',
          onPress: async () => {
            await deleteAccount();
          },
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={styles.content}>
        <View style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            الإشعارات
          </ThemedText>
          
          <View style={styles.settingRow}>
            <Switch
              value={notificationsEnabled}
              onValueChange={handleNotificationsToggle}
              trackColor={{ false: theme.backgroundSecondary, true: AppColors.primary + '50' }}
              thumbColor={notificationsEnabled ? AppColors.primary : theme.textSecondary}
            />
            <View style={styles.settingInfo}>
              <ThemedText type="body">تفعيل الإشعارات</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                تلقي تذكيرات بالتمارين اليومية
              </ThemedText>
            </View>
          </View>

          {notificationsEnabled && (
            <View style={styles.settingRow}>
              <ThemedText type="body" style={{ color: AppColors.primary }}>
                {dailyReminderTime}
              </ThemedText>
              <View style={styles.settingInfo}>
                <ThemedText type="body">وقت التذكير اليومي</ThemedText>
              </View>
            </View>
          )}
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            الحساب
          </ThemedText>
          
          <View style={styles.accountInfo}>
            <View style={styles.infoRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                {user?.name}
              </ThemedText>
              <ThemedText type="body">الاسم</ThemedText>
            </View>
            <View style={styles.infoRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                {user?.email}
              </ThemedText>
              <ThemedText type="body">البريد الإلكتروني</ThemedText>
            </View>
            <View style={styles.infoRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                {user?.userType === 'parent' ? 'ولي أمر' : 'بالغ'}
              </ThemedText>
              <ThemedText type="body">نوع الحساب</ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            التطبيق
          </ThemedText>
          
          <Pressable style={styles.menuItem}>
            <Feather name="chevron-left" size={20} color={theme.textSecondary} />
            <View style={styles.menuItemContent}>
              <ThemedText type="body">سياسة الخصوصية</ThemedText>
              <Feather name="shield" size={20} color={theme.textSecondary} />
            </View>
          </Pressable>
          
          <Pressable style={styles.menuItem}>
            <Feather name="chevron-left" size={20} color={theme.textSecondary} />
            <View style={styles.menuItemContent}>
              <ThemedText type="body">شروط الاستخدام</ThemedText>
              <Feather name="file-text" size={20} color={theme.textSecondary} />
            </View>
          </Pressable>
          
          <View style={styles.versionRow}>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              1.0.0
            </ThemedText>
            <ThemedText type="body">إصدار التطبيق</ThemedText>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={[styles.sectionTitle, { color: AppColors.error }]}>
            منطقة الخطر
          </ThemedText>
          
          <Pressable
            style={[styles.dangerButton, { borderColor: AppColors.error }]}
            onPress={handleDeleteAccount}
          >
            <Feather name="trash-2" size={20} color={AppColors.error} />
            <ThemedText type="body" style={{ color: AppColors.error }}>
              حذف الحساب
            </ThemedText>
          </Pressable>
          
          <ThemedText type="small" style={[styles.dangerNote, { color: theme.textSecondary }]}>
            سيتم حذف جميع بياناتك بشكل نهائي ولن تتمكن من استعادتها
          </ThemedText>
        </View>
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
  section: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    textAlign: 'right',
    marginBottom: Spacing.lg,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  settingInfo: {
    flex: 1,
    alignItems: 'flex-end',
    marginLeft: Spacing.md,
  },
  accountInfo: {
    gap: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.05)',
  },
  menuItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: Spacing.md,
  },
  versionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
  },
  dangerNote: {
    textAlign: 'center',
    marginTop: Spacing.md,
  },
});
