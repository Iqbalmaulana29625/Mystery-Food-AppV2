import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // Tambah useRouter
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'; // Tambah Alert
import { supabase } from '../../services/supabase'; // Import koneksi database

export default function MerchantProfile() {
  const router = useRouter();

  // 1. Fungsi Logout
  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Keluar",
      "Apakah Anda yakin ingin keluar dari akun Merchant?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Keluar", 
          style: "destructive",
          onPress: async () => {
            await supabase.auth.signOut();
            router.replace('/'); // Balik ke halaman login
          }
        }
      ]
    );
  };

  // 2. Fungsi Placeholder (Untuk fitur yang belum ada halamannya)
  const handleUnderConstruction = (featureName: string) => {
    Alert.alert("Info", `Fitur ${featureName} sedang dalam pengembangan.`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.storeIcon}>
          <Ionicons name="storefront" size={40} color="#4F46E5" />
        </View>
        <Text style={styles.storeName}>Warung Misteri Pusat</Text>
        <Text style={styles.address}>Jl. Kuliner No. 123, Jakarta</Text>
      </View>

      <View style={styles.menuSection}>
        {/* Tombol Pengaturan */}
        <Pressable 
          style={styles.menuItem} 
          onPress={() => handleUnderConstruction("Pengaturan Toko")}
        >
          <Ionicons name="settings-outline" size={24} color="#666" />
          <Text style={styles.menuText}>Pengaturan Toko</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </Pressable>

        {/* Tombol Jam Operasional */}
        <Pressable 
          style={styles.menuItem} 
          onPress={() => handleUnderConstruction("Jam Operasional")}
        >
          <Ionicons name="time-outline" size={24} color="#666" />
          <Text style={styles.menuText}>Jam Operasional</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </Pressable>

        {/* Tombol Bantuan */}
        <Pressable 
          style={styles.menuItem} 
          onPress={() => handleUnderConstruction("Bantuan Merchant")}
        >
          <Ionicons name="help-circle-outline" size={24} color="#666" />
          <Text style={styles.menuText}>Bantuan Merchant</Text>
          <Ionicons name="chevron-forward" size={20} color="#ccc" />
        </Pressable>

        {/* Tombol Logout (Fungsional) */}
        <Pressable 
          style={[styles.menuItem, { marginTop: 20 }]} 
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={24} color="#e74c3c" />
          <Text style={[styles.menuText, { color: '#e74c3c' }]}>Keluar</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

// Styles tetap sama seperti punya lo
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: { alignItems: 'center', padding: 40, backgroundColor: '#fff' },
  storeIcon: { width: 90, height: 90, borderRadius: 20, backgroundColor: '#EEF2FF', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  storeName: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  address: { fontSize: 14, color: '#6B7280', marginTop: 5 },
  menuSection: { marginTop: 10, backgroundColor: '#fff', paddingHorizontal: 20 },
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
  menuText: { flex: 1, marginLeft: 15, fontSize: 16, color: '#374151' }
});