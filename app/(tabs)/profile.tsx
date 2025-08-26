import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Settings, Bell, Moon, Palette, Info, LogOut } from 'lucide-react-native';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(colorScheme === 'dark');
  
  const isDark = colorScheme === 'dark';
  const styles = createStyles(isDark);

  const profileStats = [
    { label: 'Components Used', value: '12' },
    { label: 'Tools Accessed', value: '8' },
    { label: 'Projects Created', value: '3' },
  ];

  const settingsOptions = [
    {
      id: 'notifications',
      title: 'Push Notifications',
      subtitle: 'Get notified about updates and new features',
      icon: Bell,
      type: 'toggle',
      value: notificationsEnabled,
      onToggle: setNotificationsEnabled,
    },
    {
      id: 'darkMode',
      title: 'Dark Mode',
      subtitle: 'Toggle between light and dark themes',
      icon: Moon,
      type: 'toggle',
      value: darkModeEnabled,
      onToggle: setDarkModeEnabled,
    },
    {
      id: 'appearance',
      title: 'Appearance',
      subtitle: 'Customize app appearance and themes',
      icon: Palette,
      type: 'navigate',
    },
    {
      id: 'about',
      title: 'About',
      subtitle: 'App version and information',
      icon: Info,
      type: 'navigate',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Settings size={20} color={isDark ? '#FFFFFF' : '#000000'} />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileSection}>
          <LinearGradient
            colors={isDark ? ['#1C1C1E', '#2C2C2E'] : ['#F2F2F7', '#FFFFFF']}
            style={styles.profileCard}
          >
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={['#007AFF', '#5856D6']}
                style={styles.avatar}
              >
                <User size={32} color="#FFFFFF" strokeWidth={1.5} />
              </LinearGradient>
            </View>
            <Text style={styles.profileName}>Mobile Developer</Text>
            <Text style={styles.profileEmail}>developer@mobilerepository.app</Text>
            
            {/* Stats */}
            <View style={styles.profileStats}>
              {profileStats.map((stat, index) => (
                <View key={index} style={styles.statItem}>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>
          </LinearGradient>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionText}>View Projects</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.quickActionButton}>
              <Text style={styles.quickActionText}>Export Data</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsContainer}>
            {settingsOptions.map((option) => {
              const IconComponent = option.icon;
              
              return (
                <View key={option.id} style={styles.settingItem}>
                  <View style={styles.settingLeft}>
                    <View style={styles.settingIcon}>
                      <IconComponent size={20} color={isDark ? '#FFFFFF' : '#000000'} />
                    </View>
                    <View style={styles.settingContent}>
                      <Text style={styles.settingTitle}>{option.title}</Text>
                      <Text style={styles.settingSubtitle}>{option.subtitle}</Text>
                    </View>
                  </View>
                  
                  {option.type === 'toggle' ? (
                    <Switch
                      value={option.value}
                      onValueChange={option.onToggle}
                      trackColor={{ false: isDark ? '#39393D' : '#E9E9EA', true: '#007AFF' }}
                      thumbColor="#FFFFFF"
                    />
                  ) : (
                    <TouchableOpacity style={styles.settingArrow}>
                      <Text style={styles.settingArrowText}>›</Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.supportContainer}>
            <TouchableOpacity style={styles.supportItem}>
              <Text style={styles.supportText}>Help Center</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportItem}>
              <Text style={styles.supportText}>Contact Support</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.supportItem}>
              <Text style={styles.supportText}>Report Issue</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Sign Out */}
        <View style={styles.section}>
          <TouchableOpacity style={styles.signOutButton}>
            <LogOut size={20} color="#FF3B30" strokeWidth={2} />
            <Text style={styles.signOutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(isDark: boolean) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#000000' : '#F2F2F7',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 16,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: isDark ? '#FFFFFF' : '#000000',
    },
    settingsButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1,
      borderColor: isDark ? '#38383A' : '#E5E5E7',
    },
    profileSection: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    profileCard: {
      padding: 24,
      borderRadius: 16,
      alignItems: 'center',
      borderWidth: 1,
      borderColor: isDark ? '#38383A' : '#E5E5E7',
    },
    avatarContainer: {
      marginBottom: 16,
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: 40,
      alignItems: 'center',
      justifyContent: 'center',
    },
    profileName: {
      fontSize: 20,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#000000',
      marginBottom: 4,
    },
    profileEmail: {
      fontSize: 14,
      color: isDark ? '#8E8E93' : '#8E8E93',
      marginBottom: 24,
    },
    profileStats: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      width: '100%',
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 20,
      fontWeight: '700',
      color: isDark ? '#007AFF' : '#007AFF',
    },
    statLabel: {
      fontSize: 12,
      color: isDark ? '#8E8E93' : '#8E8E93',
      marginTop: 4,
      textAlign: 'center',
    },
    section: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#000000',
      marginBottom: 16,
    },
    quickActions: {
      flexDirection: 'row',
      gap: 12,
    },
    quickActionButton: {
      flex: 1,
      backgroundColor: isDark ? '#007AFF' : '#007AFF',
      paddingVertical: 16,
      borderRadius: 12,
      alignItems: 'center',
    },
    quickActionText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
    settingsContainer: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isDark ? '#38383A' : '#E5E5E7',
    },
    settingItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 16,
      borderBottomWidth: 0.5,
      borderBottomColor: isDark ? '#38383A' : '#E5E5E7',
    },
    settingLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    settingIcon: {
      width: 32,
      height: 32,
      borderRadius: 8,
      backgroundColor: isDark ? '#2C2C2E' : '#F2F2F7',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    settingContent: {
      flex: 1,
    },
    settingTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: isDark ? '#FFFFFF' : '#000000',
      marginBottom: 2,
    },
    settingSubtitle: {
      fontSize: 12,
      color: isDark ? '#8E8E93' : '#8E8E93',
    },
    settingArrow: {
      padding: 4,
    },
    settingArrowText: {
      fontSize: 20,
      color: isDark ? '#8E8E93' : '#8E8E93',
    },
    supportContainer: {
      backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isDark ? '#38383A' : '#E5E5E7',
    },
    supportItem: {
      padding: 16,
      borderBottomWidth: 0.5,
      borderBottomColor: isDark ? '#38383A' : '#E5E5E7',
    },
    supportText: {
      fontSize: 16,
      color: isDark ? '#007AFF' : '#007AFF',
      fontWeight: '500',
    },
    signOutButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: isDark ? '#1C1C1E' : '#FFFFFF',
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: isDark ? '#38383A' : '#E5E5E7',
      gap: 8,
    },
    signOutText: {
      fontSize: 16,
      color: '#FF3B30',
      fontWeight: '600',
    },
  });
}