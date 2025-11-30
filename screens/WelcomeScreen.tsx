import React from 'react';
import { StyleSheet, View, Image, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ThemedText } from '@/components/ThemedText';
import { Spacing, BorderRadius, AppColors } from '@/constants/theme';

type RootStackParamList = {
  Welcome: undefined;
  Auth: { mode: 'login' | 'signup' };
};

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <LinearGradient
      colors={[AppColors.primary, '#FF8FAB']}
      style={styles.container}
    >
      <View style={[styles.content, { paddingTop: insets.top + Spacing.xl }]}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/icon.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.textContainer}>
          <ThemedText type="h1" style={styles.title}>
            نُطق
          </ThemedText>
          <ThemedText type="h3" style={styles.subtitle}>
            معالج النطق الذكي
          </ThemedText>
          <ThemedText type="body" style={styles.description}>
            تطبيقك الشامل لتقييم وعلاج مشاكل النطق والتأخر اللغوي
          </ThemedText>
        </View>

        <View style={styles.featuresContainer}>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Feather name="clipboard" size={24} color={AppColors.primary} />
            </View>
            <ThemedText type="small" style={styles.featureText}>
              تقييم شامل للغة
            </ThemedText>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Feather name="book-open" size={24} color={AppColors.primary} />
            </View>
            <ThemedText type="small" style={styles.featureText}>
              تمارين مصورة
            </ThemedText>
          </View>
          <View style={styles.featureItem}>
            <View style={styles.featureIcon}>
              <Feather name="users" size={24} color={AppColors.primary} />
            </View>
            <ThemedText type="small" style={styles.featureText}>
              استشاريون متخصصون
            </ThemedText>
          </View>
        </View>
      </View>

      <View style={[styles.buttonsContainer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => navigation.navigate('Auth', { mode: 'signup' })}
        >
          <ThemedText type="button" style={styles.primaryButtonText}>
            إنشاء حساب جديد
          </ThemedText>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => navigation.navigate('Auth', { mode: 'login' })}
        >
          <ThemedText type="button" style={styles.secondaryButtonText}>
            لدي حساب بالفعل
          </ThemedText>
        </Pressable>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xl,
  },
  logo: {
    width: 80,
    height: 80,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  title: {
    color: '#FFFFFF',
    fontSize: 48,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: Spacing.md,
  },
  description: {
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    paddingHorizontal: Spacing.xl,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: Spacing.xl,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  featureText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '500',
  },
  buttonsContainer: {
    paddingHorizontal: Spacing.xl,
    gap: Spacing.md,
  },
  primaryButton: {
    backgroundColor: '#FFFFFF',
    height: 52,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: AppColors.primary,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    height: 52,
    borderRadius: BorderRadius.md,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#FFFFFF',
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
});
