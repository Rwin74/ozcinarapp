import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Car, Bike, Truck, Bus } from 'lucide-react-native';
import { Stack } from 'expo-router';

const MOCK_DATA = [
  { id: '1', name: 'Moped', code: 'M', color: '#3498db', icon: Bike },
  { id: '2', name: 'Motosiklet', code: 'A1, A2, A', color: '#e74c3c', icon: Bike },
  { id: '3', name: 'ATV', code: 'B1', color: '#f39c12', icon: Car },
  { id: '4', name: 'Otomobil', code: 'B', color: '#2ecc71', icon: Car },
  { id: '5', name: 'Kamyon', code: 'C', color: '#9b59b6', icon: Truck },
  { id: '6', name: 'Otobüs', code: 'D', color: '#34495e', icon: Bus },
];

export default function EhliyetSiniflariScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  return (
    <>
      <Stack.Screen options={{ title: 'Ehliyet Sınıfları', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            Kurumumuzda verilen sürücü belgesi sınıfları ve detayları.
          </Text>
        </View>

        <View style={styles.gridContainer}>
          {MOCK_DATA.map((item) => (
            <TouchableOpacity key={item.id} style={[styles.card, { backgroundColor: theme.cardBackground }]}>
              <View style={[styles.iconContainer, { backgroundColor: `${item.color}15` }]}>
                <item.icon size={40} color={item.color} />
              </View>
              <Text style={[styles.classCode, { color: item.color }]}>{item.code}</Text>
              <Text style={[styles.className, { color: theme.text }]}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 30,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  card: {
    width: '46%',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: '2%',
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3.84,
    elevation: 2,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  classCode: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  className: {
    fontSize: 14,
    fontWeight: '600',
  },
});
