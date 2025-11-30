import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Pressable, FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { storage } from '@/utils/storage';
import { CONSULTANTS } from '@/data/therapyPaths';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';
import type { Consultant, Session } from '@/types';
import type { RootStackParamList } from '@/navigation/RootNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ConsultantsScreen() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();

  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeTab, setActiveTab] = useState<'consultants' | 'sessions'>('consultants');

  useEffect(() => {
    loadSessions();
  }, []);

  const loadSessions = async () => {
    const allSessions = await storage.getSessions();
    const userSessions = allSessions.filter(s => s.userId === user?.id);
    setSessions(userSessions);
  };

  const upcomingSessions = sessions.filter(s => s.status === 'upcoming');

  const renderConsultant = ({ item }: { item: Consultant }) => (
    <Pressable
      style={[styles.consultantCard, { backgroundColor: theme.backgroundDefault }]}
      onPress={() => navigation.navigate('ConsultantDetail', { consultantId: item.id })}
    >
      <View style={styles.consultantHeader}>
        <View style={[styles.avatarPlaceholder, { backgroundColor: AppColors.primary }]}>
          <Feather name="user" size={32} color="#FFFFFF" />
        </View>
        <View style={styles.consultantInfo}>
          <ThemedText type="h4">{item.name}</ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {item.title}
          </ThemedText>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={14} color={AppColors.accent} />
            <ThemedText type="small" style={{ color: AppColors.accent, marginRight: 4 }}>
              {item.rating}
            </ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              ({item.reviewCount} تقييم)
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={styles.specialtiesContainer}>
        {item.specialties.slice(0, 3).map((specialty, index) => (
          <View
            key={index}
            style={[styles.specialtyBadge, { backgroundColor: theme.backgroundSecondary }]}
          >
            <ThemedText type="small">{specialty}</ThemedText>
          </View>
        ))}
      </View>

      <View style={styles.consultantFooter}>
        <View style={styles.priceContainer}>
          <ThemedText type="h4" style={{ color: AppColors.primary }}>
            {item.pricePerSession} ريال
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            للجلسة
          </ThemedText>
        </View>
        <View style={styles.slotsContainer}>
          <Feather name="calendar" size={16} color={AppColors.success} />
          <ThemedText type="small" style={{ color: AppColors.success, marginRight: 4 }}>
            {item.availableSlots.filter(s => !s.isBooked).length} مواعيد متاحة
          </ThemedText>
        </View>
      </View>
    </Pressable>
  );

  const renderSession = ({ item }: { item: Session }) => {
    const consultant = CONSULTANTS.find(c => c.id === item.consultantId);
    
    return (
      <View style={[styles.sessionCard, { backgroundColor: theme.backgroundDefault }]}>
        <View style={styles.sessionHeader}>
          <View style={[styles.avatarSmall, { backgroundColor: AppColors.primary }]}>
            <Feather name="user" size={20} color="#FFFFFF" />
          </View>
          <View style={styles.sessionInfo}>
            <ThemedText type="bodyBold">{consultant?.name || 'الاستشاري'}</ThemedText>
            <ThemedText type="small" style={{ color: theme.textSecondary }}>
              {consultant?.title}
            </ThemedText>
          </View>
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor:
                  item.status === 'upcoming'
                    ? AppColors.success + '20'
                    : item.status === 'completed'
                    ? theme.backgroundSecondary
                    : AppColors.error + '20',
              },
            ]}
          >
            <ThemedText
              type="small"
              style={{
                color:
                  item.status === 'upcoming'
                    ? AppColors.success
                    : item.status === 'completed'
                    ? theme.textSecondary
                    : AppColors.error,
              }}
            >
              {item.status === 'upcoming'
                ? 'قادم'
                : item.status === 'completed'
                ? 'مكتمل'
                : 'ملغي'}
            </ThemedText>
          </View>
        </View>
        <View style={styles.sessionDetails}>
          <View style={styles.detailRow}>
            <Feather name="calendar" size={16} color={theme.textSecondary} />
            <ThemedText type="body" style={{ marginRight: Spacing.sm }}>
              {new Date(item.date).toLocaleDateString('ar-SA')}
            </ThemedText>
          </View>
          <View style={styles.detailRow}>
            <Feather name="clock" size={16} color={theme.textSecondary} />
            <ThemedText type="body" style={{ marginRight: Spacing.sm }}>
              {item.startTime} - {item.endTime}
            </ThemedText>
          </View>
        </View>
      </View>
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <ThemedText type="h2">الاستشاريون</ThemedText>
      </View>

      <View style={styles.tabsContainer}>
        <Pressable
          style={[
            styles.tab,
            {
              backgroundColor:
                activeTab === 'consultants' ? AppColors.primary : 'transparent',
              borderColor: AppColors.primary,
            },
          ]}
          onPress={() => setActiveTab('consultants')}
        >
          <ThemedText
            type="body"
            style={{
              color: activeTab === 'consultants' ? '#FFFFFF' : AppColors.primary,
              fontWeight: '600',
            }}
          >
            الاستشاريون
          </ThemedText>
        </Pressable>
        <Pressable
          style={[
            styles.tab,
            {
              backgroundColor: activeTab === 'sessions' ? AppColors.primary : 'transparent',
              borderColor: AppColors.primary,
            },
          ]}
          onPress={() => setActiveTab('sessions')}
        >
          <ThemedText
            type="body"
            style={{
              color: activeTab === 'sessions' ? '#FFFFFF' : AppColors.primary,
              fontWeight: '600',
            }}
          >
            جلساتي ({upcomingSessions.length})
          </ThemedText>
        </Pressable>
      </View>

      {activeTab === 'consultants' ? (
        <FlatList
          data={CONSULTANTS}
          renderItem={renderConsultant}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={sessions}
          renderItem={renderSession}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Feather name="calendar" size={48} color={theme.textSecondary} />
              <ThemedText type="body" style={{ color: theme.textSecondary, marginTop: Spacing.md }}>
                لا توجد جلسات محجوزة
              </ThemedText>
            </View>
          }
        />
      )}
    </ThemedView>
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
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    marginBottom: Spacing.lg,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 100,
    gap: Spacing.md,
  },
  consultantCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  consultantHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  consultantInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  specialtiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
    justifyContent: 'flex-end',
  },
  specialtyBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  consultantFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.05)',
  },
  priceContainer: {
    alignItems: 'flex-start',
  },
  slotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sessionCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  avatarSmall: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.md,
  },
  sessionInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  sessionDetails: {
    gap: Spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: Spacing['4xl'],
  },
});
