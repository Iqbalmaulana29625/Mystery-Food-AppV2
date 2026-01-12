import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Halaman Pilih Role */}
      <Stack.Screen name="index" />
      
      {/* Pastikan nama ini sesuai dengan nama folder grup Anda */}
      <Stack.Screen name="(user)" />
      <Stack.Screen name="(merchant)" />
    </Stack>
  );
}