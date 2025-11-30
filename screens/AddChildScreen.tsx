import React, { useState } from 'react';
import { StyleSheet, View, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius, AppColors, Typography } from '@/constants/theme';
import { AVATARS } from '@/types';

type RootStackParamList = {
  AddChild: undefined;
  Assessment: { childId?: string };
  Main: undefined;
};

type AddChildScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'AddChild'>;
};

export default function AddChildScreen({ navigation }: AddChildScreenProps) {
  const { theme } = useTheme();
  const { addChild, user } = useAuth();
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handleAddChild = async () => {
    if (!name.trim()) {
      Alert.alert('خطأ', 'الرجاء إدخال اسم الطفل');
      return;
    }

    const ageNum = parseInt(age);
    if (!age || isNaN(ageNum) || ageNum < 1 || ageNum > 18) {
      Alert.alert('خطأ', 'الرجاء إدخال عمر صحيح (1-18)');
      return;
    }

    setIsLoading(true);
    try {
      const child = await addChild(name, ageNum, selectedAvatar);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Assessment', params: { childId: child.id } }],
      });
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء إضافة الطفل');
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
        <View style={styles.placeholder} />
        <ThemedText type="h2" style={styles.headerTitle}>
          إضافة طفل
        </ThemedText>
        <View style={styles.placeholder} />
      </View>

      <ScreenKeyboardAwareScrollView
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.welcomeContainer}>
          <ThemedText type="h3" style={styles.welcomeText}>
            مرحباً {user?.name}
          </ThemedText>
          <ThemedText type="body" style={[styles.welcomeSubtext, { color: theme.textSecondary }]}>
            أضف معلومات طفلك للبدء في التقييم والعلاج
          </ThemedText>
        </View>

        <ThemedText type="bodyBold" style={styles.label}>
          اختر صورة رمزية للطفل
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
          اسم الطفل
        </ThemedText>
        <TextInput
          style={inputStyle}
          value={name}
          onChangeText={setName}
          placeholder="أدخل اسم الطفل"
          placeholderTextColor={theme.textSecondary}
          textAlign="right"
          autoCapitalize="words"
          returnKeyType="next"
        />

        <ThemedText type="bodyBold" style={styles.label}>
          عمر الطفل (بالسنوات)
        </ThemedText>
        <TextInput
          style={inputStyle}
          value={age}
          onChangeText={setAge}
          placeholder="مثال: 4"
          placeholderTextColor={theme.textSecondary}
          textAlign="right"
          keyboardType="number-pad"
          maxLength={2}
          returnKeyType="done"
        />

        <Pressable
          style={[
            styles.submitButton,
            { backgroundColor: AppColors.primary },
            isLoading && styles.submitButtonDisabled,
          ]}
          onPress={handleAddChild}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <ThemedText type="button" style={styles.submitButtonText}>
                إضافة الطفل وبدء التقييم
              </ThemedText>
              <Feather name="arrow-left" size={20} color="#FFFFFF" style={{ marginRight: Spacing.sm }} />
            </>
          )}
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
  headerTitle: {
    textAlign: 'center',
  },
  placeholder: {
    width: 44,
  },
  scrollContent: {
    paddingTop: Spacing.lg,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  welcomeText: {
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  welcomeSubtext: {
    textAlign: 'center',
  },
  label: {
    marginBottom: Spacing.sm,
    textAlign: 'right',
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
    flexDirection: 'row',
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
});
