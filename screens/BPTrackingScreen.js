import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

export default function BPTrackingScreen({ navigation }) {
  const emptyDay = () => ({ date: null, showPicker: false, slots: {} });
  const [days, setDays] = useState([
    emptyDay(),
    emptyDay(),
    emptyDay(),
    emptyDay(),
    emptyDay(),
    emptyDay(),
    emptyDay(),
  ]);

  const timeLabels = {
    morning: '5 AM - 11 AM',
    noon: '11 AM - 2 PM',
    afternoon: '2 PM - 5 PM',
    evening: '5 PM - 9 PM',
    night: '9 PM - 12 AM',
  };

  const slotNames = Object.keys(timeLabels);

  const saveBP = (dayIndex, slot, value) => {
    const updated = [...days];
    updated[dayIndex].slots[slot] = value;
    setDays(updated);
  };

  const calculateAverages = () => {
  const totalsSys = {};
  const totalsDia = {};
  const counts = {};

  slotNames.forEach((slot) => {
    totalsSys[slot] = 0;
    totalsDia[slot] = 0;
    counts[slot] = 0;
  });

  days.forEach((d) => {
    slotNames.forEach((slot) => {
      const val = d.slots[slot];
      if (val && val.includes("/")) {
        const [sys, dia] = val.split("/").map((x) => parseInt(x.trim()));

        if (!isNaN(sys) && !isNaN(dia)) {
          totalsSys[slot] += sys;
          totalsDia[slot] += dia;
          counts[slot]++;
        }
      }
    });
  });

  const avg = {};

  slotNames.forEach((slot) => {
    if (counts[slot]) {
      const avgSys = Math.round(totalsSys[slot] / counts[slot]);
      const avgDia = Math.round(totalsDia[slot] / counts[slot]);
      avg[slot] = `${avgSys}/${avgDia}`;
    } else {
      avg[slot] = "-";
    }
  });

  return avg;
};


  const averages = calculateAverages();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>7-Day BP Tracking</Text>
        <Text style={styles.subtitle}>Enter systolic/diastolic for each time slot</Text>

        {days.map((day, index) => (
          <View key={index} style={styles.dayBox}>
            <Text style={styles.dayLabel}>Day {index + 1}</Text>

            <TouchableOpacity
              style={styles.dateBtn}
              onPress={() => {
                const updated = [...days];
                updated[index].showPicker = true;
                setDays(updated);
              }}
            >
              <Text style={styles.dateText}>
                {day.date
                  ? day.date.toLocaleDateString()
                  : 'Select Date'}
              </Text>
            </TouchableOpacity>

            {day.showPicker && (
              <DateTimePicker
                value={day.date || new Date()}
                mode="date"
                onChange={(e, selected) => {
                  const updated = [...days];
                  updated[index].showPicker = false;
                  if (selected) updated[index].date = selected;
                  setDays(updated);
                }}
              />
            )}

            {day.date && (
              <View style={{ marginTop: 10 }}>
                {slotNames.map((slot) => (
                  <View key={slot} style={styles.slotRow}>
                    <Text style={styles.slotLabel}>
                      {slot.toUpperCase()} ({timeLabels[slot]})
                    </Text>
                    <TextInput
                      placeholder="120/80"
                      style={styles.input}
                      value={day.slots[slot] || ''}
                      onChangeText={(t) => saveBP(index, slot, t)}
                    />
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}

        <Text style={styles.avgTitle}>Averages</Text>
        {slotNames.map((slot) => (
          <Text key={slot} style={styles.avgText}>
            {slot.toUpperCase()}: {averages[slot]}
          </Text>
        ))}

        <TouchableOpacity
          style={styles.nextBtn}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.nextText}>Next</Text>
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
    marginBottom: 6,
    textAlign: 'center',
  },
  subtitle: {
    textAlign: 'center',
    color: '#555',
    marginBottom: 20,
  },
  dayBox: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 1,
    marginBottom: 20,
  },
  dayLabel: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  dateBtn: {
    backgroundColor: '#0066FF',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  dateText: {
    color: '#fff',
    fontWeight: '700',
  },
  slotRow: {
    marginTop: 15,
  },
  slotLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#f2f2f2',
    padding: 10,
    borderRadius: 8,
  },
  avgTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 20,
  },
  avgText: {
    fontSize: 16,
    marginTop: 5,
  },
  nextBtn: {
    backgroundColor: '#28A745',
    padding: 14,
    borderRadius: 10,
    marginTop: 25,
  },
  nextText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
  },
});
