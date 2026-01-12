import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput
} from 'react-native';
import { supabase } from '../../services/supabase'; // Integrasi Supabase

export default function AddBoxScreen() {
  // --- State Tetap (Sesuai kode lo) ---
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [tags, setTags] = useState('');
  const [stock, setStock] = useState('');
  
  // --- State Baru untuk UX ---
  const [loading, setLoading] = useState(false);
  
  const router = useRouter();

  const handleSave = async () => {
    // 1. Validasi (Tetap seperti sebelumnya)
    if (!title || !price || !stock) {
      Alert.alert("Gagal", "Mohon isi semua data utama.");
      return;
    }

    setLoading(true);

    try {
      // 2. Ambil User & Nama Merchant Dinamis
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Sesi berakhir, silakan login ulang.");

      const { data: profile } = await supabase
        .from('profiles')
        .select('full_name')
        .eq('id', user.id)
        .single();

      // 3. Simpan ke Database Supabase (CRUD: Create)
      const { error } = await supabase
        .from('mystery_boxes')
        .insert({
          merchant_id: user.id,
          merchant_name: profile?.full_name || "Toko Misteri", // Dinamis
          title: title,
          price: parseInt(price), // Pastikan angka untuk database
          tags: tags.split(',').map(t => t.trim()), // Logic lo tetap dipertahankan
          stock: parseInt(stock),
        });

      if (error) throw error;

      // 4. Sukses & Navigasi
      Alert.alert("Sukses", "Mystery Box berhasil diterbitkan secara online!");
      router.back(); // Kembali ke inventory
      
    } catch (err: any) {
      Alert.alert("Gagal Simpan", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Label dan Input Tetap Sama dengan Style lo */}
      <Text style={styles.label}>Nama Mystery Box</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Contoh: Surprise Snack" 
        value={title} 
        onChangeText={setTitle} 
      />

      <Text style={styles.label}>Harga (Angka saja)</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Contoh: 15000" 
        keyboardType="numeric" 
        value={price} 
        onChangeText={setPrice} 
      />

      <Text style={styles.label}>Tags Bahan (Pisahkan dengan koma)</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Contoh: Ayam, Telur, Pedas" 
        value={tags} 
        onChangeText={setTags} 
      />

      <Text style={styles.label}>Jumlah Stok</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Contoh: 10" 
        keyboardType="numeric" 
        value={stock} 
        onChangeText={setStock} 
      />

      <Pressable 
        style={[styles.saveBtn, { opacity: loading ? 0.7 : 1 }]} 
        onPress={handleSave}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveBtnText}>Terbitkan Box</Text>
        )}
      </Pressable>
    </ScrollView>
  );
}

// --- Styles Tetap Sama ---
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  label: { fontSize: 14, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 20 },
  saveBtn: { backgroundColor: '#4F46E5', padding: 15, borderRadius: 10, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});