import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFoodStore } from '../../store/useFoodStore';

export default function HomeScreen() {
  const { boxes, claimBox } = useFoodStore();

  const handleClaim = (box: any) => {
    Alert.alert(
      "Klaim Mystery Box?",
      `Apakah kamu yakin ingin memesan ${box.title} dari ${box.merchantName}?`,
      [
        { text: "Batal", style: "cancel" },
        { text: "Ya, Pesan!", onPress: () => {
          claimBox(box);
          Alert.alert("Sukses!", "Pesananmu telah terkirim ke Merchant.");
        }}
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting}>Temukan Misteri Hari Ini!</Text>
      <FlatList
        data={boxes.filter(b => b.stock > 0)}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => handleClaim(item)}>
            <View style={styles.cardInfo}>
              <Text style={styles.storeName}>{item.merchantName}</Text>
              <Text style={styles.boxType}>{item.title}</Text>
              <Text style={styles.stock}>Stok: {item.stock}</Text>
            </View>
            <Text style={styles.price}>{item.price}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}
// ... (Styles tetap sama dengan sebelumnya)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f8f9fa',
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    marginTop: 10,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    // Shadow untuk iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    // Elevation untuk Android
    elevation: 3,
  },
  cardInfo: {
    flex: 1,
  },
  storeName: {
    fontSize: 12,
    color: '#888',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  boxType: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B', // Warna tema MysteryFood
    marginVertical: 4,
  },
  stock: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
});