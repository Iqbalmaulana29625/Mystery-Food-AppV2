import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function MerchantLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#4F46E5', // Warna Indigo untuk Merchant
      headerStyle: { backgroundColor: '#4F46E5' },
      headerTintColor: '#fff'
    }}>
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'Pesanan Masuk',
          tabBarIcon: ({ color }) => <Ionicons name="notifications" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          title: 'Stok Mystery',
          tabBarIcon: ({ color }) => <Ionicons name="cube" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Toko',
          tabBarIcon: ({ color }) => <Ionicons name="storefront" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}