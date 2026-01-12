import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { supabase } from '../../services/supabase';

export default function InventoryScreen() {
  const router = useRouter();
  const [boxes, setBoxes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // --- 1. READ: Ambil Data dari Supabase ---
  const fetchBoxes = async () => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user) return;

      const { data, error } = await supabase
        .from('mystery_boxes')
        .select('*')
        .eq('merchant_id', userData.user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBoxes(data || []);
    } catch (error: any) {
      console.error(error.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchBoxes();
  }, []);

  // --- 2. DELETE: Hapus Data dari Supabase ---
  const handleDelete = (id: string) => {
    Alert.alert(
      "Hapus Box",
      "Apakah Anda yakin ingin menghapus Mystery Box ini secara permanen?",
      [
        { text: "Batal", style: "cancel" },
        { 
          text: "Hapus", 
          style: "destructive", 
          onPress: async () => {
            const { error } = await supabase
              .from('mystery_boxes')
              .delete()
              .eq('id', id);

            if (error) {
              Alert.alert("Gagal", error.message);
            } else {
              Alert.alert("Sukses", "Data berhasil dihapus.");
              fetchBoxes(); // Refresh list
            }
          }
        }
      ]
    );
  };

  // --- 3. UPDATE: Edit Stok Cepat ---
  const handleQuickUpdate = async (id: string, currentStock: number) => {
    // Skenario simpel: Menambah 5 stok setiap klik
    const { error } = await supabase
      .from('mystery_boxes')
      .update({ stock: currentStock + 5 })
      .eq('id', id);

    if (error) {
      Alert.alert("Gagal Update", error.message);
    } else {
      fetchBoxes();
    }
  };

  return (
    <View style={styles.container}>
      {/* Ringkasan Statistik */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Total Mystery Box Aktif</Text>
        <Text style={styles.summaryCount}>{boxes.length}</Text>
      </View>

      <Text style={styles.sectionTitle}>Daftar Inventori</Text>

      {loading ? (
        <ActivityIndicator color="#4F46E5" size="large" />
      ) : (
        <FlatList
          data={boxes}
          keyExtractor={(item) => item.id}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={fetchBoxes} />
          }
          contentContainerStyle={{ paddingBottom: 100 }}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="cube-outline" size={60} color="#ccc" />
              <Text style={styles.emptyText}>Belum ada Mystery Box yang dibuat.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.title}</Text>
                <Text style={styles.itemPrice}>Rp {item.price.toLocaleString('id-ID')}</Text>
                <View style={styles.tagRow}>
                  {item.tags?.map((tag: string, index: number) => (
                    <Text key={index} style={styles.tagText}>#{tag}</Text>
                  ))}
                </View>
                <Text style={styles.itemStock}>Tersisa: {item.stock} slot</Text>
              </View>
              
              <View style={styles.actionColumn}>
                {/* Tombol Update (Tambah Stok) */}
                <Pressable 
                  style={styles.editBtn}
                  onPress={() => handleQuickUpdate(item.id, item.stock)}
                >
                  <Ionicons name="add-circle-outline" size={24} color="#4F46E5" />
                </Pressable>

                {/* Tombol Delete */}
                <Pressable 
                  style={[styles.editBtn, { backgroundColor: '#FFF5F5' }]}
                  onPress={() => handleDelete(item.id)}
                >
                  <Ionicons name="trash-outline" size={24} color="#FF6B6B" />
                </Pressable>
              </View>
            </View>
          )}
        />
      )}

      <Pressable 
        style={styles.addButton} 
        onPress={() => router.push('/(merchant)/add-box')}
      >
        <Ionicons name="add" size={28} color="white" />
        <Text style={styles.addButtonText}>Buat Mystery Box Baru</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  summaryCard: { 
    backgroundColor: '#4F46E5', 
    padding: 25, 
    borderRadius: 15, 
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#4F46E5',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  summaryTitle: { color: '#e0e7ff', fontSize: 14, fontWeight: '600' },
  summaryCount: { color: '#fff', fontSize: 36, fontWeight: 'bold', marginTop: 5 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#1f2937' },
  itemRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderBottomColor: '#f3f4f6' 
  },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#111827' },
  itemPrice: { fontSize: 14, color: '#059669', fontWeight: '600', marginVertical: 2 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginVertical: 4 },
  tagText: { fontSize: 11, color: '#6b7280', backgroundColor: '#f3f4f6', paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4, marginRight: 6, marginBottom: 4 },
  itemStock: { color: '#6b7280', fontSize: 12, marginTop: 2 },
  actionColumn: { gap: 10 },
  editBtn: { padding: 8, backgroundColor: '#f5f6ff', borderRadius: 8, alignItems: 'center' },
  emptyContainer: { alignItems: 'center', marginTop: 50 },
  emptyText: { marginTop: 10, color: '#9ca3af', fontSize: 14 },
  addButton: { 
    position: 'absolute', 
    bottom: 25, left: 20, right: 20, 
    backgroundColor: '#4F46E5', 
    padding: 16, borderRadius: 12, 
    flexDirection: 'row', justifyContent: 'center', alignItems: 'center',
    elevation: 5 
  },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', marginLeft: 10 }
});