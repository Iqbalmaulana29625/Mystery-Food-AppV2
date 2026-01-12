import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://elnotjtywcmtclcgzkdi.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVsbm90anR5d2NtdGNsY2d6a2RpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc4OTIzNzYsImV4cCI6MjA4MzQ2ODM3Nn0.D6iIv30V2Ac-V_SGXnTWQjl70KgsXFZztMMaDGKa1xQ';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});