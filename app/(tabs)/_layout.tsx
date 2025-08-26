import { Tabs } from 'expo-router';
import { Home, Upload, Database, Download } from 'lucide-react-native';
import { useColorScheme } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  
  const tabBarActiveTintColor = colorScheme === 'dark' ? '#007AFF' : '#007AFF';
  const tabBarInactiveTintColor = colorScheme === 'dark' ? '#8E8E93' : '#8E8E93';
  const tabBarStyle = {
    backgroundColor: colorScheme === 'dark' ? '#1C1C1E' : '#FFFFFF',
    borderTopColor: colorScheme === 'dark' ? '#38383A' : '#E5E5E7',
    borderTopWidth: 0.5,
    paddingBottom: 8,
    paddingTop: 8,
    height: 88,
  };

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor,
        tabBarInactiveTintColor,
        tabBarStyle,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
          marginTop: 4,
        },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ size, color }) => (
            <Home size={size} color={color} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="components"
        options={{
          title: 'Import PDF',
          tabBarIcon: ({ size, color }) => (
            <Upload size={size} color={color} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="tools"
        options={{
          title: 'Données',
          tabBarIcon: ({ size, color }) => (
            <Database size={size} color={color} strokeWidth={2} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Export',
          tabBarIcon: ({ size, color }) => (
            <Download size={size} color={color} strokeWidth={2} />
          ),
        }}
      />
    </Tabs>
  );
}