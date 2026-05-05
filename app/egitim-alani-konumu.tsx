import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { Map, Navigation, Phone, Clock, Car } from 'lucide-react-native';

export default function EgitimAlaniKonumuScreen() {
  const theme = Colors.light;

  const openMap = () => {
    const lat = 37.7749;
    const lng = 29.0875;
    const label = 'Özçınar Sürücü Kursu - Eğitim Alanı';
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=${encodeURIComponent(label)}`;
    Linking.openURL(url);
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Eğitim Alanı Konumu', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#EDE9FE' }]}>
            <Map size={48} color="#6366F1" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Eğitim Alanı Konumu</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            Direksiyon eğitimlerinin verildiği uygulama alanımızın konumu ve detayları.
          </Text>
        </View>

        {/* Harita Kartı */}
        <TouchableOpacity 
          style={[styles.mapCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
          onPress={openMap}
          activeOpacity={0.8}
        >
          <View style={[styles.mapPlaceholder, { backgroundColor: '#EDE9FE' }]}>
            <Map size={64} color="#6366F1" />
            <Text style={styles.mapPlaceholderText}>Haritayı Aç</Text>
          </View>
          <View style={styles.mapOverlay}>
            <Navigation size={20} color="#FFF" />
            <Text style={styles.mapOverlayText}>Google Maps'te Aç</Text>
          </View>
        </TouchableOpacity>

        {/* Adres Bilgileri */}
        <View style={[styles.infoCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.infoTitle, { color: theme.text }]}>📍 Adres</Text>
          <Text style={[styles.infoText, { color: theme.icon }]}>
            Sümer Mahallesi, Eğitim Alanı Caddesi{'\n'}
            Merkezefendi / Denizli
          </Text>
        </View>

        {/* Çalışma Saatleri */}
        <View style={[styles.infoCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.infoTitle, { color: theme.text }]}>🕐 Eğitim Saatleri</Text>
          <View style={styles.scheduleRow}>
            <Clock size={16} color="#F59E0B" />
            <Text style={[styles.scheduleText, { color: theme.text }]}>Pazartesi - Cumartesi</Text>
            <Text style={[styles.scheduleTime, { color: theme.primary }]}>07:00 - 19:00</Text>
          </View>
          <View style={styles.scheduleRow}>
            <Clock size={16} color="#F59E0B" />
            <Text style={[styles.scheduleText, { color: theme.text }]}>Pazar</Text>
            <Text style={[styles.scheduleTime, { color: '#EF4444' }]}>Kapalı</Text>
          </View>
        </View>

        {/* Eğitim Alanı Özellikleri */}
        <View style={[styles.infoCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <Text style={[styles.infoTitle, { color: theme.text }]}>🚗 Eğitim Alanı Özellikleri</Text>
          {[
            'Geniş ve aydınlatılmış uygulama alanı',
            'Paralel park, L park ve geri manevra parkurları',
            'Rampa kalkış uygulama alanı',
            'Trafik işaretleri ile donatılmış güzergah',
            'Güvenlik kameraları ile 7/24 izlenen alan',
            'Yeni başlayanlar için ayrılmış özel bölge',
          ].map((item, index) => (
            <View key={index} style={styles.featureRow}>
              <Car size={16} color="#6366F1" />
              <Text style={[styles.featureText, { color: theme.text }]}>{item}</Text>
            </View>
          ))}
        </View>

        {/* İletişim */}
        <TouchableOpacity 
          style={[styles.callButton, { backgroundColor: '#6366F1' }]}
          onPress={() => Linking.openURL('tel:+902581234567')}
        >
          <Phone size={20} color="#FFF" />
          <Text style={styles.callButtonText}>Eğitim Alanı Hakkında Bilgi Alın</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  iconCircle: {
    width: 90, height: 90, borderRadius: 45,
    justifyContent: 'center', alignItems: 'center', marginBottom: 16,
  },
  title: {
    fontSize: 24, fontFamily: 'Poppins_700Bold', textAlign: 'center',
  },
  subtitle: {
    fontSize: 14, fontFamily: 'Poppins_400Regular',
    textAlign: 'center', marginTop: 8, lineHeight: 22,
  },
  mapCard: {
    marginHorizontal: 20, borderRadius: 16, borderWidth: 1,
    overflow: 'hidden', marginBottom: 16,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  mapPlaceholder: {
    height: 180, justifyContent: 'center', alignItems: 'center',
  },
  mapPlaceholderText: {
    fontSize: 14, fontFamily: 'Poppins_600SemiBold',
    color: '#6366F1', marginTop: 8,
  },
  mapOverlay: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    backgroundColor: '#6366F1', padding: 14, gap: 8,
  },
  mapOverlayText: {
    color: '#FFF', fontSize: 15, fontFamily: 'Poppins_600SemiBold',
  },
  infoCard: {
    marginHorizontal: 20, padding: 20, borderRadius: 16, borderWidth: 1,
    marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04, shadowRadius: 8, elevation: 2,
  },
  infoTitle: {
    fontSize: 16, fontFamily: 'Poppins_700Bold', marginBottom: 12,
  },
  infoText: {
    fontSize: 14, fontFamily: 'Poppins_400Regular', lineHeight: 22,
  },
  scheduleRow: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10,
  },
  scheduleText: {
    fontSize: 14, fontFamily: 'Poppins_500Medium', flex: 1,
  },
  scheduleTime: {
    fontSize: 14, fontFamily: 'Poppins_700Bold',
  },
  featureRow: {
    flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10,
  },
  featureText: {
    fontSize: 13, fontFamily: 'Poppins_500Medium', flex: 1, lineHeight: 20,
  },
  callButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    marginHorizontal: 20, padding: 16, borderRadius: 14, gap: 10,
    shadowColor: '#6366F1', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3, shadowRadius: 8, elevation: 5,
  },
  callButtonText: {
    color: '#FFF', fontSize: 15, fontFamily: 'Poppins_600SemiBold',
  },
});
