import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { ClipboardList, UserCheck, CheckSquare, Headset } from 'lucide-react-native';

export default function TabLayout() {
  const theme = Colors.light;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: theme.tint,
        tabBarInactiveTintColor: theme.icon,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          backgroundColor: theme.cardBackground,
          borderTopWidth: 1,
          borderTopColor: theme.border,
          height: Platform.OS === 'ios' ? 88 : 68,
          paddingBottom: Platform.OS === 'ios' ? 28 : 12,
          paddingTop: 12,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          marginTop: 4,
          fontFamily: 'Poppins_500Medium',
        },
      }}>
      
      <Tabs.Screen
        name="randevu"
        options={{
          title: 'Randevu',
          tabBarIcon: ({ color, size }) => <ClipboardList size={size} color={color} />,
        }}
      />
      
      <Tabs.Screen
        name="sinav"
        options={{
          title: 'Sınav/Sonuç',
          tabBarIcon: ({ color, size }) => <UserCheck size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          title: 'Ana Sayfa',
          tabBarLabel: () => null,
          tabBarIcon: ({ focused }) => (
            <View style={[
              styles.floatingButton, 
              { backgroundColor: '#F24E1E' }
            ]}>
              <Text style={{ color: '#FFF', fontSize: 32, fontFamily: 'Poppins_700Bold', marginTop: -5 }}>Ö</Text>
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="test"
        options={{
          title: 'Online Test',
          tabBarIcon: ({ color, size }) => <CheckSquare size={size} color={color} />,
        }}
      />

      <Tabs.Screen
        name="iletisim"
        options={{
          title: 'İletişim',
          tabBarIcon: ({ color, size }) => <Headset size={size} color={color} />,
        }}
      />
      
    </Tabs>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Platform.OS === 'ios' ? 20 : 30,
    borderWidth: 4,
    borderColor: '#FFF',
    shadowColor: '#F24E1E',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
});
