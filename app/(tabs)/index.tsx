import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { FileText, Upload, Database, Download, CheckCircle } from 'lucide-react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const [selectedCard, setSelectedCard] = useState<number | null>(null);
  
  const isDark = true; // Force dark theme for professional look
  
  const styles = createStyles(isDark);

  const features = [
    {
      id: 1,
      title: 'Import PDF Centris',
      description: 'Sélectionnez et importez vos fichiers PDF Centris',
      icon: Upload,
      color: '#10B981',
      stats: 'PDF uniquement'
    },
    {
      id: 2,
      title: 'Extraction automatique',
      description: 'Extraction intelligente des données immobilières',
      icon: Database,
      color: '#3B82F6',
      stats: 'Données structurées'
    },
    {
      id: 3,
      title: 'Export multi-formats',
      description: 'Exportez en XLSX, CSV ou JSON',
      icon: Download,
      color: '#8B5CF6',
      stats: '3 formats disponibles'
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Bienvenue dans</Text>
            <Text style={styles.title}>Centris Extractor</Text>
          </View>
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <FileText size={20} color={styles.statIcon.color} />
              <Text style={styles.statText}>PDF</Text>
            </View>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={['#1a1a1a', '#2d2d30']}
            style={styles.heroCard}
          >
            <Text style={styles.heroTitle}>Extraction de données Centris</Text>
            <Text style={styles.heroDescription}>
              Importez vos PDF Centris, extrayez automatiquement les données immobilières et exportez-les dans le format de votre choix.
            </Text>
            <View style={styles.heroStats}>
              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatNumber}>PDF</Text>
                <Text style={styles.heroStatLabel}>Import</Text>
              </View>
              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatNumber}>AUTO</Text>
                <Text style={styles.heroStatLabel}>Extraction</Text>
              </View>
              <View style={styles.heroStatItem}>
                <Text style={styles.heroStatNumber}>3</Text>
                <Text style={styles.heroStatLabel}>Formats</Text>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fonctionnalités</Text>
          {features.map((feature) => {
            const IconComponent = feature.icon;
            const isSelected = selectedCard === feature.id;
            
            return (
              <TouchableOpacity
                key={feature.id}
                style={[styles.appCard, isSelected && styles.appCardSelected]}
                onPress={() => setSelectedCard(isSelected ? null : feature.id)}
                activeOpacity={0.8}
              >
                <View style={[styles.appIconContainer, { backgroundColor: feature.color + '20' }]}>
                  <IconComponent size={24} color={feature.color} strokeWidth={2} />
                </View>
                <View style={styles.appInfo}>
                  <Text style={styles.appTitle}>{feature.title}</Text>
                  <Text style={styles.appDescription}>{feature.description}</Text>
                  <Text style={styles.appStats}>{feature.stats}</Text>
                </View>
                <CheckCircle size={20} color={feature.color} strokeWidth={2} />
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions rapides</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.quickAction, { backgroundColor: '#10B981' }]}>
              <Upload size={20} color="#FFFFFF" strokeWidth={2} />
              <Text style={styles.quickActionText}>Importer PDF</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.quickAction, { backgroundColor: '#8B5CF6' }]}>
              <Download size={20} color="#FFFFFF" strokeWidth={2} />
              <Text style={styles.quickActionText}>Exporter données</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles(isDark: boolean) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#0a0a0a',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 24,
    },
    greeting: {
      fontSize: 16,
      color: '#9CA3AF',
      fontWeight: '500',
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: '#FFFFFF',
      marginTop: 4,
    },
    statsContainer: {
      alignItems: 'flex-end',
    },
    statItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    statIcon: {
      color: '#10B981',
    },
    statText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    heroSection: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    heroCard: {
      padding: 24,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#374151',
    },
    heroTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    heroDescription: {
      fontSize: 16,
      color: '#D1D5DB',
      lineHeight: 22,
      marginBottom: 24,
    },
    heroStats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    heroStatItem: {
      alignItems: 'center',
    },
    heroStatNumber: {
      fontSize: 18,
      fontWeight: '700',
      color: '#10B981',
    },
    heroStatLabel: {
      fontSize: 12,
      color: '#9CA3AF',
      marginTop: 4,
    },
    section: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: '#FFFFFF',
      marginBottom: 16,
    },
    appCard: {
      flexDirection: 'row',
      padding: 16,
      backgroundColor: '#1F1F23',
      borderRadius: 12,
      marginBottom: 12,
      borderWidth: 1,
      borderColor: '#374151',
      alignItems: 'center',
    },
    appCardSelected: {
      borderColor: '#10B981',
      backgroundColor: '#1F2937',
    },
    appIconContainer: {
      width: 48,
      height: 48,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 16,
    },
    appInfo: {
      flex: 1,
    },
    appTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#FFFFFF',
      marginBottom: 4,
    },
    appDescription: {
      fontSize: 14,
      color: '#D1D5DB',
      marginBottom: 8,
    },
    appStats: {
      fontSize: 12,
      color: '#10B981',
      fontWeight: '500',
    },
    quickActions: {
      flexDirection: 'row',
      gap: 12,
    },
    quickAction: {
      flex: 1,
      flexDirection: 'row',
      paddingVertical: 16,
      paddingHorizontal: 20,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    quickActionText: {
      color: '#FFFFFF',
      fontSize: 16,
      fontWeight: '600',
    },
  });
}