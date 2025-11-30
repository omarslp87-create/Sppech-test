import React, { useState } from 'react';
import { StyleSheet, View, Pressable, ActivityIndicator, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useNavigation } from '@react-navigation/native';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage, generateId } from '@/utils/storage';
import { getConsultantById } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { Session } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type BookingScreenProps = {
  route: RouteProp<RootStackParamList, 'Booking'>;
};

export default function BookingScreen({ route }: BookingScreenProps) {
  const { consultantId, slotId } = route.params;
  const { theme } = useTheme();
  const { user, activeChild } = useAuth();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const insets = useSafeAreaInsets();

  const [isLoading, setIsLoading] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const consultant = getConsultantById(consultantId);
  const slot = consultant?.availableSlots.find(s => s.id === slotId);

  if (!consultant || !slot) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="body">خطأ في تحميل البيانات</ThemedText>
      </ThemedView>
    );
  }

  const handleConfirmBooking = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      const session: Session = {
        id: generateId(),
        consultantId,
        userId: user?.id || '',
        childId: activeChild?.id,
        slotId,
        date: slot.date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        status: 'upcoming',
        createdAt: new Date().toISOString(),
      };

      await storage.addSession(session);
      setIsConfirmed(true);
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء الحجز. الرجاء المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  if (isConfirmed) {
    return (
      <ThemedView style={styles.container}>
        <View style={styles.successContainer}>
          <View style={[styles.successIcon, { backgroundColor: AppColors.success }]}>
            <Feather name="check-circle" size={64} color="#FFFFFF" />
          </View>
          <ThemedText type="h2" style={styles.successTitle}>
            تم الحجز بنجاح
          </ThemedText>
          <ThemedText type="body" style={[styles.successMessage, { color: theme.textSecondary }]}>
            تم تأكيد موعدك مع {consultant.name}
          </ThemedText>

          <View style={[styles.bookingDetails, { backgroundColor: theme.backgroundDefault }]}>
            <View style={styles.detailRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                التاريخ
              </ThemedText>
              <ThemedText type="bodyBold">
                {formatDate(slot.date)}
              </ThemedText>
            </View>
            <View style={styles.detailRow}>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                الوقت
              </ThemedText>
              <ThemedText type="bodyBold">
                {slot.startTime} - {slot.endTime}
              </ThemedText>
            </View>
          </View>

          <Pressable
            style={[styles.doneButton, { backgroundColor: AppColors.primary }]}
            onPress={() => navigation.navigate('Main')}
          >
            <ThemedText type="button" style={{ color: '#FFFFFF' }}>
              العودة للرئيسية
            </ThemedText>
          </Pressable>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={styles.content}>
        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            تفاصيل الموعد
          </ThemedText>
          
          <View style={styles.consultantRow}>
            <View style={[styles.avatarSmall, { backgroundColor: AppColors.primary }]}>
              <Feather name="user" size={24} color="#FFFFFF" />
            </View>
            <View style={styles.consultantInfo}>
              <ThemedText type="bodyBold">{consultant.name}</ThemedText>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {consultant.title}
              </ThemedText>
            </View>
          </View>

          <View style={styles.detailsContainer}>
            <View style={styles.detailItem}>
              <View style={[styles.detailIcon, { backgroundColor: AppColors.secondary + '20' }]}>
                <Feather name="calendar" size={20} color={AppColors.secondary} />
              </View>
              <View style={styles.detailText}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  التاريخ
                </ThemedText>
                <ThemedText type="bodyBold">
                  {formatDate(slot.date)}
                </ThemedText>
              </View>
            </View>
            
            <View style={styles.detailItem}>
              <View style={[styles.detailIcon, { backgroundColor: AppColors.accent + '20' }]}>
                <Feather name="clock" size={20} color={AppColors.accent} />
              </View>
              <View style={styles.detailText}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  الوقت
                </ThemedText>
                <ThemedText type="bodyBold">
                  {slot.startTime} - {slot.endTime}
                </ThemedText>
              </View>
            </View>
          </View>
        </View>

        {activeChild && (
          <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
            <ThemedText type="h4" style={styles.sectionTitle}>
              الجلسة للطفل
            </ThemedText>
            <ThemedText type="bodyBold" style={{ textAlign: 'right' }}>
              {activeChild.name}
            </ThemedText>
          </View>
        )}

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            ملخص الدفع
          </ThemedText>
          <View style={styles.paymentRow}>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              سعر الجلسة
            </ThemedText>
            <ThemedText type="bodyBold">
              {consultant.pricePerSession} ريال
            </ThemedText>
          </View>
          <View style={[styles.paymentRow, styles.totalRow]}>
            <ThemedText type="h4">المجموع</ThemedText>
            <ThemedText type="h3" style={{ color: AppColors.primary }}>
              {consultant.pricePerSession} ريال
            </ThemedText>
          </View>
        </View>

        <ThemedText type="small" style={[styles.disclaimer, { color: theme.textSecondary }]}>
          بالضغط على تأكيد الحجز، أنت توافق على شروط الخدمة وسياسة الإلغاء
        </ThemedText>
      </ScreenScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg, backgroundColor: theme.backgroundRoot }]}>
        <Pressable
          style={[
            styles.confirmButton,
            { backgroundColor: AppColors.primary },
            isLoading && styles.buttonDisabled,
          ]}
          onPress={handleConfirmBooking}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <ThemedText type="button" style={{ color: '#FFFFFF' }}>
                تأكيد الحجز
              </ThemedText>
              <Feather name="check" size={20} color="#FFFFFF" />
            </>
          )}
        </Pressable>
      </View>
    </ThemedView>
  );
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  };
  return date.toLocaleDateString('ar-SA', options);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingTop: Spacing.xl,
  },
  card: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    textAlign: 'right',
    marginBottom: Spacing.lg,
  },
  consultantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatarSmall: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  consultantInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  detailsContainer: {
    gap: Spacing.md,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  detailText: {
    flex: 1,
    alignItems: 'flex-end',
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
    marginTop: Spacing.sm,
    paddingTop: Spacing.md,
  },
  disclaimer: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.md,
  },
  confirmButton: {
    height: 56,
    borderRadius: BorderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  successIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  successTitle: {
    marginBottom: Spacing.sm,
  },
  successMessage: {
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  bookingDetails: {
    width: '100%',
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  doneButton: {
    width: '100%',
    height: 56,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
