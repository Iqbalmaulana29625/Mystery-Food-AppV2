import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFoodStore } from '../../store/useFoodStore';

export default function MerchantDashboard() {
  const { orders, updateOrderStatus } = useFoodStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pesanan Perlu Diproses</Text>
      <FlatList
        data={[...orders].reverse()} // Pesanan terbaru di atas
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.empty}>Belum ada pesanan masuk.</Text>}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>#{item.id} - {item.timestamp}</Text>
              <Text style={styles.statusBadge}>{item.status}</Text>
            </View>
            <Text style={styles.boxName}>{item.boxTitle}</Text>
            <Text style={styles.userName}>Oleh: {item.userName}</Text>
            
            {/* INI DIA: Info Alergi User yang dikirim lewat Zustand */}
            <View style={styles.noteBox}>
              <Text style={styles.noteTitle}>⚠️ Catatan Alergi User:</Text>
              <Text style={styles.noteText}>
                {item.userAllergies.length > 0 ? item.userAllergies.join(', ') : 'Tidak ada alergi'}
              </Text>
            </View>

            {item.status === 'Pending' && (
              <Pressable 
                style={styles.processBtn} 
                onPress={() => updateOrderStatus(item.id, 'Diproses')}
              >
                <Text style={styles.btnText}>Terima & Proses</Text>
              </Pressable>
            )}
          </View>
        )}
      />
    </View>
  );
}
// ... (Styles disesuaikan sedikit untuk noteTitle)
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 15, 
    backgroundColor: '#f3f4f6' 
  },
  title: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 15,
    color: '#1f2937'
  },
  orderCard: { 
    backgroundColor: '#fff', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 12, 
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  orderHeader: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
    paddingBottom: 5
  },
  orderId: { 
    fontWeight: 'bold', 
    color: '#6b7280',
    fontSize: 12
  },
  statusBadge: { 
    fontWeight: 'bold', 
    fontSize: 12,
    color: '#4f46e5',
    backgroundColor: '#eef2ff',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4
  },
  boxName: { 
    fontSize: 18, 
    fontWeight: 'bold',
    color: '#111827'
  },
  userName: { 
    color: '#4b5563', 
    marginTop: 4,
    fontSize: 14
  },
  noteBox: { 
    marginTop: 12, 
    padding: 10, 
    backgroundColor: '#fff1f2', 
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#f43f5e'
  },
  noteTitle: {
    color: '#9f1239',
    fontWeight: 'bold',
    fontSize: 12,
    marginBottom: 2
  },
  noteText: { 
    color: '#e11d48', 
    fontSize: 14 
  },
  processBtn: {
    marginTop: 15,
    backgroundColor: '#4f46e5',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center'
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  empty: {
    textAlign: 'center',
    marginTop: 50,
    color: '#9ca3af'
  }
});