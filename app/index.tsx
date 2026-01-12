import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { supabase } from '../services/supabase'; // Pastikan path ini benar

export default function AuthScreen() {
  const router = useRouter();
  
  // --- State Management ---
  const [isMerchant, setIsMerchant] = useState(false); // Toggle Role
  const [isLogin, setIsLogin] = useState(true);       // Toggle Login/Register
  const [loading, setLoading] = useState(false);
  
  // --- Form State ---
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  // --- Theme Configuration ---
  const theme = {
    primary: isMerchant ? '#4F46E5' : '#FF6B6B', // Indigo vs Red
    bg: isMerchant ? '#F5F6FF' : '#FFF5F5',
    roleLabel: isMerchant ? 'Merchant' : 'User'
  };

  // --- Core Logic: Authentikasi Supabase ---
  const handleAuth = async () => {
    if (!email || !password || (!isLogin && !fullName)) {
      Alert.alert("Error", "Mohon isi semua field yang tersedia.");
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        // 1. Proses LOGIN
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;

        // 2. Validasi Role di Database
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single();

        if (profileError) throw new Error("Profil tidak ditemukan.");

        // Cek apakah user mencoba login di form yang salah
        const targetRole = isMerchant ? 'merchant' : 'user';
        if (profile.role !== targetRole) {
          await supabase.auth.signOut();
          throw new Error(`Akun ini terdaftar sebagai ${profile.role}. Gunakan form ${profile.role.toUpperCase()}!`);
        }

        // 3. Navigasi ke Dashboard yang tepat
        router.replace(isMerchant ? '/(merchant)/dashboard' : '/(user)/home');

      } else {
        // 1. Proses REGISTER
        const { data, error } = await supabase.auth.signUp({ 
          email, 
          password,
          options: { data: { full_name: fullName, role: isMerchant ? 'merchant' : 'user' } }
        });
        
        if (error) throw error;

        // 2. Insert ke Tabel Profiles secara manual (untuk keamanan & querying)
        if (data.user) {
          const { error: insertError } = await supabase.from('profiles').insert({
            id: data.user.id,
            full_name: fullName,
            role: isMerchant ? 'merchant' : 'user',
            email: email
          });
          if (insertError) throw insertError;
        }

        Alert.alert("Sukses", "Pendaftaran berhasil! Silakan masuk.");
        setIsLogin(true);
      }
    } catch (error: any) {
      Alert.alert("Auth Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        
        {/* BUTTON TOGGLE ROLE (Pojok Kanan Atas) */}
        <Pressable 
          style={[styles.roleToggleButton, { borderColor: theme.primary, backgroundColor: theme.bg }]} 
          onPress={() => {
            setIsMerchant(!isMerchant);
            setIsLogin(true); // Reset ke login setiap pindah role agar user tidak bingung
          }}
        >
          <Ionicons 
            name={isMerchant ? "person" : "storefront"} 
            size={20} 
            color={theme.primary} 
          />
          <Text style={[styles.roleToggleText, { color: theme.primary }]}>
            Ke {isMerchant ? 'User' : 'Merchant'}
          </Text>
        </Pressable>

        {/* LOGO & HEADER */}
        <View style={styles.brandSection}>
          <View style={[styles.logoCircle, { backgroundColor: theme.primary }]}>
            <Ionicons name="fast-food" size={45} color="white" />
          </View>
          <Text style={styles.appTitle}>MysteryFood</Text>
          <Text style={styles.appSubtitle}>Platform {theme.roleLabel} Portal</Text>
        </View>

        {/* AUTH FORM */}
        <View style={styles.formCard}>
          <Text style={[styles.formHeader, { color: theme.primary }]}>
            {isLogin ? 'Selamat Datang Kembali' : 'Bergabunglah Bersama Kami'}
          </Text>
          <Text style={styles.formSubHeader}>
            Silakan {isLogin ? 'masuk' : 'daftar'} sebagai {theme.roleLabel}
          </Text>

          {!isLogin && (
            <TextInput 
              style={styles.input} 
              placeholder="Nama Lengkap / Nama Toko"
              value={fullName}
              onChangeText={setFullName}
              placeholderTextColor="#999"
            />
          )}

          <TextInput 
            style={styles.input} 
            placeholder="Alamat Email" 
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            placeholderTextColor="#999"
          />

          <TextInput 
            style={styles.input} 
            placeholder="Kata Sandi" 
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholderTextColor="#999"
          />

          <Pressable 
            style={[styles.mainButton, { backgroundColor: theme.primary }]} 
            onPress={handleAuth}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.mainButtonText}>
                {isLogin ? 'Masuk Sekarang' : 'Daftar Akun'}
              </Text>
            )}
          </Pressable>

          <Pressable 
            style={styles.switchButton} 
            onPress={() => setIsLogin(!isLogin)}
          >
            <Text style={styles.switchText}>
              {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
              <Text style={{ color: theme.primary, fontWeight: 'bold' }}>
                {isLogin ? "Daftar" : "Login"}
              </Text>
            </Text>
          </Pressable>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

// --- Stylesheet ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { flexGrow: 1, padding: 25, justifyContent: 'center' },
  
  roleToggleButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 25,
    borderWidth: 1.5,
    zIndex: 10,
    elevation: 3,
  },
  roleToggleText: { fontSize: 12, fontWeight: 'bold', marginLeft: 6 },

  brandSection: { alignItems: 'center', marginBottom: 40 },
  logoCircle: { width: 90, height: 90, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 5 },
  appTitle: { fontSize: 30, fontWeight: 'bold', color: '#1f2937' },
  appSubtitle: { fontSize: 14, color: '#6b7280', marginTop: 4 },

  formCard: { width: '100%' },
  formHeader: { fontSize: 22, fontWeight: 'bold' },
  formSubHeader: { fontSize: 14, color: '#9ca3af', marginBottom: 25, marginTop: 4 },
  
  input: {
    width: '100%',
    height: 55,
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#F3F4F6',
    color: '#111827'
  },
  mainButton: {
    width: '100%',
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  mainButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  switchButton: { marginTop: 25, alignItems: 'center' },
  switchText: { color: '#6b7280', fontSize: 14 }
});