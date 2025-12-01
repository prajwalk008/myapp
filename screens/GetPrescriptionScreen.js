import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';

export default function GetPrescriptionScreen({ navigation }) {
  const [medicines, setMedicines] = useState('');
  const [condition, setCondition] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Get a Doctor Prescription</Text>
        <Text style={styles.subtitle}>Provide details so a doctor can review your condition</Text>

        {/* Current Medicines */}
        <Text style={styles.label}>Medicines You're Taking</Text>
        <TextInput
          style={styles.textArea}
          placeholder="List any medicines you're taking right now (optional).\nExample: Metformin 500mg, Vitamin D3, etc."
          multiline
          value={medicines}
          onChangeText={setMedicines}
        />

        {/* Patient Condition */}
        <Text style={styles.label}>How Are You Feeling?</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Describe your symptoms or condition..."
          multiline
          value={condition}
          onChangeText={setCondition}
        />

        <TouchableOpacity
          style={styles.submitBtn}
          onPress={() => alert('Prescription Request Submitted!')}
        >
          <Text style={styles.submitText}>Submit Request</Text>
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
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
    color: '#222',
  },
  subtitle: {
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 25,
    color: '#555',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  textArea: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    minHeight: 120,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 20,
  },
  submitBtn: {
    backgroundColor: '#0066FF',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  submitText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },
});
