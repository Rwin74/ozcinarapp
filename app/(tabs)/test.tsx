import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Colors } from '@/constants/theme';
import { CustomButton } from '@/components/CustomButton';
import { ClipboardList, CheckCircle2 } from 'lucide-react-native';

export default function TestScreen() {
  const theme = Colors.light;
  
  const [started, setStarted] = useState(false);

  const steps = [
    'Test toplam 50 sorudan oluşmaktadır.',
    'Sınav süresi 45 dakikadır.',
    'Yanlış cevaplar doğruları götürmez.',
    'Geçme notu 70 puandır (en az 35 doğru).'
  ];

  if (started) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={[styles.title, { color: theme.text }]}>Soru Çözüm Ekranı</Text>
        <Text style={{ color: theme.icon, marginTop: 10 }}>Sorular buraya yüklenecek...</Text>
        <CustomButton 
          title="Testi Bitir" 
          type="outline" 
          onPress={() => setStarted(false)} 
          style={{ marginTop: 20, width: 200 }} 
        />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <ClipboardList size={64} color={theme.primary} />
        <Text style={[styles.title, { color: theme.text, marginTop: 16 }]}>Online E-Sınav Testi</Text>
        <Text style={[styles.subtitle, { color: theme.icon }]}>
          Gerçek sınav deneyimi ile kendinizi test edin.
        </Text>
      </View>

      <View style={[styles.card, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
        <Text style={[styles.cardTitle, { color: theme.text }]}>Sınav Kuralları</Text>
        
        {steps.map((step, index) => (
          <View key={index} style={styles.stepContainer}>
            <View style={styles.stepIcon}>
              <CheckCircle2 size={24} color={theme.secondary} />
            </View>
            <Text style={[styles.stepText, { color: theme.text }]}>{step}</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <CustomButton 
          title="Testi Başlat" 
          onPress={() => setStarted(true)} 
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingTop: 65,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 26,
    fontFamily: 'Poppins_700Bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.8,
  },
  card: {
    margin: 20,
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    marginBottom: 20,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  stepIcon: {
    marginRight: 12,
  },
  stepText: {
    fontSize: 15,
    fontFamily: 'Poppins_500Medium',
    flex: 1,
    lineHeight: 22,
  },
  footer: {
    padding: 20,
    paddingBottom: 40,
  },
});
