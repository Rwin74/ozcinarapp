import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function IletisimScreen() {
  const theme = Colors.light;
  
  const [activeTab, setActiveTab] = useState('Hepsi');
  const branches = ['Hepsi', 'Merkez', 'Kampüs', 'Adalet'];

  const handleLink = (url: string) => {
    Linking.openURL(url).catch(err => console.error("Couldn't load page", err));
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: theme.text }]}>İletişim & Şubeler</Text>
        <Text style={[styles.subtitle, { color: theme.icon }]}>Bize her zaman ulaşabilirsiniz.</Text>
      </View>

      {/* İletişim Kartları */}
      <View style={styles.contactGrid}>
        <TouchableOpacity style={[styles.contactCard, { backgroundColor: theme.cardBackground }]} onPress={() => handleLink('tel:+905555555555')}>
          <Phone size={32} color={theme.primary} />
          <Text style={[styles.contactTitle, { color: theme.text }]}>Telefon</Text>
          <Text style={[styles.contactDesc, { color: theme.icon }]}>Pzt-Cmt 09:00 - 19:00</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.contactCard, { backgroundColor: theme.cardBackground }]} onPress={() => handleLink('whatsapp://send?text=Merhaba&phone=+905555555555')}>
          <MessageCircle size={32} color="#25D366" />
          <Text style={[styles.contactTitle, { color: theme.text }]}>WhatsApp</Text>
          <Text style={[styles.contactDesc, { color: theme.icon }]}>Hızlı Destek</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.contactCard, { backgroundColor: theme.cardBackground }]} onPress={() => handleLink('mailto:info@ozcinar.com')}>
          <Mail size={32} color={theme.secondary} />
          <Text style={[styles.contactTitle, { color: theme.text }]}>E-posta</Text>
          <Text style={[styles.contactDesc, { color: theme.icon }]}>info@ozcinar.com</Text>
        </TouchableOpacity>
      </View>

      {/* Sosyal Medya */}
      <View style={styles.socialContainer}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Bizi Takip Edin</Text>
        <View style={styles.socialRow}>
          <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.cardBackground }]}><FontAwesome name="instagram" size={24} color="#E1306C" /></TouchableOpacity>
          <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.cardBackground }]}><FontAwesome name="facebook" size={24} color="#1877F2" /></TouchableOpacity>
          <TouchableOpacity style={[styles.socialBtn, { backgroundColor: theme.cardBackground }]}><FontAwesome name="youtube-play" size={24} color="#FF0000" /></TouchableOpacity>
        </View>
      </View>

      {/* Şubeler Tabs */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Şubelerimiz</Text>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabContainer}>
        {branches.map(branch => (
          <TouchableOpacity 
            key={branch}
            style={[
              styles.tab, 
              { backgroundColor: activeTab === branch ? theme.primary : theme.cardBackground }
            ]}
            onPress={() => setActiveTab(branch)}
          >
            <Text style={[
              styles.tabText, 
              { color: activeTab === branch ? '#FFF' : theme.text }
            ]}>
              {branch}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Şube Listesi Mock */}
      <View style={styles.branchList}>
        {[1, 2].map((_, i) => (
          <View key={i} style={[styles.branchCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <View style={styles.branchHeader}>
              <MapPin color={theme.primary} size={24} />
              <Text style={[styles.branchTitle, { color: theme.text }]}>
                {activeTab === 'Hepsi' ? (i === 0 ? 'Merkez Şube' : 'Kampüs Şube') : `${activeTab} Şube`}
              </Text>
            </View>
            <Text style={[styles.branchAddress, { color: theme.icon }]}>
              Örnek Mahallesi, Sürücü Caddesi No:123 Merkez/Denizli
            </Text>
            <TouchableOpacity>
              <Text style={[styles.mapLink, { color: theme.primary }]}>Haritada Göster</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 65,
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Poppins_400Regular',
    marginTop: 8,
    opacity: 0.8,
  },
  contactGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  contactCard: {
    width: '47%',
    padding: 24,
    borderRadius: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  contactTitle: {
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
    marginTop: 12,
  },
  contactDesc: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    marginTop: 4,
  },
  socialContainer: {
    paddingHorizontal: 24,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 22,
    fontFamily: 'Poppins_700Bold',
    marginBottom: 15,
  },
  socialRow: {
    flexDirection: 'row',
    gap: 15,
  },
  socialBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 2,
  },
  sectionHeader: {
    paddingHorizontal: 24,
  },
  tabContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 24,
    marginRight: 10,
  },
  tabText: {
    fontFamily: 'Poppins_600SemiBold',
  },
  branchList: {
    paddingHorizontal: 24,
  },
  branchCard: {
    padding: 20,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'transparent',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  branchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  branchTitle: {
    fontSize: 18,
    fontFamily: 'Poppins_700Bold',
    marginLeft: 10,
  },
  branchAddress: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 22,
    marginBottom: 10,
  },
  mapLink: {
    fontSize: 14,
    fontFamily: 'Poppins_700Bold',
  },
});
