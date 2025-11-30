import React, { useState } from 'react';
import { StyleSheet, View, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import * as AuthSession from 'expo-auth-session';

import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius, AppColors, Typography } from '@/constants/theme';
import { AVATARS, UserType } from '@/types';

type RootStackParamList = {
  Welcome: undefined;
  Auth: { mode: 'login' | 'signup' };
  Main: undefined;
  AddChild: undefined;
};

type AuthScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Auth'>;
  route: RouteProp<RootStackParamList, 'Auth'>;
};

export default function AuthScreen({ navigation, route }: AuthScreenProps) {
  const { mode } = route.params;
  const { theme, isDark } = useTheme();
  const { signUp, signIn, signInWithGoogle } = useAuth();
  const insets = useSafeAreaInsets();

  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [userType, setUserType] = useState<UserType>('parent');
  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsLoading(true);
    try {
      const result = await AuthSession.startAsync({
        authUrl: `https://accounts.google.com/o/oauth2/v2/auth?client_id=YOUR_GOOGLE_CLIENT_ID&redirect_uri=${encodeURIComponent(AuthSession.getRedirectUrl())}&response_type=code&scope=openid email profile`,
      });
      
      if (result.type === 'success') {
        await signInWithGoogle({
          email: 'user@example.com',
          name: 'Google User',
        }, isLogin ? 'adult' : userType);
        
        if (!isLogin && userType === 'parent') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'AddChild' }],
          });
        } else {
          navigation.reset({
            index: 0,
            routes: [{ name: 'Main' }],
          });
        }
      }
    } catch (error) {
      Alert.alert('خطأ', 'فشل تسجيل الدخول عبر Google. يرجى المحاولة لاحقاً.');
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!email.trim()) {
      Alert.alert('خطأ', 'الرجاء إدخال البريد الإلكتروني');
      return;
    }

    if (!isLogin && !name.trim()) {
      Alert.alert('خطأ', 'الرجاء إدخال الاسم');
      return;
    }

    setIsLoading(true);
    try {
      if (isLogin) {
        const success = await signIn(email);
        if (!success) {
          Alert.alert('خطأ', 'لم يتم العثور على حساب بهذا البريد الإلكتروني');
        }
      } else {
        await signUp(name, email, userType);
        if (userType === 'parent') {
          navigation.reset({
            index: 0,
            routes: [{ name: 'AddChild' }],
          });
        }
      }
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ غير متوقع. الرجاء المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = [
    styles.input,
    {
      backgroundColor: theme.inputBackground,
      color: theme.text,
      borderColor: theme.inputBorder,
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Feather name="arrow-right" size={24} color={theme.text} />
        </Pressable>
        <ThemedText type="h2" style={styles.headerTitle}>
          {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'}
        </ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScreenKeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
      >
        {!isLogin && (
          <>
            <ThemedText type="bodyBold" style={styles.label}>
              نوع الحساب
            </ThemedText>
            <View style={styles.userTypeContainer}>
              <Pressable
                style={[
                  styles.userTypeButton,
                  { borderColor: userType === 'parent' ? AppColors.primary : theme.border },
                  userType === 'parent' && styles.userTypeButtonActive,
                ]}
                onPress={() => setUserType('parent')}
              >
                <Feather
                  name="users"
                  size={28}
                  color={userType === 'parent' ? AppColors.primary : theme.textSecondary}
                />
                <ThemedText
                  type="body"
                  style={[
                    styles.userTypeText,
                    userType === 'parent' && { color: AppColors.primary },
                  ]}
                >
                  ولي أمر
                </ThemedText>
              </Pressable>
              <Pressable
                style={[
                  styles.userTypeButton,
                  { borderColor: userType === 'adult' ? AppColors.primary : theme.border },
                  userType === 'adult' && styles.userTypeButtonActive,
                ]}
                onPress={() => setUserType('adult')}
              >
                <Feather
                  name="user"
                  size={28}
                  color={userType === 'adult' ? AppColors.primary : theme.textSecondary}
                />
                <ThemedText
                  type="body"
                  style={[
                    styles.userTypeText,
                    userType === 'adult' && { color: AppColors.primary },
                  ]}
                >
                  بالغ
                </ThemedText>
              </Pressable>
            </View>

            <ThemedText type="bodyBold" style={styles.label}>
              اختر صورة رمزية
            </ThemedText>
            <View style={styles.avatarsContainer}>
              {AVATARS.map((avatar, index) => (
                <Pressable
                  key={avatar.id}
                  style={[
                    styles.avatarButton,
                    { backgroundColor: avatar.color },
                    selectedAvatar === index && styles.avatarButtonActive,
                  ]}
                  onPress={() => setSelectedAvatar(index)}
                >
                  <Feather name={avatar.icon as any} size={24} color="#FFFFFF" />
                </Pressable>
              ))}
            </View>

            <ThemedText type="bodyBold" style={styles.label}>
              الاسم
            </ThemedText>
            <TextInput
              style={inputStyle}
              value={name}
              onChangeText={setName}
              placeholder="أدخل اسمك"
              placeholderTextColor={theme.textSecondary}
              textAlign="right"
              autoCapitalize="words"
              returnKeyType="next"
            />
          </>
        )}

        <ThemedText type="bodyBold" style={styles.label}>
          البريد الإلكتروني
        </ThemedText>
        <TextInput
          style={inputStyle}
          value={email}
          onChangeText={setEmail}
          placeholder="example@email.com"
          placeholderTextColor={theme.textSecondary}
          textAlign="right"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
        />

        <Pressable
          style={[
            styles.submitButton,
            { backgroundColor: AppColors.primary },
            isLoading && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <ThemedText type="button" style={styles.submitButtonText}>
              {isLogin ? 'دخول' : 'تسجيل'}
            </ThemedText>
          )}
        </Pressable>

        <View style={styles.dividerContainer}>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            أو
          </ThemedText>
          <View style={[styles.divider, { backgroundColor: theme.border }]} />
        </View>

        <Pressable
          style={[
            styles.googleButton,
            { borderColor: theme.border, backgroundColor: theme.backgroundSecondary },
            isLoading && styles.submitButtonDisabled,
          ]}
          onPress={handleGoogleSignIn}
          disabled={isLoading}
        >
          <Feather name="mail" size={20} color={theme.text} />
          <ThemedText type="button" style={{ color: theme.text, marginRight: Spacing.sm }}>
            {isLogin ? 'دخول عبر Google' : 'التسجيل عبر Google'}
          </ThemedText>
        </Pressable>

        <Pressable
          style={styles.switchModeButton}
          onPress={() => setIsLogin(!isLogin)}
        >
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            {isLogin ? 'ليس لديك حساب؟' : 'لديك حساب بالفعل؟'}
          </ThemedText>
          <ThemedText type="bodyBold" style={{ color: AppColors.primary, marginRight: Spacing.xs }}>
            {isLogin ? 'إنشاء حساب' : 'تسجيل الدخول'}
          </ThemedText>
        </Pressable>
      </ScreenKeyboardAwareScrollView>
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
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    textAlign: 'center',
  },
  placeholder: {
    width: 44,
  },
  scrollContent: {
    paddingTop: Spacing.lg,
  },
  label: {
    marginBottom: Spacing.sm,
    textAlign: 'right',
  },
  userTypeContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  userTypeButton: {
    flex: 1,
    height: 100,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  userTypeButtonActive: {
    backgroundColor: 'rgba(255, 107, 157, 0.1)',
  },
  userTypeText: {
    fontWeight: '500',
  },
  avatarsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  avatarButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarButtonActive: {
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  input: {
    height: Spacing.inputHeight,
    borderWidth: 1,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.body.fontSize,
    marginBottom: Spacing.xl,
  },
  submitButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.md,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: '#FFFFFF',
  },
  switchModeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xl,
    gap: Spacing.xs,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
    gap: Spacing.md,
  },
  divider: {
    flex: 1,
    height: 1,
  },
  googleButton: {
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: Spacing.sm,
  },
});
