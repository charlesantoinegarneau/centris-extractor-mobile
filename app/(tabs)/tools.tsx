import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Database, Eye, RefreshCw, Copy, Search, Filter, FileText, Home } from 'lucide-react-native';
import { useState } from 'react';
import { CentrisData } from '../../utils/centrisParser';

// Mock extracted data for demonstration
const mockExtractedData: CentrisData[] = [
  {
    noCentris: '12674371',
    adresseComplete: '2200 Av. Mercier, Montréal (Mercier/Hochelaga-Maisonneuve) H1L 5H1',
    quartier: 'Mercier/Hochelaga-Maisonneuve',
    typePropertyete: '6 Plex',
    prix: '1 190 000 $ / 1 300 000 $',
    proprietaires: 'André Cormier (F)',
    representants: '',
    courtiers: {
      noms: 'Noël Riendeau',
      telephones: '514-374-4000, 514-582-5820',
      emails: 'noelriendeau1@gmail.com'
    }
  },
  {
    noCentris: '16668309',
    adresseComplete: '3650 Rue Ontario E., Montréal (Mercier/Hochelaga-Maisonneuve) H1W 1R9',
    quartier: 'Hochelaga-Maisonneuve',
    typePropertyete: '26 Unités + 1 commerciale',
    prix: '9 995 000 $ + TPS/TVQ',
    proprietaires: 'LES PROPRIÉTÉS STRAWBERRY INC. (F)',
    representants: 'ELISABETH FORTIN (F) (Mandataire)',
    courtiers: {
      noms: 'Anthony Harchaoui',
      telephones: '514-649-8820',
      emails: 'anthony.harchaoui@pmml.ca'
    }
  }
];

export default function DataViewScreen() {
  const [selectedProperty, setSelectedProperty] = useState<CentrisData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'plex' | 'commercial'>('all');
  
  const styles = createStyles();

  const filteredData = mockExtractedData.filter(item => {
    const matchesSearch = searchTerm === '' || 
      item.noCentris.includes(searchTerm) ||
      item.adresseComplete.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.quartier.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterType === 'all' ||
      (filterType === 'plex' && item.typePropertyete.toLowerCase().includes('plex')) ||
      (filterType === 'commercial' && item.typePropertyete.toLowerCase().includes('commercial'));
    
    return matchesSearch && matchesFilter;
  });

  const copyToClipboard = (text: string, label: string) => {
    // In a real app, you would use @react-native-clipboard/clipboard
    Alert.alert('Copié', `${label} copié dans le presse-papiers`);
  };

  const refreshData = () => {
    Alert.alert('Actualisation', 'Les données ont été actualisées');
  };

  const renderPropertyCard = (property: CentrisData, index: number) => (
    <TouchableOpacity
      key={property.noCentris}
      style={styles.propertyCard}
      onPress={() => setSelectedProperty(property)}
    >
      <View style={styles.propertyHeader}>
        <View style={styles.centrisNumber}>
          <FileText size={16} color="#10B981" strokeWidth={2} />
          <Text style={styles.centrisNumberText}>No. {property.noCentris}</Text>
        </View>
        <View style={styles.propertyType}>
          <Text style={styles.propertyTypeText}>{property.typePropertyete}</Text>
        </View>
      </View>
      
      <View style={styles.propertyInfo}>
        <View style={styles.addressSection}>
          <Home size={14} color="#9CA3AF" strokeWidth={2} />
          <Text style={styles.addressText} numberOfLines={2}>
            {property.adresseComplete}
          </Text>
        </View>
        
        <View style={styles.priceSection}>
          <Text style={styles.priceText}>{property.prix}</Text>
        </View>
      </View>
      
      <View style={styles.propertyFooter}>
        <Text style={styles.quartierText}>{property.quartier}</Text>
        <View style={styles.contactInfo}>
          {property.courtiers.noms && (
            <Text style={styles.brokerText}>
              Courtier: {property.courtiers.noms.split(';')[0]}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderPropertyDetails = () => {
    if (!selectedProperty) return null;

    return (
      <ScrollView style={styles.detailsContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.detailsHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedProperty(null)}
          >
            <Text style={styles.backButtonText}>← Retour</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.copyAllButton}
            onPress={() => copyToClipboard('All data', 'Toutes les données')}
          >
            <Copy size={16} color="#FFFFFF" strokeWidth={2} />
            <Text style={styles.copyAllButtonText}>Copier tout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.detailsContent}>
          <Text style={styles.detailsTitle}>
            Propriété No. {selectedProperty.noCentris}
          </Text>

          <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Informations générales</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>No Centris:</Text>
              <TouchableOpacity 
                onPress={() => copyToClipboard(selectedProperty.noCentris, 'Numéro Centris')}
                style={styles.detailValueContainer}
              >
                <Text style={styles.detailValue}>{selectedProperty.noCentris}</Text>
                <Copy size={14} color="#9CA3AF" strokeWidth={2} />
              </TouchableOpacity>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Adresse:</Text>
              <TouchableOpacity 
                onPress={() => copyToClipboard(selectedProperty.adresseComplete, 'Adresse')}
                style={styles.detailValueContainer}
              >
                <Text style={styles.detailValue}>{selectedProperty.adresseComplete}</Text>
                <Copy size={14} color="#9CA3AF" strokeWidth={2} />
              </TouchableOpacity>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Quartier:</Text>
              <Text style={styles.detailValue}>{selectedProperty.quartier}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Type:</Text>
              <Text style={styles.detailValue}>{selectedProperty.typePropertyete}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Prix:</Text>
              <Text style={[styles.detailValue, styles.priceHighlight]}>
                {selectedProperty.prix}
              </Text>
            </View>
          </View>

          <View style={styles.detailSection}>
            <Text style={styles.sectionTitle}>Contacts</Text>
            
            {selectedProperty.proprietaires && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Propriétaire(s):</Text>
                <TouchableOpacity 
                  onPress={() => copyToClipboard(selectedProperty.proprietaires, 'Propriétaires')}
                  style={styles.detailValueContainer}
                >
                  <Text style={styles.detailValue}>{selectedProperty.proprietaires}</Text>
                  <Copy size={14} color="#9CA3AF" strokeWidth={2} />
                </TouchableOpacity>
              </View>
            )}

            {selectedProperty.representants && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Représentant(s):</Text>
                <TouchableOpacity 
                  onPress={() => copyToClipboard(selectedProperty.representants, 'Représentants')}
                  style={styles.detailValueContainer}
                >
                  <Text style={styles.detailValue}>{selectedProperty.representants}</Text>
                  <Copy size={14} color="#9CA3AF" strokeWidth={2} />
                </TouchableOpacity>
              </View>
            )}

            {selectedProperty.courtiers.noms && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Courtier(s):</Text>
                <TouchableOpacity 
                  onPress={() => copyToClipboard(selectedProperty.courtiers.noms, 'Courtiers')}
                  style={styles.detailValueContainer}
                >
                  <Text style={styles.detailValue}>{selectedProperty.courtiers.noms}</Text>
                  <Copy size={14} color="#9CA3AF" strokeWidth={2} />
                </TouchableOpacity>
              </View>
            )}

            {selectedProperty.courtiers.telephones && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Téléphone(s):</Text>
                <TouchableOpacity 
                  onPress={() => copyToClipboard(selectedProperty.courtiers.telephones, 'Téléphones')}
                  style={styles.detailValueContainer}
                >
                  <Text style={styles.detailValue}>{selectedProperty.courtiers.telephones}</Text>
                  <Copy size={14} color="#9CA3AF" strokeWidth={2} />
                </TouchableOpacity>
              </View>
            )}

            {selectedProperty.courtiers.emails && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Email(s):</Text>
                <TouchableOpacity 
                  onPress={() => copyToClipboard(selectedProperty.courtiers.emails, 'Emails')}
                  style={styles.detailValueContainer}
                >
                  <Text style={styles.detailValue}>{selectedProperty.courtiers.emails}</Text>
                  <Copy size={14} color="#9CA3AF" strokeWidth={2} />
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    );
  };

  if (selectedProperty) {
    return (
      <SafeAreaView style={styles.container}>
        {renderPropertyDetails()}
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Données extraites</Text>
            <Text style={styles.subtitle}>
              {filteredData.length} propriété{filteredData.length > 1 ? 's' : ''} trouvée{filteredData.length > 1 ? 's' : ''}
            </Text>
          </View>
          <TouchableOpacity style={styles.refreshButton} onPress={refreshData}>
            <RefreshCw size={20} color="#10B981" strokeWidth={2} />
          </TouchableOpacity>
        </View>

        {/* Controls */}
        <View style={styles.controlsSection}>
          <View style={styles.searchContainer}>
            <Search size={16} color="#9CA3AF" strokeWidth={2} />
            <Text style={styles.searchInput}>Rechercher...</Text>
          </View>
          
          <View style={styles.filterContainer}>
            <Filter size={16} color="#9CA3AF" strokeWidth={2} />
            <Text style={styles.filterText}>Tous types</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsSection}>
          <View style={styles.statCard}>
            <Database size={20} color="#10B981" strokeWidth={2} />
            <View style={styles.statInfo}>
              <Text style={styles.statNumber}>{mockExtractedData.length}</Text>
              <Text style={styles.statLabel}>Propriétés</Text>
            </View>
          </View>
          
          <View style={styles.statCard}>
            <Eye size={20} color="#3B82F6" strokeWidth={2} />
            <View style={styles.statInfo}>
              <Text style={styles.statNumber}>{filteredData.length}</Text>
              <Text style={styles.statLabel}>Affichées</Text>
            </View>
          </View>
        </View>

        {/* Properties List */}
        <View style={styles.propertiesSection}>
          <Text style={styles.sectionTitle}>Propriétés</Text>
          {filteredData.length === 0 ? (
            <View style={styles.emptyState}>
              <Database size={48} color="#6B7280" strokeWidth={1} />
              <Text style={styles.emptyStateTitle}>Aucune donnée</Text>
              <Text style={styles.emptyStateText}>
                Importez et traitez des fichiers PDF Centris pour voir les données ici
              </Text>
            </View>
          ) : (
            <View style={styles.propertiesList}>
              {filteredData.map(renderPropertyCard)}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function createStyles() {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#0a0a0a',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 24,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: '#FFFFFF',
      marginBottom: 4,
    },
    subtitle: {
      fontSize: 16,
      color: '#9CA3AF',
      fontWeight: '500',
    },
    refreshButton: {
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: '#1F1F23',
      borderWidth: 1,
      borderColor: '#374151',
      alignItems: 'center',
      justifyContent: 'center',
    },
    controlsSection: {
      paddingHorizontal: 20,
      marginBottom: 24,
      flexDirection: 'row',
      gap: 12,
    },
    searchContainer: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#1F1F23',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#374151',
      paddingHorizontal: 16,
      paddingVertical: 12,
      gap: 12,
    },
    searchInput: {
      flex: 1,
      fontSize: 16,
      color: '#9CA3AF',
    },
    filterContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#1F1F23',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#374151',
      paddingHorizontal: 16,
      paddingVertical: 12,
      gap: 8,
    },
    filterText: {
      fontSize: 14,
      color: '#D1D5DB',
      fontWeight: '500',
    },
    statsSection: {
      paddingHorizontal: 20,
      marginBottom: 32,
      flexDirection: 'row',
      gap: 16,
    },
    statCard: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#1F1F23',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#374151',
      padding: 16,
      gap: 12,
    },
    statInfo: {
      flex: 1,
    },
    statNumber: {
      fontSize: 20,
      fontWeight: '700',
      color: '#FFFFFF',
      marginBottom: 4,
    },
    statLabel: {
      fontSize: 12,
      color: '#9CA3AF',
      fontWeight: '500',
    },
    propertiesSection: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: '#FFFFFF',
      marginBottom: 16,
    },
    propertiesList: {
      gap: 16,
    },
    propertyCard: {
      backgroundColor: '#1F1F23',
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#374151',
      padding: 16,
    },
    propertyHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 12,
    },
    centrisNumber: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
    },
    centrisNumberText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#10B981',
    },
    propertyType: {
      backgroundColor: '#3B82F620',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 6,
    },
    propertyTypeText: {
      fontSize: 12,
      color: '#3B82F6',
      fontWeight: '500',
    },
    propertyInfo: {
      marginBottom: 12,
    },
    addressSection: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
      marginBottom: 8,
    },
    addressText: {
      flex: 1,
      fontSize: 14,
      color: '#D1D5DB',
      lineHeight: 20,
    },
    priceSection: {
      marginBottom: 8,
    },
    priceText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    propertyFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingTop: 12,
      borderTopWidth: 1,
      borderTopColor: '#374151',
    },
    quartierText: {
      fontSize: 12,
      color: '#9CA3AF',
      fontWeight: '500',
    },
    contactInfo: {
      alignItems: 'flex-end',
    },
    brokerText: {
      fontSize: 12,
      color: '#8B5CF6',
      fontWeight: '500',
    },
    emptyState: {
      alignItems: 'center',
      paddingVertical: 48,
    },
    emptyStateTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#FFFFFF',
      marginTop: 16,
      marginBottom: 8,
    },
    emptyStateText: {
      fontSize: 14,
      color: '#9CA3AF',
      textAlign: 'center',
      lineHeight: 20,
    },
    detailsContainer: {
      flex: 1,
    },
    detailsHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 24,
    },
    backButton: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      backgroundColor: '#1F1F23',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#374151',
    },
    backButtonText: {
      fontSize: 16,
      color: '#10B981',
      fontWeight: '500',
    },
    copyAllButton: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 8,
      backgroundColor: '#10B981',
      borderRadius: 8,
      gap: 8,
    },
    copyAllButtonText: {
      fontSize: 14,
      color: '#FFFFFF',
      fontWeight: '600',
    },
    detailsContent: {
      paddingHorizontal: 20,
    },
    detailsTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: '#FFFFFF',
      marginBottom: 24,
    },
    detailSection: {
      backgroundColor: '#1F1F23',
      borderRadius: 16,
      borderWidth: 1,
      borderColor: '#374151',
      padding: 20,
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#FFFFFF',
      marginBottom: 16,
    },
    detailRow: {
      marginBottom: 16,
    },
    detailLabel: {
      fontSize: 14,
      color: '#9CA3AF',
      fontWeight: '500',
      marginBottom: 4,
    },
    detailValue: {
      fontSize: 16,
      color: '#FFFFFF',
      lineHeight: 22,
    },
    detailValueContainer: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 8,
    },
    priceHighlight: {
      color: '#10B981',
      fontWeight: '600',
    },
  });
}