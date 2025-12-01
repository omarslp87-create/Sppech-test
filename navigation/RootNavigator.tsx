import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/hooks/useTheme';
import { getCommonScreenOptions } from '@/navigation/screenOptions';

import WelcomeScreen from '@/screens/WelcomeScreen';
import AuthScreen from '@/screens/AuthScreen';
import AddChildScreen from '@/screens/AddChildScreen';
import AssessmentSelectionScreen from '@/screens/AssessmentSelectionScreen';
import InteractiveAssessmentScreen from '@/screens/InteractiveAssessmentScreen';
import AssessmentResultScreen from '@/screens/AssessmentResultScreen';
import TreatmentPlanScreen from '@/screens/TreatmentPlanScreen';
import MainTabNavigator from '@/navigation/MainTabNavigator';
import ExerciseDetailScreen from '@/screens/ExerciseDetailScreen';
import ConsultantDetailScreen from '@/screens/ConsultantDetailScreen';
import BookingScreen from '@/screens/BookingScreen';
import SettingsScreen from '@/screens/SettingsScreen';
import ManageChildrenScreen from '@/screens/ManageChildrenScreen';
import type { AssessmentType } from '@/types';

export type RootStackParamList = {
  Welcome: undefined;
  Auth: { mode: 'login' | 'signup' };
  AddChild: undefined;
  AssessmentSelection: undefined;
  Assessment: { assessmentType: AssessmentType };
  AssessmentResult: { resultId: string };
  TreatmentPlan: { childName: string; assessmentType: string; standardScore: number; clinicalCategory: string };
  Main: undefined;
  ExerciseDetail: { exerciseId: string; levelId: string; pathId: string };
  ConsultantDetail: { consultantId: string };
  Booking: { consultantId: string; slotId: string };
  Settings: undefined;
  ManageChildren: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { isAuthenticated, isLoading, user, activeChild } = useAuth();
  const { theme, isDark } = useTheme();

  if (isLoading) {
    return null;
  }

  const needsChild = user?.userType === 'parent' && !activeChild;
  const needsAssessment = activeChild && !activeChild.assessmentCompleted;

  return (
    <Stack.Navigator
      screenOptions={{
        ...getCommonScreenOptions({ theme, isDark, transparent: false }),
        headerShown: false,
      }}
    >
      {!isAuthenticated ? (
        <>
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen 
            name="Auth" 
            component={AuthScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
        </>
      ) : needsChild ? (
        <Stack.Screen name="AddChild" component={AddChildScreen} />
      ) : needsAssessment ? (
        <>
          <Stack.Screen name="AssessmentSelection" component={AssessmentSelectionScreen} />
          <Stack.Screen name="Assessment" component={InteractiveAssessmentScreen} />
          <Stack.Screen name="AssessmentResult" component={AssessmentResultScreen} />
          <Stack.Screen name="TreatmentPlan" component={TreatmentPlanScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Main" component={MainTabNavigator} />
          <Stack.Screen 
            name="ExerciseDetail" 
            component={ExerciseDetailScreen}
            options={{ 
              headerShown: true,
              headerTitle: 'التمرين',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen 
            name="ConsultantDetail" 
            component={ConsultantDetailScreen}
            options={{ 
              headerShown: true,
              headerTitle: 'الاستشاري',
            }}
          />
          <Stack.Screen 
            name="Booking" 
            component={BookingScreen}
            options={{ 
              headerShown: true,
              headerTitle: 'حجز موعد',
              animation: 'slide_from_bottom',
            }}
          />
          <Stack.Screen 
            name="Settings" 
            component={SettingsScreen}
            options={{ 
              headerShown: true,
              headerTitle: 'الإعدادات',
            }}
          />
          <Stack.Screen 
            name="ManageChildren" 
            component={ManageChildrenScreen}
            options={{ 
              headerShown: true,
              headerTitle: 'إدارة الأطفال',
            }}
          />
          <Stack.Screen 
            name="AssessmentSelection" 
            component={AssessmentSelectionScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
          <Stack.Screen 
            name="Assessment" 
            component={InteractiveAssessmentScreen}
            options={{ animation: 'slide_from_bottom' }}
          />
          <Stack.Screen 
            name="AssessmentResult" 
            component={AssessmentResultScreen}
          />
          <Stack.Screen name="AddChild" component={AddChildScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
