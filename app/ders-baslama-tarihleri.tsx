import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { Calendar, Clock, Users, CheckCircle2 } from 'lucide-react-native';

const DERS_TARIHLERI = [
  {
    id: '1',
    donem: '2026 Haziran Dönemi',
    teoriBaslangic: '02 Haziran 2026',
    direksiyon: '16 Haziran 2026',
    sinav: '15 Temmuz 2026',
    kontenjan: 'Açık',
    kontenjanColor: '#10B981',
  },
  {
    id: '2',
    donem: '2026 Temmuz Dönemi',
    teoriBaslangic: '07 Temmuz 2026',
    direksiyon: '21 Temmuz 2026',
    sinav: '19 Ağustos 2026',
    kontenjan: 'Açık',
    kontenjanColor: '#10B981',
  },
  {
    id: '3',
    donem: '2026 Ağustos Dönemi',
    teoriBaslangic: '04 Ağustos 2026',
    direksiyon: '18 Ağustos 2026',
    sinav: '16 Eylül 2026',
    kontenjan: 'Sınırlı',
    kontenjanColor: '#F59E0B',
  },
  {
    id: '4',
    donem: '2026 Eylül Dönemi',
    teoriBaslangic: '01 Eylül 2026',
    direksiyon: '15 Eylül 2026',
    sinav: '14 Ekim 2026',
    kontenjan: 'Kayıt Alınıyor',
    kontenjanColor: '#3B82F6',
  },
];

export default function DersBaslamaTarihleriScreen() {
  const theme = Colors.light;

  return (
    <>
      <Stack.Screen options={{ title: 'Ders Başlama Tarihleri', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#FEF3C7' }]}>
            <Calendar size={48} color="#F59E0B" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Ders Başlama Tarihleri</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            Yaklaşan dönemlere ait teori dersi, direksiyon eğitimi ve sınav tarihleri aşağıda listelenmiştir.
          </Text>
        </View>

        {/* Bilgi Kutusu */}
        <View style={[styles.infoBox, { backgroundColor: '#EFF6FF', borderColor: '#BFDBFE' }]}>
          <Text style={[styles.infoText, { color: '#1E40AF' }]}>
            ℹ️  Teori dersleri haftanın 6 günü, 09:00 - 17:00 saatleri arasında verilmektedir. Direksiyon eğitimi randevusu kayıt sonrası planlanır.
          </Text>
        </View>

        {DERS_TARIHLERI.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <View style={styles.cardHeader}>
              <Text style={[styles.donemTitle, { color: theme.text }]}>{item.donem}</Text>
              <View style={[styles.badge, { backgroundColor: `${item.kontenjanColor}15` }]}>
                <Text style={[styles.badgeText, { color: item.kontenjanColor }]}>{item.kontenjan}</Text>
              </View>
            </View>

            <View style={styles.dateRow}>
              <View style={[styles.dateIcon, { backgroundColor: '#DBEAFE' }]}>
                <Clock size={16} color="#3B82F6" />
              </View>
              <View style={styles.dateInfo}>
                <Text style={[styles.dateLabel, { color: theme.icon }]}>Teori Ders Başlangıcı</Text>
                <Text style={[styles.dateValue, { color: theme.text }]}>{item.teoriBaslangic}</Text>
              </View>
            </View>

            <View style={styles.dateRow}>
              <View style={[styles.dateIcon, { backgroundColor: '#FEF3C7' }]}>
                <Users size={16} color="#F59E0B" />
              </View>
              <View style={styles.dateInfo}>
                <Text style={[styles.dateLabel, { color: theme.icon }]}>Direksiyon Eğitimi Başlangıcı</Text>
                <Text style={[styles.dateValue, { color: theme.text }]}>{item.direksiyon}</Text>
              </View>
            </View>

            <View style={styles.dateRow}>
              <View style={[styles.dateIcon, { backgroundColor: '#D1FAE5' }]}>
                <CheckCircle2 size={16} color="#10B981" />
              </View>
              <View style={styles.dateInfo}>
                <Text style={[styles.dateLabel, { color: theme.icon }]}>Tahmini Sınav Tarihi</Text>
                <Text style={[styles.dateValue, { color: theme.text }]}>{item.sinav}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins_700Bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
    paddingHorizontal: 10,
  },
  infoBox: {
    marginHorizontal: 20,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 20,
  },
  infoText: {
    fontSize: 13,
    fontFamily: 'Poppins_500Medium',
    lineHeight: 20,
  },
  card: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  donemTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_700Bold',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateInfo: {
    flex: 1,
  },
  dateLabel: {
    fontSize: 11,
    fontFamily: 'Poppins_400Regular',
  },
  dateValue: {
    fontSize: 14,
    fontFamily: 'Poppins_600SemiBold',
  },
});
