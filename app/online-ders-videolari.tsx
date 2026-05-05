import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { MonitorPlay, Play, ExternalLink, Clock } from 'lucide-react-native';

const VIDEOLAR = [
  { id: '1', title: 'İlk Yardım Eğitimi - Temel Bilgiler', desc: 'Kaza anında yapılması gerekenler ve temel ilk yardım uygulamaları.', dur: '18:30', cat: 'İlk Yardım', color: '#EF4444', url: 'https://youtube.com' },
  { id: '2', title: 'Trafik Kuralları ve İşaretler', desc: 'Trafik işaretleri, levhalar ve yer işaretlemelerinin anlamları.', dur: '22:15', cat: 'Trafik', color: '#3B82F6', url: 'https://youtube.com' },
  { id: '3', title: 'Motor ve Araç Tekniği', desc: 'Araç bakımı, motor çalışma prensibi ve temel arıza tespiti.', dur: '16:45', cat: 'Teknik', color: '#F59E0B', url: 'https://youtube.com' },
  { id: '4', title: 'Trafik Adabı ve Görgü Kuralları', desc: 'Trafikte nezaket, yol verme öncelikleri ve güvenli sürüş alışkanlıkları.', dur: '14:20', cat: 'Adab-ı Muaşeret', color: '#10B981', url: 'https://youtube.com' },
  { id: '5', title: 'Çevre Yolu ve Şehir İçi Sürüş', desc: 'Şehir içi ve şehir dışı sürüş teknikleri, hız limitleri.', dur: '20:10', cat: 'Sürüş', color: '#8B5CF6', url: 'https://youtube.com' },
  { id: '6', title: 'Kavşaklar ve Dönüş Kuralları', desc: 'Kavşak geçiş öncelikleri, sağa-sola dönüş ve U dönüşü.', dur: '12:55', cat: 'Trafik', color: '#3B82F6', url: 'https://youtube.com' },
  { id: '7', title: 'Park Teknikleri Eğitimi', desc: 'Paralel park, açılı park ve geri park teknikleri.', dur: '15:30', cat: 'Manevra', color: '#06B6D4', url: 'https://youtube.com' },
  { id: '8', title: 'Kış Şartlarında Sürüş', desc: 'Kaygan zemin, sis ve yağmurda güvenli sürüş teknikleri.', dur: '11:40', cat: 'Güvenlik', color: '#EF4444', url: 'https://youtube.com' },
];

export default function OnlineDersVideolariScreen() {
  const theme = Colors.light;
  return (
    <>
      <Stack.Screen options={{ title: 'Online Ders Videoları', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#DBEAFE' }]}>
            <MonitorPlay size={48} color="#3B82F6" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Online Ders Videoları</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>Teori derslerinizi online olarak da takip edebilirsiniz.</Text>
        </View>

        <View style={[styles.infoBox]}>
          <Text style={styles.infoText}>📚 Toplam {VIDEOLAR.length} adet ders videosu mevcuttur. Videolar düzenli olarak güncellenmektedir.</Text>
        </View>

        {VIDEOLAR.map((v) => (
          <TouchableOpacity key={v.id} style={[styles.videoCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]} onPress={() => Linking.openURL(v.url)} activeOpacity={0.7}>
            <View style={[styles.thumb, { backgroundColor: `${v.color}15` }]}>
              <View style={[styles.playBtn, { backgroundColor: v.color }]}><Play size={20} color="#FFF" fill="#FFF" /></View>
              <View style={styles.durBadge}><Clock size={10} color="#FFF" /><Text style={styles.durText}>{v.dur}</Text></View>
            </View>
            <View style={styles.info}>
              <View style={[styles.catBadge, { backgroundColor: `${v.color}15` }]}><Text style={[styles.catText, { color: v.color }]}>{v.cat}</Text></View>
              <Text style={[styles.vTitle, { color: theme.text }]} numberOfLines={2}>{v.title}</Text>
              <Text style={[styles.vDesc, { color: theme.icon }]} numberOfLines={2}>{v.desc}</Text>
              <View style={styles.watchRow}><ExternalLink size={14} color={theme.primary} /><Text style={[styles.watchText, { color: theme.primary }]}>Videoyu İzle</Text></View>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { alignItems: 'center', paddingTop: 20, paddingHorizontal: 24, marginBottom: 16 },
  iconCircle: { width: 90, height: 90, borderRadius: 45, justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontFamily: 'Poppins_700Bold', textAlign: 'center' },
  subtitle: { fontSize: 14, fontFamily: 'Poppins_400Regular', textAlign: 'center', marginTop: 8, lineHeight: 22 },
  infoBox: { marginHorizontal: 20, padding: 14, borderRadius: 12, backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#BFDBFE', marginBottom: 20 },
  infoText: { fontSize: 13, fontFamily: 'Poppins_500Medium', color: '#1E40AF', lineHeight: 20 },
  videoCard: { marginHorizontal: 20, borderRadius: 16, borderWidth: 1, marginBottom: 16, overflow: 'hidden' },
  thumb: { height: 120, justifyContent: 'center', alignItems: 'center', position: 'relative' },
  playBtn: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center' },
  durBadge: { position: 'absolute', bottom: 8, right: 8, backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, flexDirection: 'row', alignItems: 'center', gap: 4 },
  durText: { color: '#FFF', fontSize: 11, fontFamily: 'Poppins_500Medium' },
  info: { padding: 14 },
  catBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 8, marginBottom: 6 },
  catText: { fontSize: 11, fontFamily: 'Poppins_600SemiBold' },
  vTitle: { fontSize: 14, fontFamily: 'Poppins_700Bold', marginBottom: 4 },
  vDesc: { fontSize: 12, fontFamily: 'Poppins_400Regular', lineHeight: 18, marginBottom: 8 },
  watchRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  watchText: { fontSize: 13, fontFamily: 'Poppins_600SemiBold' },
});
