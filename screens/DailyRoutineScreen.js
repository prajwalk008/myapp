import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TextInput,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import Slider from "@react-native-community/slider";

export default function DailyRoutineScreen({ navigation }) {
  const [wakeTime, setWakeTime] = useState(new Date());
  const [showWakePicker, setShowWakePicker] = useState(false);

  const [sleepTime, setSleepTime] = useState(new Date());
  const [showSleepPicker, setShowSleepPicker] = useState(false);

  const [activity, setActivity] = useState("Sedentary");
  const [yoga, setYoga] = useState("Yes");
  const [yogaFreq, setYogaFreq] = useState("");

  const [screenTime, setScreenTime] = useState(2);
  const [water, setWater] = useState("1–2L");
  const [teaCoffee, setTeaCoffee] = useState(0);
  const [diet, setDiet] = useState("Veg");
  const [salt, setSalt] = useState("Normal");
  const [stress, setStress] = useState("Moderate");
  const [smoke, setSmoke] = useState("No");
  const [alcohol, setAlcohol] = useState("Never");
  const [weightAware, setWeightAware] = useState("Healthy");
  const [fastFood, setFastFood] = useState("Weekly");

  const [symptoms, setSymptoms] = useState([]);

  const toggleSymptom = (value) => {
    setSymptoms((prev) =>
      prev.includes(value) ? prev.filter((x) => x !== value) : [...prev, value]
    );
  };

  const OptionGroup = ({ label, options, value, onChange }) => (
    <View style={styles.groupBox}>
      <Text style={styles.groupLabel}>{label}</Text>
      <View style={styles.optionRow}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt}
            style={[styles.optionBtn, value === opt && styles.optionBtnActive]}
            onPress={() => onChange(opt)}
          >
            <Text style={[styles.optionText, value === opt && styles.optionTextActive]}>
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const NumberGroup = ({ label, value, onChange }) => (
    <View style={styles.groupBox}>
      <Text style={styles.groupLabel}>{label}</Text>
      <View style={styles.optionRow}>
        {[0, 1, 2, "3+"].map((opt) => (
          <TouchableOpacity
            key={String(opt)}
            style={[styles.optionBtn, value === opt && styles.optionBtnActive]}
            onPress={() => onChange(opt)}
          >
            <Text style={[styles.optionText, value === opt && styles.optionTextActive]}>
              {opt}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Your Daily Routine</Text>
        <Text style={styles.subtitle}>Helps us understand your health better</Text>

        {/* Wake Time */}
        <View style={styles.groupBox}>
          <Text style={styles.groupLabel}>Wake Time</Text>
          <TouchableOpacity style={styles.timeBtn} onPress={() => setShowWakePicker(true)}>
            <Text style={styles.timeText}>
              {wakeTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </Text>
          </TouchableOpacity>
          {showWakePicker && (
            <DateTimePicker
              value={wakeTime}
              mode="time"
              onChange={(e, date) => {
                setShowWakePicker(false);
                if (date) setWakeTime(date);
              }}
            />
          )}
        </View>

        {/* Sleep Time */}
        <View style={styles.groupBox}>
          <Text style={styles.groupLabel}>Sleep Time</Text>
          <TouchableOpacity style={styles.timeBtn} onPress={() => setShowSleepPicker(true)}>
            <Text style={styles.timeText}>
              {sleepTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </Text>
          </TouchableOpacity>
          {showSleepPicker && (
            <DateTimePicker
              value={sleepTime}
              mode="time"
              onChange={(e, date) => {
                setShowSleepPicker(false);
                if (date) setSleepTime(date);
              }}
            />
          )}
        </View>

        <OptionGroup
          label="Activity Level"
          options={["Sedentary", "Light", "Moderate", "Active"]}
          value={activity}
          onChange={setActivity}
        />

        <OptionGroup label="Yoga?" options={["Yes", "No"]} value={yoga} onChange={setYoga} />

        {yoga === "Yes" && (
          <View style={styles.groupBox}>
            <Text style={styles.groupLabel}>Yoga Frequency</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Daily"
              value={yogaFreq}
              onChangeText={setYogaFreq}
            />
          </View>
        )}

        {/* Screen Time Slider */}
        <View style={styles.groupBox}>
          <Text style={styles.groupLabel}>Screen Time (hours)</Text>
          <Slider
            style={{ width: "100%" }}
            minimumValue={0}
            maximumValue={10}
            step={1}
            value={screenTime}
            onValueChange={setScreenTime}
          />
          <Text style={styles.sliderValue}>{screenTime} hrs</Text>
        </View>

        <OptionGroup
          label="Water Intake"
          options={["<1L", "1–2L", "2–3L", ">3L"]}
          value={water}
          onChange={setWater}
        />

        <NumberGroup
          label="Tea / Coffee (cups per day)"
          value={teaCoffee}
          onChange={setTeaCoffee}
        />

        <OptionGroup
          label="Diet Type"
          options={["Veg", "Non-Veg", "Vegan", "Mixed"]}
          value={diet}
          onChange={setDiet}
        />

        <OptionGroup
          label="Salt Intake"
          options={["Low", "Normal", "Salty", "Very Salty"]}
          value={salt}
          onChange={setSalt}
        />

        <OptionGroup
          label="Stress Level"
          options={["Low", "Moderate", "High", "Very High"]}
          value={stress}
          onChange={setStress}
        />

        <OptionGroup
          label="Smoking"
          options={["No", "Sometimes", "Regularly"]}
          value={smoke}
          onChange={setSmoke}
        />

        <OptionGroup
          label="Alcohol"
          options={["Never", "Occasionally", "Weekly", "Daily"]}
          value={alcohol}
          onChange={setAlcohol}
        />

        <OptionGroup
          label="Weight Awareness"
          options={["Underweight", "Healthy", "Slightly Overweight", "Overweight"]}
          value={weightAware}
          onChange={setWeightAware}
        />

        <OptionGroup
          label="Fast Food Frequency"
          options={["Rarely", "Weekly", "Few times/week", "Daily"]}
          value={fastFood}
          onChange={setFastFood}
        />

        {/* Symptoms */}
        <View style={styles.groupBox}>
          <Text style={styles.groupLabel}>Symptoms</Text>
          <View style={styles.optionRow}>
            {["Headache", "Dizziness", "Fatigue", "None"].map((sym) => (
              <TouchableOpacity
                key={sym}
                style={[styles.symptomBtn, symptoms.includes(sym) && styles.symptomActive]}
                onPress={() => toggleSymptom(sym)}
              >
                <Text
                  style={[styles.symptomText, symptoms.includes(sym) && styles.symptomTextActive]}
                >
                  {sym}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Submit */}
        <TouchableOpacity
          style={styles.submitBtn}
          onPress={() => navigation.navigate("BPTracking")}
        >
          <Text style={styles.submitText}>Save & Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: 20,
  },
  groupBox: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 1,
  },
  groupLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    // If your RN < 0.71 doesn't support gap, uncomment the margins in option buttons below
    gap: 10,
  },
  optionBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginRight: 8,   // fallback spacing
    marginBottom: 8,  // fallback spacing
  },
  optionBtnActive: {
    backgroundColor: "#0066FF",
  },
  optionText: {
    color: "#333",
  },
  optionTextActive: {
    color: "white",
    fontWeight: "700",
  },
  timeBtn: {
    backgroundColor: "#0066FF",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  timeText: {
    color: "white",
    fontWeight: "700",
  },
  sliderValue: {
    marginTop: 10,
    textAlign: "center",
    fontWeight: "700",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginTop: 10,
  },
  symptomBtn: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
    backgroundColor: "#eee",
    marginRight: 8,
    marginBottom: 8,
  },
  symptomActive: {
    backgroundColor: "#0066FF",
  },
  symptomText: {
    color: "#333",
  },
  symptomTextActive: {
    color: "white",
    fontWeight: "700",
  },
  submitBtn: {
    backgroundColor: "#28A745",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
  },
  submitText: {
    color: "white",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
  },
});
