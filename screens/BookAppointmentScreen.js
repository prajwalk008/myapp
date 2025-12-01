import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function BookAppointmentScreen({ navigation }) {
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(null);
  const [showPicker, setShowPicker] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Book Appointment</Text>
        
        <Text style={styles.label}>How are you feeling?</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Describe your symptoms, health concerns, or how you're feeling..."
          multiline
          numberOfLines={5}
          value={description}
          onChangeText={setDescription}
        />

        <Text style={styles.label}>Select Appointment Date</Text>
        <TouchableOpacity
          style={styles.dateBtn}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.dateText}>
            {date ? date.toLocaleDateString() : 'Choose Date'}
          </Text>
        </TouchableOpacity>

        {showPicker && (
          <DateTimePicker
            mode="date"
            value={date || new Date()}
            onChange={(e, selected) => {
              setShowPicker(false);
              if (selected) setDate(selected);
            }}
          />
        )}

        <TouchableOpacity
          style={styles.submitBtn}
          onPress={() => alert('Appointment Request Submitted!')}
        >
          <Text style={styles.submitText}>Submit</Text>
        </TouchableOpacity>
      </View>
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
    marginBottom: 20,
    textAlign: 'center',
    color: '#222',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 6,
  },
  textArea: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    height: 120,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  dateBtn: {
    backgroundColor: '#0066FF',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 5,
  },
  dateText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  submitBtn: {
    backgroundColor: '#28A745',
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 30,
  },
  submitText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },
});