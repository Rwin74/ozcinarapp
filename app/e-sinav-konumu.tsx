import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { Flag, Navigation, Phone, Monitor } from 'lucide-react-native';

export default function ESinavKonumuScreen() {
  const theme = Colors.light;
  const openMap = () => {
    Linking.openURL('https://www.google.com/maps/search/?api=1&query=37.7765,29.0860');
  };

  return (
    <>
      <Stack.Screen options={{ title: 'E-Sınav Konumu', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#DBEAFE' }]}>
            <Flag size={48} color="#3B82F6" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Elektronik Sınav Yeri</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            E-Sınav (Elektronik Sınav) merkezi konum ve bilgileri.
          </Text>
        </View>

        <TouchableOpacity style={[styles.mapCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]} onPress={openMap} activeOpacity={0.8}>
          <View style={[styles.mapPlaceholder, { backgroundColor: '#DBEAFE' }]}>
            <Flag size={64} color="#3B82F6" />
            <Text style={{ color: '#3B82F6', fontFamily: 'Poppins_600SemiBold', marginTop: 8 }}>E-Sınav Merkezini Gör</Text>
          </View>
          <View style={[styles.mapOverlay, { backgroundColor: '#3B82F6' }]}>
            <Navigation size={20} color="#FFF" />
            <Text style={styles.overlayText}>Google Maps'te Aç</Text>
          </View>
        </TouchableOpacity>

        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>📍 E-Sınav Merkezi Adresi</Text>
          <Text style={[styles.cardText, { color: theme.icon }]}>
            MTSK E-Sınav Merkezi{'\n'}Pamukkale Üniversitesi Kınıklı Kampüsü Yanı{'\n'}Pamukkale / Denizli
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>💻 E-Sınav Hakkında</Text>
          {[
            { icon: Monitor, text: 'Sınav bilgisayar ortamında çoktan seçmeli olarak yapılır', color: '#3B82F6' },
            { icon: Monitor, text: 'Toplam 50 soru sorulmaktadır', color: '#10B981' },
            { icon: Monitor, text: 'Sınav süresi 45 dakikadır', color: '#F59E0B' },
            { icon: Monitor, text: 'Geçme notu 70 puandır (en az 35 doğru)', color: '#EF4444' },
            { icon: Monitor, text: 'Yanlış cevaplar doğruları götürmez', color: '#8B5CF6' },
            { icon: Monitor, text: 'Sınav sonucu anında ekranda görüntülenir', color: '#06B6D4' },
          ].map((item, i) => (
            <View key={i} style={styles.row}>
              <item.icon size={16} color={item.color} />
              <Text style={[styles.rowText, { color: theme.text }]}>{item.text}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>📋 Sınava Gelirken Yanınızda Bulundurun</Text>
          {['Nüfus cüzdanı veya kimlik kartı (aslı)', 'Sürücü kursu kimlik kartı', 'Sınav giriş belgesi (varsa)'].map((t, i) => (
            <View key={i} style={styles.row}>
              <View style={styles.checkCircle}><Text style={{ color: '#10B981', fontSize: 12 }}>✓</Text></View>
              <Text style={[styles.rowText, { color: theme.text }]}>{t}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={[styles.callBtn, { backgroundColor: '#3B82F6' }]} onPress={() => Linking.openURL('tel:+902581234567')}>
          <Phone size={20} color="#FFF" /><Text style={styles.callText}>E-Sınav Hakkında Bilgi Alın</Text>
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
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
  rowText: { fontSize: 13, fontFamily: 'Poppins_500Medium', flex: 1, lineHeight: 20 },
  checkCircle: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#D1FAE5', justifyContent: 'center', alignItems: 'center' },
  callBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: 20, padding: 16, borderRadius: 14, gap: 10 },
  callText: { color: '#FFF', fontSize: 15, fontFamily: 'Poppins_600SemiBold' },
});
