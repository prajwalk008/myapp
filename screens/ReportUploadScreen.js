import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Image,
  ScrollView,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

export default function ReportUploadScreen({navigation}) {
  const [files, setFiles] = useState([]);
  const [processing, setProcessing] = useState(false);

  const pickFiles = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['application/pdf', 'image/*'],
        multiple: true,
      });

      if (!result.canceled) {
        setFiles(result.assets);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleProcess = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      alert('✅ Processing completed!');
    navigation.navigate('DailyRoutine');
    }, 6000);


  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Upload Your Report</Text>
        <Text style={styles.subtitle}>Select PDFs or Images from your device</Text>

        <TouchableOpacity style={styles.button} onPress={pickFiles}>
          <Text style={styles.buttonText}>Choose & Upload</Text>
        </TouchableOpacity>

        <View style={{ marginTop: 20, width: '100%' }}>
          {files.length > 0 && (
            <Text style={styles.selectedTitle}>Selected Files:</Text>
          )}

          {files.map((file, index) => (
            <View key={index} style={styles.fileItem}>
              {file.mimeType?.startsWith('image/') ? (
                <Image source={{ uri: file.uri }} style={styles.previewImage} />
              ) : (
                <Image
                  source={{ uri: 'https://cdn-icons-png.flaticon.com/512/337/337946.png' }}
                  style={styles.previewIcon}
                />
              )}
              <Text style={styles.fileName}>{file.name}</Text>
            </View>
          ))}
        </View>

        {files.length > 0 && (
          <TouchableOpacity style={styles.processBtn} onPress={handleProcess} disabled={processing}>
            {processing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.processText}>Submit & Process</Text>
            )}
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#222',
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#0066FF',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  selectedTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  fileName: {
    marginLeft: 10,
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  previewImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
  },
  previewIcon: {
    width: 40,
    height: 40,
    opacity: 0.7,
  },
  processBtn: {
    backgroundColor: '#28A745',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 25,
    width: '80%',
    alignItems: 'center',
  },
  processText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});