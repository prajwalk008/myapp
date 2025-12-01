import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Image
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';

export default function UploadExtraReportsScreen({ navigation }) {
  const [files, setFiles] = useState([]);
  const [processing, setProcessing] = useState(false);

  const pickFiles = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        multiple: true,
        copyToCacheDirectory: false,
      });

      if (result.canceled) return;

      setFiles(result.assets || []);
    } catch (err) {
      console.log(err);
    }
  };

  const processDocs = () => {
    if (files.length === 0) {
      alert('Please select at least one document.');
      return;
    }

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      alert('✅ Documents processed successfully.');
    }, 2500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Upload Additional Reports</Text>
        <Text style={styles.subtitle}>Select and upload your medical documents</Text>

        <TouchableOpacity style={styles.uploadBtn} onPress={pickFiles}>
          <Text style={styles.uploadText}>Choose Documents</Text>
        </TouchableOpacity>

        {files.length > 0 && (
          <View style={styles.fileList}>
            {files.map((f, idx) => (
              <View key={idx} style={styles.fileItem}>
                <Image
                  source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3132/3132693.png' }}
                  style={{ width: 30, height: 30, marginRight: 10 }}
                />
                <Text style={styles.fileName}>{f.name}</Text>
              </View>
            ))}
          </View>
        )}

        <TouchableOpacity
          style={styles.processBtn}
          onPress={processDocs}
          disabled={processing}
        >
          {processing ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.processText}>Process</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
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
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
    fontSize: 15,
  },
  uploadBtn: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  uploadText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  fileList: {
    marginBottom: 20,
  },
  fileItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 1,
  },
  fileName: {
    fontSize: 15,
    color: '#333',
  },
  processBtn: {
    backgroundColor: '#28A745',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  processText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
  backBtn: {
    backgroundColor: '#ccc',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
});
