import React, { useState } from 'react';
import { StyleSheet, View, Pressable, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp, useNavigation } from '@react-navigation/native';

import { ScreenScrollView } from '@/components/ScreenScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { getConsultantById } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { TimeSlot } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type ConsultantDetailScreenProps = {
  route: RouteProp<RootStackParamList, 'ConsultantDetail'>;
};

export default function ConsultantDetailScreen({ route }: ConsultantDetailScreenProps) {
  const { consultantId } = route.params;
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [selectedSlot, setSelectedSlot] = useState<TimeSlot | null>(null);

  const consultant = getConsultantById(consultantId);

  if (!consultant) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="body">لم يتم العثور على الاستشاري</ThemedText>
      </ThemedView>
    );
  }

  const availableSlots = consultant.availableSlots.filter(s => !s.isBooked);
  const groupedSlots = groupSlotsByDate(availableSlots);

  const handleBooking = () => {
    if (selectedSlot) {
      navigation.navigate('Booking', { consultantId, slotId: selectedSlot.id });
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ScreenScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileSection}>
          <View style={[styles.avatarLarge, { backgroundColor: AppColors.primary }]}>
            <Feather name="user" size={48} color="#FFFFFF" />
          </View>
          <ThemedText type="h2" style={styles.name}>
            {consultant.name}
          </ThemedText>
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            {consultant.title}
          </ThemedText>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={20} color={AppColors.accent} />
            <ThemedText type="h4" style={{ color: AppColors.accent, marginRight: Spacing.xs }}>
              {consultant.rating}
            </ThemedText>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              ({consultant.reviewCount} تقييم)
            </ThemedText>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            نبذة تعريفية
          </ThemedText>
          <ThemedText type="body" style={{ color: theme.textSecondary, textAlign: 'right', lineHeight: 24 }}>
            {consultant.bio}
          </ThemedText>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            التخصصات
          </ThemedText>
          <View style={styles.specialtiesContainer}>
            {consultant.specialties.map((specialty, index) => (
              <View
                key={index}
                style={[styles.specialtyBadge, { backgroundColor: AppColors.primary + '20' }]}
              >
                <ThemedText type="body" style={{ color: AppColors.primary }}>
                  {specialty}
                </ThemedText>
              </View>
            ))}
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.priceHeader}>
            <ThemedText type="h4">سعر الجلسة</ThemedText>
            <View style={styles.priceContainer}>
              <ThemedText type="h2" style={{ color: AppColors.primary }}>
                {consultant.pricePerSession}
              </ThemedText>
              <ThemedText type="body" style={{ color: theme.textSecondary }}>
                ريال
              </ThemedText>
            </View>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: theme.backgroundDefault }]}>
          <ThemedText type="h4" style={styles.sectionTitle}>
            المواعيد المتاحة
          </ThemedText>
          {Object.entries(groupedSlots).map(([date, slots]) => (
            <View key={date} style={styles.dateGroup}>
              <ThemedText type="bodyBold" style={styles.dateLabel}>
                {formatDate(date)}
              </ThemedText>
              <View style={styles.slotsContainer}>
                {slots.map((slot) => (
                  <Pressable
                    key={slot.id}
                    style={[
                      styles.slotButton,
                      {
                        backgroundColor:
                          selectedSlot?.id === slot.id
                            ? AppColors.primary
                            : theme.backgroundSecondary,
                        borderColor:
                          selectedSlot?.id === slot.id ? AppColors.primary : 'transparent',
                      },
                    ]}
                    onPress={() => setSelectedSlot(slot)}
                  >
                    <ThemedText
                      type="body"
                      style={{
                        color: selectedSlot?.id === slot.id ? '#FFFFFF' : theme.text,
                      }}
                    >
                      {slot.startTime}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {availableSlots.length === 0 && (
            <ThemedText type="body" style={{ color: theme.textSecondary, textAlign: 'center' }}>
              لا توجد مواعيد متاحة حالياً
            </ThemedText>
          )}
        </View>
      </ScreenScrollView>

      {selectedSlot && (
        <View style={[styles.bookingBar, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.selectedInfo}>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              الموعد المختار
            </ThemedText>
            <ThemedText type="bodyBold">
              {formatDate(selectedSlot.date)} - {selectedSlot.startTime}
            </ThemedText>
          </View>
          <Pressable
            style={[styles.bookButton, { backgroundColor: AppColors.primary }]}
            onPress={handleBooking}
          >
            <ThemedText type="button" style={{ color: '#FFFFFF' }}>
              حجز الموعد
            </ThemedText>
          </Pressable>
        </View>
      )}
    </ThemedView>
  );
}

function groupSlotsByDate(slots: TimeSlot[]): Record<string, TimeSlot[]> {
  return slots.reduce((groups, slot) => {
    const date = slot.date;
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(slot);
    return groups;
  }, {} as Record<string, TimeSlot[]>);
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
  profileSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  name: {
    marginBottom: Spacing.xs,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  card: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    textAlign: 'right',
    marginBottom: Spacing.md,
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'flex-end',
  },
  specialtyBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.xs,
  },
  dateGroup: {
    marginBottom: Spacing.lg,
  },
  dateLabel: {
    textAlign: 'right',
    marginBottom: Spacing.sm,
  },
  slotsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'flex-end',
  },
  slotButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
  },
  bookingBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.lg,
    paddingBottom: Spacing['2xl'],
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
  },
  selectedInfo: {
    alignItems: 'flex-end',
  },
  bookButton: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
  },
});
