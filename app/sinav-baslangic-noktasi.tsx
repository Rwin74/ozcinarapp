import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { MapPin, Navigation, Phone, AlertCircle, Route } from 'lucide-react-native';

export default function SinavBaslangicNoktasiScreen() {
  const theme = Colors.light;
  const openMap = () => {
    Linking.openURL('https://www.google.com/maps/search/?api=1&query=37.7833,29.0947');
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Sınav Başlangıç Noktası', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
            <MapPin size={48} color="#EF4444" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Sınav Başlangıç Noktası</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            Direksiyon sınavının başladığı nokta ve güzergah bilgileri.
          </Text>
        </View>

        <TouchableOpacity style={[styles.mapCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]} onPress={openMap} activeOpacity={0.8}>
          <View style={[styles.mapPlaceholder, { backgroundColor: '#FEE2E2' }]}>
            <MapPin size={64} color="#EF4444" />
            <Text style={{ color: '#EF4444', fontFamily: 'Poppins_600SemiBold', marginTop: 8 }}>Başlangıç Noktasını Gör</Text>
          </View>
          <View style={[styles.mapOverlay, { backgroundColor: '#EF4444' }]}>
            <Navigation size={20} color="#FFF" />
            <Text style={styles.overlayText}>Google Maps'te Aç</Text>
          </View>
        </TouchableOpacity>

        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>📍 Başlangıç Noktası</Text>
          <Text style={[styles.cardText, { color: theme.icon }]}>Emniyet Müdürlüğü Trafik Tescil Şube Müdürlüğü Karşısı{'\n'}Pamukkale / Denizli</Text>
        </View>

        <View style={[styles.warningBox]}>
          <AlertCircle size={20} color="#F59E0B" />
          <Text style={styles.warningText}>Sınav saatinden en az 30 dakika önce başlangıç noktasında hazır olunuz.</Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>🛣️ Güzergah Bilgisi</Text>
          {['Güzergah toplam yaklaşık 8-10 km uzunluğundadır', 'Başlangıç ve bitiş noktası aynıdır', 'Çeşitli kavşaklar, dönel kavşak ve trafik ışıkları bulunur'].map((t, i) => (
            <View key={i} style={styles.row}><Route size={16} color="#3B82F6" /><Text style={[styles.rowText, { color: theme.text }]}>{t}</Text></View>
          ))}
        </View>

        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>✅ Sınav Günü Kontrol Listesi</Text>
          {['Nüfus cüzdanı / kimlik kartı (aslı)', 'Sağlık raporu (son 6 ay)', 'Sürücü kursu kimlik kartı', '1 adet vesikalık fotoğraf', 'Rahat ayakkabı giyin', 'Gözlük kullanıyorsanız yanınızda bulundurun'].map((t, i) => (
            <View key={i} style={styles.row}>
              <View style={styles.checkCircle}><Text style={{ color: '#10B981', fontSize: 12 }}>✓</Text></View>
              <Text style={[styles.rowText, { color: theme.text }]}>{t}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={[styles.callBtn, { backgroundColor: '#EF4444' }]} onPress={() => Linking.openURL('tel:+902581234567')}>
          <Phone size={20} color="#FFF" /><Text style={styles.callText}>Sınav Hakkında Bilgi Alın</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: 'center', paddingTop: 20, paddingHorizontal: 24, marginBottom: 20 },
  iconCircle: { width: 90, height: 90, borderRadius: 45, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontFamily: 'Poppins_700Bold', textAlign: 'center' },
  subtitle: { fontSize: 14, fontFamily: 'Poppins_400Regular', textAlign: 'center', marginTop: 8, lineHeight: 22 },
  mapCard: { marginHorizontal: 20, borderRadius: 16, borderWidth: 1, overflow: 'hidden', marginBottom: 16 },
  mapPlaceholder: { height: 160, justifyContent: 'center', alignItems: 'center' },
  mapOverlay: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 14, gap: 8 },
  overlayText: { color: '#FFF', fontSize: 15, fontFamily: 'Poppins_600SemiBold' },
  card: { marginHorizontal: 20, padding: 20, borderRadius: 16, borderWidth: 1, marginBottom: 16 },
  cardTitle: { fontSize: 16, fontFamily: 'Poppins_700Bold', marginBottom: 12 },
  cardText: { fontSize: 14, fontFamily: 'Poppins_400Regular', lineHeight: 22 },
  warningBox: { marginHorizontal: 20, padding: 14, borderRadius: 12, backgroundColor: '#FEF3C7', borderWidth: 1, borderColor: '#FCD34D', marginBottom: 16, flexDirection: 'row', gap: 10 },
  warningText: { fontSize: 13, fontFamily: 'Poppins_500Medium', color: '#92400E', lineHeight: 20, flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
  rowText: { fontSize: 13, fontFamily: 'Poppins_500Medium', flex: 1, lineHeight: 20 },
  checkCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#D1FAE5', justifyContent: 'center', alignItems: 'center' },
  callBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: 20, padding: 16, borderRadius: 14, gap: 10 },
  callText: { color: '#FFF', fontSize: 15, fontFamily: 'Poppins_600SemiBold' },
});
