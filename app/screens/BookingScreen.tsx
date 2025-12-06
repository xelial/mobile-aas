import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const BookingScreen = () => {
  const navigation = useNavigation();
  const [selectedCounselor, setSelectedCounselor] = useState("");
  const [date, setDate] = useState(new Date());
  const [time, setTime] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [reason, setReason] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const counselors = [
    { id: "1", name: "Dr. Sarah Wilson", specialty: "Academic Counseling" },
    { id: "2", name: "Prof. Michael Chen", specialty: "Career Guidance" },
    { id: "3", name: "Ms. Lisa Park", specialty: "Personal Counseling" },
    { id: "4", name: "Dr. Robert Kim", specialty: "Stress Management" },
  ];

  const availableLocations = [
    "Room 301 - Main Building",
    "Room 205 - Counseling Center",
    "Room 102 - Student Services",
    "Room 408 - Faculty Building",
  ];

  const handleSubmit = () => {
    if (!selectedCounselor || !reason || !location) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    Alert.alert(
      "Booking Confirmed",
      "Your counseling session has been booked successfully!",
      [
        {
          text: "OK",
          onPress: () => navigation.navigate("Pending" as never),
        },
      ]
    );
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.title}>Book Counseling Session</Text>
          <Text style={styles.subtitle}>
            Schedule an offline counseling session
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Select Counselor *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {counselors.map((counselor) => (
              <TouchableOpacity
                key={counselor.id}
                style={[
                  styles.counselorOption,
                  selectedCounselor === counselor.id &&
                    styles.counselorOptionSelected,
                ]}
                onPress={() => setSelectedCounselor(counselor.id)}
              >
                <View style={styles.counselorAvatar}>
                  <Text style={styles.counselorAvatarText}>
                    {counselor.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </Text>
                </View>
                <Text
                  style={[
                    styles.counselorName,
                    selectedCounselor === counselor.id &&
                      styles.counselorNameSelected,
                  ]}
                >
                  {counselor.name}
                </Text>
                <Text style={styles.counselorSpecialty}>
                  {counselor.specialty}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View style={styles.datetimeContainer}>
            <View style={styles.datetimeColumn}>
              <Text style={styles.label}>Select Date *</Text>
              <TouchableOpacity
                style={styles.datetimeButton}
                onPress={() => setShowDatePicker(true)}
              >
                <Text style={styles.datetimeButtonText}>
                  {formatDate(date)}
                </Text>
              </TouchableOpacity>
            </View>

            <View style={styles.datetimeColumn}>
              <Text style={styles.label}>Select Time *</Text>
              <TouchableOpacity
                style={styles.datetimeButton}
                onPress={() => setShowTimePicker(true)}
              >
                <Text style={styles.datetimeButtonText}>
                  {formatTime(time)}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.label}>Reason for Counseling *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Briefly describe what you'd like to discuss"
            value={reason}
            onChangeText={setReason}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            placeholderTextColor="#999"
          />

          <Text style={styles.label}>Preferred Location *</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {availableLocations.map((loc, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.locationOption,
                  location === loc && styles.locationOptionSelected,
                ]}
                onPress={() => setLocation(loc)}
              >
                <Text
                  style={[
                    styles.locationText,
                    location === loc && styles.locationTextSelected,
                  ]}
                >
                  {loc}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <Text style={styles.label}>Additional Notes</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Any additional information you'd like to share"
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            placeholderTextColor="#999"
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
            <Text style={styles.submitButtonText}>Book Session</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  header: {
    padding: 24,
    backgroundColor: "#4a6fa5",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.8)",
  },
  form: {
    padding: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: 12,
    marginTop: 16,
  },
  counselorOption: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    width: 140,
    marginRight: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e0e0e0",
  },
  counselorOptionSelected: {
    borderColor: "#4a6fa5",
    backgroundColor: "#f0f7ff",
  },
  counselorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#e3f2fd",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  counselorAvatarText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#4a6fa5",
  },
  counselorName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 4,
  },
  counselorNameSelected: {
    color: "#4a6fa5",
  },
  counselorSpecialty: {
    fontSize: 12,
    color: "#7f8c8d",
    textAlign: "center",
  },
  datetimeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  datetimeColumn: {
    flex: 1,
    marginRight: 12,
  },
  datetimeButton: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dfe6e9",
    alignItems: "center",
  },
  datetimeButtonText: {
    fontSize: 14,
    color: "#2c3e50",
  },
  input: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dfe6e9",
    fontSize: 16,
    color: "#2c3e50",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  locationOption: {
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  locationOptionSelected: {
    borderColor: "#4a6fa5",
    backgroundColor: "#f0f7ff",
  },
  locationText: {
    fontSize: 14,
    color: "#2c3e50",
  },
  locationTextSelected: {
    color: "#4a6fa5",
    fontWeight: "600",
  },
  submitButton: {
    backgroundColor: "#4a6fa5",
    padding: 18,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 32,
    marginBottom: 24,
    shadowColor: "#4a6fa5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  submitButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default BookingScreen;
