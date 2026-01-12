import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function UserLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarActiveTintColor: '#FF6B6B',
      headerStyle: { backgroundColor: '#FF6B6B' },
      headerTintColor: '#fff'
    }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Menu Utama',
          tabBarIcon: ({ color }) => <Ionicons name="fast-food" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Riwayat',
          tabBarIcon: ({ color }) => <Ionicons name="receipt" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}