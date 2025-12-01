import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
  Linking
} from 'react-native';

export default function EmergencyContactsScreen({ navigation }) {
  const [contacts, setContacts] = useState([
    // Example dummy contact
    // { name: 'Rohan Sharma', relation: 'Brother', phone: '9876543210' }
  ]);

  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [phone, setPhone] = useState('');

  const addContact = () => {
    if (!name || !relation || !phone) {
      alert('Please fill all fields');
      return;
    }
    setContacts([...contacts, { name, relation, phone }]);
    setName('');
    setRelation('');
    setPhone('');
    setShowAdd(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Emergency Contacts</Text>

        {contacts.length === 0 && (
          <Text style={styles.emptyText}>No contacts added yet.</Text>
        )}

        {contacts.map((c, idx) => (
          <View key={idx} style={styles.card}>
            <Text style={styles.name}>{c.name}</Text>
            <Text style={styles.detail}>Relation: {c.relation}</Text>
            <Text style={styles.detail}>Phone: {c.phone}</Text>

            <TouchableOpacity
              style={styles.callBtn}
              onPress={() => Linking.openURL(`tel:${c.phone}`)}
            >
              <Text style={styles.callText}>Contact</Text>
            </TouchableOpacity>
          </View>
        ))}

        {!showAdd && (
          <TouchableOpacity style={styles.addBtn} onPress={() => setShowAdd(true)}>
            <Text style={styles.addText}>+ Add New Contact</Text>
          </TouchableOpacity>
        )}

        {showAdd && (
          <View style={styles.addBox}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter name"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Relation</Text>
            <TextInput
              style={styles.input}
              placeholder="Relation (e.g., Mother, Friend)"
              value={relation}
              onChangeText={setRelation}
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter phone number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />

            <TouchableOpacity style={styles.saveBtn} onPress={addContact}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn} onPress={() => setShowAdd(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  content: { padding: 20 },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 6,
  },
  detail: { fontSize: 15, color: '#444' },
  callBtn: {
    backgroundColor: '#0066FF',
    padding: 10,
    borderRadius: 8,
    marginTop: 12,
    alignItems: 'center',
  },
  callText: { color: 'white', fontWeight: '700' },
  addBtn: {
    backgroundColor: '#28A745',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  addText: { color: 'white', fontSize: 18, fontWeight: '700' },
  addBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    elevation: 2,
    marginTop: 10,
  },
  label: { fontSize: 15, fontWeight: '600', marginTop: 10 },
  input: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 10,
    marginTop: 6,
  },
  saveBtn: {
    backgroundColor: '#0066FF',
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: 'center',
  },
  saveText: { color: 'white', fontWeight: '700', fontSize: 16 },
  cancelBtn: {
    backgroundColor: '#ccc',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  cancelText: { fontWeight: '700', color: '#333' },
});
