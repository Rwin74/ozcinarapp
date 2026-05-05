import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Stack } from 'expo-router';
import { AccordionList } from '@/components/AccordionList';

export default function EhliyetHarclariScreen() {
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];

  const harcData = [
    {
      title: 'A, A1, A2, F ve H (Motor) Sınıfları',
      price: '₺2.528,40',
      content: 'Harç Ücreti: ₺1.308,40\nDeğerli Kağıt Bedeli: ₺990,00\nVakıf Payı: ₺230,00\n\nToplam Ödenecek Tutar: ₺2.528,40',
    },
    {
      title: 'B Sınıfı Ehliyet',
      price: '₺5.165,45',
      content: 'Harç Ücreti: ₺3.945,45\nDeğerli Kağıt Bedeli: ₺990,00\nVakıf Payı: ₺230,00\n\nToplam Ödenecek Tutar: ₺5.165,45',
    },
    {
      title: 'Diğer Ehliyet Sınıfları',
      price: '₺7.803,53',
      content: 'B1, BE, C1, C1E, C, CE, D1, D1E, D, DE, G ve M sınıfları için:\n\nHarç Ücreti: ₺6.583,53\nDeğerli Kağıt Bedeli: ₺990,00\nVakıf Payı: ₺230,00\n\nToplam Ödenecek Tutar: ₺7.803,53',
    },
    {
      title: 'Ziraat Bankası İnternet Bankacılığı Harç Yatırma İşlemi',
      content: '1. Ziraat Mobil uygulamasına giriş yapın.\n2. Menüden "Ödemeler" sekmesine tıklayın.\n3. "Vergiler ve Resmi Kurumlar" seçeneğine gidin.\n4. "Sürücü Belgesi Tahsilatları"nı seçin.\n5. TC Kimlik numaranızı girerek ilgili harç ödemenizi gerçekleştirin.',
    }
  ];

  return (
    <>
      <Stack.Screen options={{ title: 'Ehliyet Harçları', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            2024 Yılı ehliyet harçları, değerli kağıt bedeli ve vakıf payı ücretleri aşağıda listelenmiştir.
          </Text>
        </View>

        <View style={styles.listContainer}>
          <AccordionList items={harcData} />
        </View>
        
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
    padding: 20,
    paddingTop: 30,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 24,
  },
  listContainer: {
    paddingHorizontal: 20,
  },
});
