import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Colors } from '@/constants/theme';
import { Stack } from 'expo-router';
import { Video, Play, ExternalLink, Clock } from 'lucide-react-native';

const VIDEOLAR = [
  {
    id: '1',
    title: 'Direksiyon Sınavı Tanıtım Videosu',
    description: 'Direksiyon sınavında sizden beklenen manevralar, park, geri geri gitme ve trafik kurallarına uyum.',
    duration: '12:34',
    url: 'https://www.youtube.com/watch?v=example1',
    category: 'Direksiyon',
    color: '#3B82F6',
  },
  {
    id: '2',
    title: 'E-Sınav (Elektronik Sınav) Nasıl Yapılır?',
    description: 'Elektronik sınav ortamı, soru tipleri, süre yönetimi ve sınavda dikkat edilmesi gerekenler.',
    duration: '08:15',
    url: 'https://www.youtube.com/watch?v=example2',
    category: 'E-Sınav',
    color: '#10B981',
  },
  {
    id: '3',
    title: 'Sınav Güzergahı Tanıtımı - Denizli',
    description: 'Denizli ili direksiyon sınav güzergahının detaylı tanıtımı ve dikkat edilmesi gereken noktalar.',
    duration: '15:42',
    url: 'https://www.youtube.com/watch?v=example3',
    category: 'Güzergah',
    color: '#F59E0B',
  },
  {
    id: '4',
    title: 'Paralel Park Nasıl Yapılır?',
    description: 'Sınavda en çok korkulan manevra olan paralel parkın adım adım anlatımı ve ipuçları.',
    duration: '10:08',
    url: 'https://www.youtube.com/watch?v=example4',
    category: 'Manevra',
    color: '#EF4444',
  },
  {
    id: '5',
    title: 'Geri Geri Park (L Park) Eğitimi',
    description: 'L park tekniği, referans noktaları ve sınavda yapılan yaygın hatalar.',
    duration: '09:20',
    url: 'https://www.youtube.com/watch?v=example5',
    category: 'Manevra',
    color: '#EF4444',
  },
  {
    id: '6',
    title: 'Sınav Öncesi Son Kontrol Listesi',
    description: 'Sınav gününde yanınızda olması gereken belgeler, araç kontrolü ve mental hazırlık.',
    duration: '06:45',
    url: 'https://www.youtube.com/watch?v=example6',
    category: 'Hazırlık',
    color: '#8B5CF6',
  },
];

export default function SinavTanitimVideolariScreen() {
  const theme = Colors.light;

  const openVideo = (url: string) => {
    Linking.openURL(url).catch(() => {
      // Fallback: open YouTube app or browser
    });
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Sınav Tanıtım Videoları', headerBackTitle: 'Geri' }} />
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: '#D1FAE5' }]}>
            <Video size={48} color="#10B981" />
          </View>
          <Text style={[styles.title, { color: theme.text }]}>Sınav Tanıtım Videoları</Text>
          <Text style={[styles.subtitle, { color: theme.icon }]}>
            Sınava hazırlanmanıza yardımcı olacak eğitim videoları. Videolara tıklayarak izleyebilirsiniz.
          </Text>
        </View>

        {VIDEOLAR.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={[styles.videoCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
            onPress={() => openVideo(video.url)}
            activeOpacity={0.7}
          >
            {/* Video Thumbnail Placeholder */}
            <View style={[styles.thumbnail, { backgroundColor: `${video.color}15` }]}>
              <View style={[styles.playButton, { backgroundColor: video.color }]}>
                <Play size={24} color="#FFF" fill="#FFF" />
              </View>
              <View style={styles.durationBadge}>
                <Clock size={10} color="#FFF" />
                <Text style={styles.durationText}>{video.duration}</Text>
              </View>
            </View>

            <View style={styles.videoInfo}>
              <View style={[styles.categoryBadge, { backgroundColor: `${video.color}15` }]}>
                <Text style={[styles.categoryText, { color: video.color }]}>{video.category}</Text>
              </View>
              <Text style={[styles.videoTitle, { color: theme.text }]} numberOfLines={2}>{video.title}</Text>
              <Text style={[styles.videoDesc, { color: theme.icon }]} numberOfLines={2}>{video.description}</Text>
              <View style={styles.watchRow}>
                <ExternalLink size={14} color={theme.primary} />
                <Text style={[styles.watchText, { color: theme.primary }]}>Videoyu İzle</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}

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
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: 'Poppins_700Bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  videoCard: {
    marginHorizontal: 20,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  thumbnail: {
    height: 140,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  durationBadge: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  durationText: {
    color: '#FFF',
    fontSize: 11,
    fontFamily: 'Poppins_500Medium',
  },
  videoInfo: {
    padding: 16,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: 'Poppins_600SemiBold',
  },
  videoTitle: {
    fontSize: 15,
    fontFamily: 'Poppins_700Bold',
    marginBottom: 4,
    lineHeight: 22,
  },
  videoDesc: {
    fontSize: 12,
    fontFamily: 'Poppins_400Regular',
    lineHeight: 18,
    marginBottom: 10,
  },
  watchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  watchText: {
    fontSize: 13,
    fontFamily: 'Poppins_600SemiBold',
  },
});
