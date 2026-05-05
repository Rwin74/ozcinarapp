import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { Colors } from '@/constants/theme';
import { CustomInput } from '@/components/CustomInput';
import { CustomButton } from '@/components/CustomButton';
import { UserCheck } from 'lucide-react-native';

export default function RandevuScreen() {
  const theme = Colors.light;
  
  const [tcIdentity, setTcIdentity] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      alert('Sisteme giriş yapıldı (Mock)');
    }, 1000);
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: theme.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <UserCheck size={64} color={theme.primary} />
        </View>
        
        <Text style={[styles.title, { color: theme.text }]}>Randevu Sistemi</Text>
        <Text style={[styles.subtitle, { color: theme.icon }]}>
          Sürücü eğitim ve araç randevularınızı almak için sisteme giriş yapın.
        </Text>

        <CustomInput 
          label="TC Kimlik Numarası"
          placeholder="11 haneli TC kimlik numaranız"
          keyboardType="numeric"
          maxLength={11}
          value={tcIdentity}
          onChangeText={setTcIdentity}
        />

        <CustomButton 
          title="Giriş Yap" 
          onPress={handleLogin}
          loading={loading}
          disabled={tcIdentity.length < 11}
          style={styles.button}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#FFF5F5',
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins_700Bold',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    fontFamily: 'Poppins_400Regular',
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 10,
    lineHeight: 22,
  },
  button: {
    marginTop: 16,
  },
});
