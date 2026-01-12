import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // Tambah useRouter
import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native'; // Tambah Pressable & Alert
import { supabase } from '../../services/supabase'; // Import koneksi database
import { useFoodStore } from '../../store/useFoodStore';

const ALERGIES = ['Kacang', 'Seafood', 'Susu', 'Telur', 'Gluten', 'Non-Halal'];

export default function UserProfile() {
  const router = useRouter();
  const { userAllergies, setUserAllergies, orders } = useFoodStore();
  
  // Statistik: Hitung pesanan yang statusnya 'Selesai'
  const savedFoodCount = orders.filter(o => o.status === 'Selesai').length;

  const toggleAlergy = (item: string) => {
    const newAllergies = userAllergies.includes(item)
      ? userAllergies.filter(a => a !== item)
      : [...userAllergies, item];
    setUserAllergies(newAllergies);
  };

  // Fungsi Logout Fungsional
  const handleLogout = () => {
    Alert.alert(
      "Konfirmasi Keluar",
      "Yakin ingin keluar dan ganti role?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Keluar", 
          style: "destructive", 
          onPress: async () => {
            await supabase.auth.signOut();
            router.replace('/'); // Menendang balik ke Gerbang Utama
          } 
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color="#FF6B6B" />
        </View>
        <Text style={styles.username}>User Misterius</Text>
        <Text style={styles.email}>user@mysteryfood.com</Text>
      </View>

      {/* Statistik Impact */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{savedFoodCount}</Text>
          <Text style={styles.statLabel}>Makanan Diselamatkan</Text>
        </View>
        <View style={[styles.statItem, { borderLeftWidth: 1, borderColor: '#eee' }]}>
          <Text style={styles.statNumber}>{savedFoodCount * 0.5}kg</Text>
          <Text style={styles.statLabel}>Karbon Dikurangi</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Filter Keamanan & Alergi</Text>
        {ALERGIES.map((item) => (
          <View key={item} style={styles.row}>
            <Text style={styles.rowText}>{item}</Text>
            <Switch
              value={userAllergies.includes(item)}
              onValueChange={() => toggleAlergy(item)}
              trackColor={{ false: "#eee", true: "#FF6B6B" }}
            />
          </View>
        ))}
      </View>

      {/* TOMBOL LOGOUT (NEW) */}
      <View style={styles.footer}>
        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
          <Text style={styles.logoutText}>Keluar</Text>
        </Pressable>
        <Text style={styles.versionText}>MysteryFood v1.0.0</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  header: { alignItems: 'center', padding: 30, backgroundColor: '#fff' },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FFF5F5', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  username: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  email: { fontSize: 14, color: '#888' },
  statsCard: { flexDirection: 'row', margin: 20, backgroundColor: '#fff', borderRadius: 15, padding: 20, elevation: 2 },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: '#FF6B6B' },
  statLabel: { fontSize: 10, color: '#888', textAlign: 'center' },
  section: { padding: 20, backgroundColor: '#fff' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f1f1f1' },
  rowText: { fontSize: 16, color: '#444' },
  
  // Styles Baru untuk Logout
  footer: { padding: 30, alignItems: 'center' },
  logoutButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    borderWidth: 1.5, 
    borderColor: '#FF6B6B', 
    paddingVertical: 12, 
    paddingHorizontal: 25, 
    borderRadius: 12,
    width: '100%'
  },
  logoutText: { color: '#FF6B6B', fontWeight: 'bold', marginLeft: 10, fontSize: 16 },
  versionText: { color: '#ccc', fontSize: 10, marginTop: 20 }
});