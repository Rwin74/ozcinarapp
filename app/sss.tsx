import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { MessageCircleQuestion } from 'lucide-react-native';
import { AccordionList } from '@/components/AccordionList';

const SSS_DATA = [
  {
    title: 'Sürücü kursuna kaydolmak için hangi belgeler gerekli?',
    content: '• Nüfus cüzdanı veya kimlik kartı fotokopisi\n• 2 adet biyometrik vesikalık fotoğraf\n• Sağlık raporu (Aile hekiminden alınabilir)\n• İkametgah belgesi (e-Devlet üzerinden alınabilir)\n• Öğrenci ise öğrenci belgesi\n• 18 yaşını doldurmuş olmak (B sınıfı için)',
  },
  {
    title: 'Kurs süresi ne kadardır?',
    content: 'B sınıfı ehliyet için:\n• Teori dersleri: Toplam 24 saat (İlk Yardım, Trafik ve Çevre, Motor ve Araç Tekniği)\n• Direksiyon eğitimi: En az 16 saat\n• Toplam süre kayıt tarihinden itibaren ortalama 2-3 ay sürmektedir.',
  },
  {
    title: 'Ehliyet sınavı kaç aşamadan oluşur?',
    content: 'Ehliyet sınavı 2 aşamadan oluşur:\n\n1️⃣ E-Sınav (Elektronik Sınav): 50 soruluk çoktan seçmeli teori sınavı. Geçme notu 70 puandır (en az 35 doğru). Yanlışlar doğruyu götürmez.\n\n2️⃣ Direksiyon Sınavı: E-sınavı geçen adaylar direksiyon sınavına girer. Trafik içinde ve manevra parkurunda değerlendirilir.',
  },
  {
    title: 'Sınav ücreti ne kadardır?',
    content: 'Sınav ücretleri her yıl güncellenmektedir. Güncel harç ücretleri için uygulamamızdaki "Ehliyet Harçları" bölümüne bakabilir veya bizi arayabilirsiniz.\n\nÖdeme Ziraat Bankası üzerinden yapılmaktadır.',
  },
  {
    title: 'Sınavda başarısız olursam ne olur?',
    content: 'E-Sınavda başarısız olursanız:\n• 15 gün sonra tekrar sınava girebilirsiniz\n• Ek sınav ücreti ödemeniz gerekir\n\nDireksiyon sınavında başarısız olursanız:\n• 15 gün sonra tekrar sınava girebilirsiniz\n• Toplam 4 sınav hakkınız vardır\n• 4 sınavda da başarısız olursanız ek eğitim almanız gerekir',
  },
  {
    title: 'Direksiyon dersleri için randevu nasıl alınır?',
    content: 'Direksiyon dersi randevusu için:\n• Uygulamamızdaki "Randevu" sekmesinden TC kimlik numaranız ile giriş yapabilirsiniz\n• Kursumuza şahsen gelebilirsiniz\n• Telefon ile arayarak randevu alabilirsiniz\n\nRandevular eğitmeninizle koordineli olarak planlanır.',
  },
  {
    title: 'Hangi ehliyet sınıfları için eğitim veriyorsunuz?',
    content: '• M Sınıfı - Moped\n• A1, A2, A Sınıfı - Motosiklet\n• B1 Sınıfı - ATV\n• B Sınıfı - Otomobil\n• C Sınıfı - Kamyon\n• D Sınıfı - Otobüs\n\nDetaylı bilgi için "Ehliyet Sınıfları" sayfamıza bakabilirsiniz.',
  },
  {
    title: 'Kurs ücretini taksitle ödeyebilir miyim?',
    content: 'Evet! Kurs ücretini taksitle ödeyebilirsiniz:\n• Nakit ödemelerde indirim uygulanmaktadır\n• Kredi kartına 3-6 taksit imkânı\n• Kayıt sırasında peşinat + kalan taksitler şeklinde ödeme planı yapılabilir\n\nDetaylı bilgi için şubelerimizi ziyaret ediniz.',
  },
  {
    title: 'Eğitim aracı olarak hangi araçları kullanıyorsunuz?',
    content: 'Eğitim filomuzda:\n• B sınıfı için: Fiat Egea, Renault Clio (Manuel ve Otomatik vites)\n• Motosiklet için: Honda CB125\n• Tüm araçlarımız çift pedallı ve sigortalıdır\n• Araçlarımız düzenli bakımdan geçirilmektedir',
  },
  {
    title: 'Şubeleriniz nerede? Çalışma saatleriniz nedir?',
    content: 'Denizli\'de 3 şubemiz bulunmaktadır:\n\n📍 Merkez Şube\n📍 Kampüs Şube\n📍 Adalet Şube\n\n🕐 Çalışma Saatleri:\nPazartesi - Cumartesi: 08:00 - 19:00\nPazar: Kapalı\n\nDetaylı adres bilgileri için "İletişim" sekmesine bakınız.',
  },
];

export default function SSSScreen() {
  const theme = Colors.light;
  return (
    <>
      <Stack.Screen options={{ title: 'Sık Sorulan Sorular', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#D1FAE5' }]}>
            <MessageCircleQuestion size={48} color="#10B981" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Sık Sorulan Sorular</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            Merak ettiğiniz soruların cevapları burada. Bulamadığınız bir şey olursa bizi arayın!
          </Text>
        </View>
        <View style={styles.listContainer}>
          <AccordionList items={SSS_DATA} />
        </View>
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
  subtitle: { fontSize: 14, fontFamily: 'Poppins_400Regular', textAlign: 'center', marginTop: 8, lineHeight: 22, paddingHorizontal: 10 },
  listContainer: { paddingHorizontal: 20 },
});
