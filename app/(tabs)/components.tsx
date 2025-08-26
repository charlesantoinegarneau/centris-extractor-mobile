import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Upload, FileText, X, CheckCircle, AlertTriangle } from 'lucide-react-native';
import { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';

interface PDFFile {
  uri: string;
  name: string;
  size: number;
  type: string;
}

export default function PDFImportScreen() {
  const [selectedFiles, setSelectedFiles] = useState<PDFFile[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  const styles = createStyles();

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const selectPDFFiles = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: 'application/pdf',
        multiple: true,
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets) {
        const validFiles: PDFFile[] = result.assets.map(asset => ({
          uri: asset.uri,
          name: asset.name,
          size: asset.size || 0,
          type: asset.mimeType || 'application/pdf',
        }));
        
        setSelectedFiles(prev => [...prev, ...validFiles]);
      }
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de sélectionner les fichiers PDF');
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const clearAllFiles = () => {
    setSelectedFiles([]);
  };

  const processFiles = async () => {
    if (selectedFiles.length === 0) {
      Alert.alert('Aucun fichier', 'Veuillez sélectionner au moins un fichier PDF');
      return;
    }

    setIsProcessing(true);
    
    // Simulated processing - in real app, this would extract PDF data
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    Alert.alert('Succès', 'Les fichiers PDF ont été traités avec succès');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Import PDF Centris</Text>
          <Text style={styles.subtitle}>Sélectionnez vos fichiers PDF pour extraction</Text>
        </View>

        {/* Drop Zone */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[styles.dropZone, dragActive && styles.dropZoneActive]}
            onPress={selectPDFFiles}
            disabled={isProcessing}
          >
            <LinearGradient
              colors={['#1F2937', '#374151']}
              style={styles.dropZoneGradient}
            >
              <Upload size={48} color="#10B981" strokeWidth={1.5} />
              <Text style={styles.dropZoneTitle}>
                Cliquez pour sélectionner des PDF
              </Text>
              <Text style={styles.dropZoneSubtitle}>
                ou glissez-déposez vos fichiers ici
              </Text>
              <View style={styles.acceptedFormats}>
                <Text style={styles.formatText}>Formats acceptés: PDF uniquement</Text>
                <Text style={styles.formatText}>Taille max: 50MB par fichier</Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Selected Files */}
        {selectedFiles.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Fichiers sélectionnés ({selectedFiles.length})
              </Text>
              <TouchableOpacity onPress={clearAllFiles} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>Effacer tout</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.filesList}>
              {selectedFiles.map((file, index) => (
                <View key={index} style={styles.fileItem}>
                  <View style={styles.fileIcon}>
                    <FileText size={24} color="#EF4444" strokeWidth={2} />
                  </View>
                  <View style={styles.fileInfo}>
                    <Text style={styles.fileName} numberOfLines={1}>
                      {file.name}
                    </Text>
                    <Text style={styles.fileSize}>
                      {formatFileSize(file.size)}
                    </Text>
                  </View>
                  <View style={styles.fileStatus}>
                    <CheckCircle size={20} color="#10B981" strokeWidth={2} />
                  </View>
                  <TouchableOpacity 
                    onPress={() => removeFile(index)}
                    style={styles.removeButton}
                  >
                    <X size={20} color="#9CA3AF" strokeWidth={2} />
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Processing Controls */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[
              styles.processButton,
              (selectedFiles.length === 0 || isProcessing) && styles.processButtonDisabled
            ]}
            onPress={processFiles}
            disabled={selectedFiles.length === 0 || isProcessing}
          >
            {isProcessing ? (
              <View style={styles.processingContent}>
                <ActivityIndicator size="small" color="#FFFFFF" />
                <Text style={styles.processButtonText}>Traitement en cours...</Text>
              </View>
            ) : (
              <Text style={styles.processButtonText}>
                Traiter {selectedFiles.length} fichier{selectedFiles.length > 1 ? 's' : ''}
              </Text>
            )}
          </TouchableOpacity>
          
          {selectedFiles.length > 0 && (
            <View style={styles.infoBox}>
              <AlertTriangle size={16} color="#F59E0B" strokeWidth={2} />
              <Text style={styles.infoText}>
                Le traitement peut prendre quelques minutes selon la taille des fichiers
              </Text>
            </View>
          )}
        </View>

        {/* Instructions */}
        <View style={styles.section}>
          <Text style={styles.instructionsTitle}>Instructions</Text>
          <View style={styles.instructionsList}>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionBullet}>1.</Text>
              <Text style={styles.instructionText}>
                Sélectionnez uniquement des fichiers PDF au format Centris
              </Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionBullet}>2.</Text>
              <Text style={styles.instructionText}>
                Vérifiez que les PDF contiennent des données immobilières valides
              </Text>
            </View>
            <View style={styles.instructionItem}>
              <Text style={styles.instructionBullet}>3.</Text>
              <Text style={styles.instructionText}>
                Lancez le traitement pour extraire automatiquement les données
              </Text>
            </View>
          </View>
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
      paddingHorizontal: 20,
      paddingTop: 20,
      paddingBottom: 24,
    },
    title: {
      fontSize: 28,
      fontWeight: '700',
      color: '#FFFFFF',
      marginBottom: 8,
    },
    subtitle: {
      fontSize: 16,
      color: '#9CA3AF',
      fontWeight: '500',
    },
    section: {
      paddingHorizontal: 20,
      marginBottom: 32,
    },
    dropZone: {
      borderRadius: 16,
      overflow: 'hidden',
    },
    dropZoneActive: {
      transform: [{ scale: 1.02 }],
    },
    dropZoneGradient: {
      padding: 48,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: '#374151',
      borderStyle: 'dashed',
      borderRadius: 16,
    },
    dropZoneTitle: {
      fontSize: 20,
      fontWeight: '600',
      color: '#FFFFFF',
      marginTop: 16,
      marginBottom: 8,
      textAlign: 'center',
    },
    dropZoneSubtitle: {
      fontSize: 16,
      color: '#9CA3AF',
      textAlign: 'center',
      marginBottom: 24,
    },
    acceptedFormats: {
      alignItems: 'center',
    },
    formatText: {
      fontSize: 14,
      color: '#6B7280',
      marginBottom: 4,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    clearButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      backgroundColor: '#374151',
      borderRadius: 8,
    },
    clearButtonText: {
      fontSize: 14,
      color: '#EF4444',
      fontWeight: '500',
    },
    filesList: {
      gap: 12,
    },
    fileItem: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 16,
      backgroundColor: '#1F1F23',
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#374151',
    },
    fileIcon: {
      marginRight: 12,
    },
    fileInfo: {
      flex: 1,
    },
    fileName: {
      fontSize: 16,
      fontWeight: '500',
      color: '#FFFFFF',
      marginBottom: 4,
    },
    fileSize: {
      fontSize: 14,
      color: '#9CA3AF',
    },
    fileStatus: {
      marginRight: 12,
    },
    removeButton: {
      padding: 4,
    },
    processButton: {
      backgroundColor: '#10B981',
      paddingVertical: 16,
      paddingHorizontal: 24,
      borderRadius: 12,
      alignItems: 'center',
      marginBottom: 16,
    },
    processButtonDisabled: {
      backgroundColor: '#374151',
    },
    processButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: '#FFFFFF',
    },
    processingContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    infoBox: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      backgroundColor: '#1F2937',
      borderRadius: 8,
      borderLeftWidth: 4,
      borderLeftColor: '#F59E0B',
      gap: 12,
    },
    infoText: {
      fontSize: 14,
      color: '#D1D5DB',
      flex: 1,
    },
    instructionsTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: '#FFFFFF',
      marginBottom: 16,
    },
    instructionsList: {
      gap: 12,
    },
    instructionItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
    },
    instructionBullet: {
      fontSize: 16,
      fontWeight: '600',
      color: '#10B981',
      marginRight: 12,
      minWidth: 20,
    },
    instructionText: {
      fontSize: 16,
      color: '#D1D5DB',
      flex: 1,
      lineHeight: 22,
    },
  });
}