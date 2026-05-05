import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { AlertTriangle, OctagonAlert, CircleAlert, Info, Ban, ArrowUp, ArrowRight, TriangleAlert } from 'lucide-react-native';

const ISARET_GRUPLARI = [
  {
    grup: 'Tehlike Uyarı İşaretleri',
    renk: '#EF4444',
    bg: '#FEE2E2',
    icon: TriangleAlert,
    aciklama: 'Kırmızı kenarlı üçgen şeklindedir. Sürücüleri ileride karşılaşabilecekleri tehlikeler hakkında uyarır.',
    isaretler: [
      { ad: 'Sağa Tehlikeli Viraj', detay: 'İleride sağa doğru tehlikeli bir viraj bulunduğunu bildirir.' },
      { ad: 'Sola Tehlikeli Viraj', detay: 'İleride sola doğru tehlikeli bir viraj bulunduğunu bildirir.' },
      { ad: 'Kontrolsüz Kavşak', detay: 'İleride trafik işareti veya görevlisi bulunmayan bir kavşak olduğunu bildirir.' },
      { ad: 'Hemzemin Geçit (Bariyerli)', detay: 'İleride bariyerli hemzemin geçit olduğunu bildirir.' },
      { ad: 'Kaygan Yol', detay: 'Yol yüzeyinin kaygan olabileceğini bildirir.' },
      { ad: 'Düşen Kaya Tehlikesi', detay: 'Yol kenarından kaya düşme tehlikesi olduğunu bildirir.' },
    ],
  },
  {
    grup: 'Yasaklayıcı ve Kısıtlayıcı İşaretler',
    renk: '#DC2626',
    bg: '#FEE2E2',
    icon: Ban,
    aciklama: 'Kırmızı kenarlı daire şeklindedir. Belirli hareketleri yasaklar veya kısıtlar.',
    isaretler: [
      { ad: 'Giremez', detay: 'Taşıt trafiğine kapalı yolu gösterir.' },
      { ad: 'Durak ve Park Yapılamaz', detay: 'Yol kenarında durma ve park etme yasaktır.' },
      { ad: 'Azami Hız Sınırı', detay: 'İşaret üzerinde yazılı hızdan fazla hızla gidilemez.' },
      { ad: 'Geçme Yasağı', detay: 'Öndeki aracı geçmek yasaktır.' },
      { ad: 'Taşıt Giremez', detay: 'Her türlü motorlu taşıtın girişi yasaktır.' },
      { ad: 'Kornaya Basılmaz', detay: 'Belirtilen bölgede korna çalmak yasaktır.' },
    ],
  },
  {
    grup: 'Bilgi İşaretleri',
    renk: '#3B82F6',
    bg: '#DBEAFE',
    icon: Info,
    aciklama: 'Mavi zemin üzerine beyaz semboller içerir. Sürücülere yol ve çevre hakkında bilgi verir.',
    isaretler: [
      { ad: 'Otopark', detay: 'Park yapılabilecek alanı gösterir.' },
      { ad: 'Hastane', detay: 'Yakınlarda hastane olduğunu bildirir.' },
      { ad: 'Benzin İstasyonu', detay: 'Yakınlarda yakıt istasyonu olduğunu bildirir.' },
      { ad: 'Tek Yönlü Yol', detay: 'Yolun sadece bir yönde trafiğe açık olduğunu bildirir.' },
      { ad: 'Yaya Geçidi', detay: 'Yayaların karşıya geçebileceği alanı gösterir.' },
      { ad: 'İlk Yardım', detay: 'Yakında ilk yardım imkânı olduğunu bildirir.' },
    ],
  },
  {
    grup: 'Zorunluluk İşaretleri',
    renk: '#2563EB',
    bg: '#DBEAFE',
    icon: ArrowUp,
    aciklama: 'Mavi daire şeklindedir. Sürücülerin uyması zorunlu olan eylemleri gösterir.',
    isaretler: [
      { ad: 'İleri Mecburi Yön', detay: 'Yalnızca ileri yönde gidilmesi zorunludur.' },
      { ad: 'Sağa Mecburi Yön', detay: 'Yalnızca sağa dönülmesi zorunludur.' },
      { ad: 'Dönel Kavşak', detay: 'Kavşağa girerken sağdan dönülmesi zorunludur.' },
      { ad: 'Bisiklet Yolu', detay: 'Bisikletliler için ayrılmış yol olduğunu bildirir.' },
    ],
  },
];

export default function TrafikIsaretleriScreen() {
  const theme = Colors.light;
  return (
    <>
      <Stack.Screen options={{ title: 'Trafik İşaretleri', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
            <AlertTriangle size={48} color="#EF4444" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Trafik İşaretleri</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>Sınavda çıkacak tüm trafik işaretlerini öğrenin.</Text>
        </View>

        {ISARET_GRUPLARI.map((grup, gi) => (
          <View key={gi} style={{ marginBottom: 20 }}>
            <View style={[styles.grupHeader, { backgroundColor: grup.bg }]}>
              <grup.icon size={24} color={grup.renk} />
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={[styles.grupTitle, { color: grup.renk }]}>{grup.grup}</Text>
                <Text style={[styles.grupDesc, { color: theme.icon }]}>{grup.aciklama}</Text>
              </View>
            </View>
            {grup.isaretler.map((isaret, ii) => (
              <View key={ii} style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
                <View style={[styles.isaretIcon, { backgroundColor: grup.bg }]}>
                  <grup.icon size={20} color={grup.renk} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.isaretAd, { color: theme.text }]}>{isaret.ad}</Text>
                  <Text style={[styles.isaretDetay, { color: theme.icon }]}>{isaret.detay}</Text>
                </View>
              </View>
            ))}
          </View>
        ))}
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
  grupHeader: { marginHorizontal: 20, padding: 16, borderRadius: 14, flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  grupTitle: { fontSize: 15, fontFamily: 'Poppins_700Bold' },
  grupDesc: { fontSize: 11, fontFamily: 'Poppins_400Regular', lineHeight: 16, marginTop: 2 },
  card: { marginHorizontal: 20, padding: 14, borderRadius: 12, borderWidth: 1, marginBottom: 8, flexDirection: 'row', alignItems: 'center', gap: 12 },
  isaretIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  isaretAd: { fontSize: 13, fontFamily: 'Poppins_600SemiBold', marginBottom: 2 },
  isaretDetay: { fontSize: 11, fontFamily: 'Poppins_400Regular', lineHeight: 16 },
});
