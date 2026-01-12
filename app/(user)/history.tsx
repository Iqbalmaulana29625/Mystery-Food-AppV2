import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useFoodStore } from '../../store/useFoodStore';

export default function HistoryScreen() {
  const { orders } = useFoodStore();

  // Fungsi untuk menentukan warna label status
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return '#f39c12';   // Oranye
      case 'Diproses': return '#3498db';  // Biru
      case 'Selesai': return '#2ecc71';   // Hijau
      default: return '#95a5a6';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pesanan Saya</Text>
      
      <FlatList
        data={[...orders].reverse()} // Pesanan terbaru tampil paling atas
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="receipt-outline" size={80} color="#ccc" />
            <Text style={styles.emptyText}>Belum ada riwayat pesanan.</Text>
            <Text style={styles.emptySub}>Ayo cari misteri pertamamu!</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.cardHeader}>
              <View style={styles.iconBox}>
                <Ionicons name="fast-food" size={24} color="#FF6B6B" />
              </View>
              <View style={styles.headerInfo}>
                <Text style={styles.boxTitle}>{item.boxTitle}</Text>
                <Text style={styles.timestamp}>{item.timestamp}</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                  {item.status}
                </Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.details}>
              <Text style={styles.detailLabel}>ID Pesanan:</Text>
              <Text style={styles.detailValue}>#{item.id.toUpperCase()}</Text>
            </View>

            {/* Menampilkan indikator jika user memiliki alergi pada pesanan ini */}
            {item.userAllergies.length > 0 && (
              <View style={styles.allergyWarning}>
                <Ionicons name="warning" size={14} color="#e74c3c" />
                <Text style={styles.allergyText}>
                  Diproses dengan proteksi alergi: {item.userAllergies.join(', ')}
                </Text>
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  orderCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    backgroundColor: '#FFF5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  boxTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  timestamp: {
    fontSize: 12,
    color: '#95a5a6',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f2f6',
    marginVertical: 12,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    fontSize: 13,
    color: '#7f8c8d',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2c3e50',
  },
  allergyWarning: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#FDEDEC',
    padding: 8,
    borderRadius: 6,
    gap: 5
  },
  allergyText: {
    fontSize: 11,
    color: '#c0392b',
    fontWeight: '500'
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 80,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#bdc3c7',
    marginTop: 15,
  },
  emptySub: {
    fontSize: 14,
    color: '#bdc3c7',
    marginTop: 5,
  }
});