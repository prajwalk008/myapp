import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Welcome Home 👋</Text>
        <Text style={styles.subtitle}>Choose an option below</Text>

        {/* Book Appointment */}
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("BookAppointment")}>
        <Ionicons name="calendar" size={40} color="#0066FF" />
        <Text style={styles.cardText}>Book Appointment</Text>
      </TouchableOpacity>

        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate("GetPrescription")}>
  <Ionicons name="document-text" size={40} color="#0066FF" />
  <Text style={styles.cardText}>Get Doctor Prescription</Text>
</TouchableOpacity>

          {/*Emergency Cons */}
            <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("EmergencyContacts")}
    >
      <Ionicons name="call" size={40} color="#0066FF" />
      <Text style={styles.cardText}>Emergency Contacts</Text>
    </TouchableOpacity>



        {/* Chat With Us */}
        <TouchableOpacity style={styles.card}>
          <Ionicons name="chatbubble-ellipses" size={40} color="#0066FF" />
          <Text style={styles.cardText}>Chat With Us</Text>
        </TouchableOpacity>

        {/* Account */}
        <TouchableOpacity style={styles.card} onPress={()=> navigation.navigate("Account")}>
          <Ionicons name="person-circle" size={40} color="#0066FF" />
          <Text style={styles.cardText}>Account</Text>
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
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginTop: 10,
    color: '#222',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
    color: '#555',
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 25,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  cardText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
  },
});