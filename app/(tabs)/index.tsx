import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Colors } from '@/constants/theme';
import { 
  BookOpen, Target, Clock, Video, 
  Map, MapPin, Flag, MonitorPlay, AlertTriangle, MessageCircleQuestion 
} from 'lucide-react-native';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

export default function DashboardScreen() {
  const theme = Colors.light;
  
  // Custom primary color based on Özçınar brand
  const brandPrimary = '#F24E1E'; 

  return (
    <View style={styles.mainContainer}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false} bounces={false}>
        
        {/* Header - Vibrant Brand Color Background */}
        <View style={[styles.header, { backgroundColor: brandPrimary }]}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>Özçınar</Text>
            <Text style={styles.logoSubText}>S Ü R Ü C Ü   K U R S U</Text>
          </View>
        </View>

        <View style={styles.content}>
          {/* Haberler Section */}
          <View style={styles.sectionHeader}>
            <BookOpen color="#333" size={20} style={{ marginRight: 8 }} />
            <Text style={styles.sectionTitle}>Haberler</Text>
          </View>
          
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.newsContainer} contentContainerStyle={{ paddingHorizontal: 15 }}>
            <View style={[styles.newsCard, { borderColor: brandPrimary, borderWidth: 2 }]}>
              <View style={[styles.newsImagePlaceholder, { backgroundColor: '#E2E8F0' }]} />
              <Text style={styles.newsTitle} numberOfLines={2}>Trafik Eğitimlerinde Simülatör Kullanımı</Text>
            </View>
            <View style={styles.newsCard}>
              <View style={[styles.newsImagePlaceholder, { backgroundColor: '#CBD5E1' }]} />
              <Text style={styles.newsTitle} numberOfLines={2}>21-22 Şubat Sınav Sonuçları</Text>
            </View>
          </ScrollView>

          {/* Quick Menu Grid */}
          <View style={styles.gridWrapper}>
            
            {/* Row 1 */}
            <View style={styles.row}>
              <TouchableOpacity style={styles.card3} onPress={() => router.push('/sinav')}>
                <Target color="#3B82F6" size={32} strokeWidth={1.5} />
                <Text style={styles.cardTextCentered}>Sınav Sonucu Sorgula</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.card3} onPress={() => router.push('/ders-baslama-tarihleri')}>
                <Clock color="#F59E0B" size={32} strokeWidth={1.5} />
                <Text style={styles.cardTextCentered}>Ders Başlama Tarihleri</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.card3} onPress={() => router.push('/sinav-tanitim-videolari')}>
                <Video color="#10B981" size={32} strokeWidth={1.5} />
                <Text style={styles.cardTextCentered}>Sınav Tanıtım Videoları</Text>
              </TouchableOpacity>
            </View>

            {/* Row 2 */}
            <View style={styles.row}>
              <TouchableOpacity style={styles.card2} onPress={() => router.push('/egitim-alani-konumu')}>
                <Map color="#6366F1" size={32} strokeWidth={1.5} style={{ marginRight: 10 }} />
                <Text style={styles.cardTextLeft}>Eğitim Alanı Konumu</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.card2} onPress={() => router.push('/sinav-baslangic-noktasi')}>
                <MapPin color="#EF4444" size={32} strokeWidth={1.5} style={{ marginRight: 10 }} />
                <Text style={styles.cardTextLeft}>Sınav Başlangıç Noktası</Text>
              </TouchableOpacity>
            </View>

            {/* Row 3 */}
            <TouchableOpacity style={styles.card1} onPress={() => router.push('/e-sinav-konumu')}>
              <Flag color="#3B82F6" size={32} strokeWidth={1.5} style={{ marginRight: 15 }} />
              <Text style={styles.cardTextLeft}>Elektronik Sınav Yeri (E-Sınav Konumu)</Text>
            </TouchableOpacity>

            {/* Row 4 */}
            <View style={styles.row}>
              <TouchableOpacity style={styles.card3} onPress={() => router.push('/online-ders-videolari')}>
                <MonitorPlay color="#3B82F6" size={32} strokeWidth={1.5} />
                <Text style={styles.cardTextCentered}>Online Ders Videoları</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.card3} onPress={() => router.push('/trafik-isaretleri')}>
                <AlertTriangle color="#EF4444" size={32} strokeWidth={1.5} />
                <Text style={styles.cardTextCentered}>Trafik İşaretleri</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.card3} onPress={() => router.push('/sss')}>
                <MessageCircleQuestion color="#10B981" size={32} strokeWidth={1.5} />
                <Text style={styles.cardTextCentered}>Sık Sorulan Sorular</Text>
              </TouchableOpacity>
            </View>

          </View>
        </View>
        
        <View style={{ height: 120 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#F5F7FA', // Very light gray background like reference
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 25,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  logoContainer: {
    alignItems: 'center',
  },
  logoText: {
    color: '#FFF',
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    letterSpacing: 1,
    marginBottom: -5,
  },
  logoSubText: {
    color: '#FFF',
    fontSize: 8,
    fontFamily: 'Poppins_600SemiBold',
    opacity: 0.9,
  },
  content: {
    marginTop: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    color: '#333',
  },
  newsContainer: {
    marginBottom: 20,
  },
  newsCard: {
    width: 160,
    backgroundColor: '#FFF',
    borderRadius: 12,
    marginRight: 15,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  newsImagePlaceholder: {
    height: 100,
    width: '100%',
  },
  newsTitle: {
    padding: 12,
    fontSize: 12,
    fontFamily: 'Poppins_600SemiBold',
    color: '#475569',
    textAlign: 'center',
  },
  gridWrapper: {
    paddingHorizontal: 15,
    gap: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  card3: {
    flex: 1,
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minHeight: 100,
  },
  card2: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    minHeight: 80,
  },
  card1: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardTextCentered: {
    fontSize: 11,
    fontFamily: 'Poppins_500Medium',
    color: '#475569',
    textAlign: 'center',
    marginTop: 10,
  },
  cardTextLeft: {
    fontSize: 12,
    fontFamily: 'Poppins_500Medium',
    color: '#475569',
    flex: 1,
  },
});
