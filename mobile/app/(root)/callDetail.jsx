// CallDetail.js
import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function CallDetail() {
  const { data } = useLocalSearchParams();
  const router = useRouter();
  const callData = JSON.parse(data);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Call Details</Text>
      </View>

      {/* Card principale */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Call Info</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Caller:</Text>
          <Text style={styles.value}>{callData.caller_number}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Callee:</Text>
          <Text style={styles.value}>{callData.callee_number}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Type:</Text>
          <Text style={styles.value}>{callData.call_type}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Duration:</Text>
          <Text style={styles.value}>
            {Math.floor(callData.call_duration / 60)}m {callData.call_duration % 60}s
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Fraud Type:</Text>
          <Text style={[styles.value, { color: callData.predicted_fraud_type !== "Normal" ? "#FF4D4D" : "#2ECC71" }]}>
            {callData.predicted_fraud_type}
          </Text>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Technical Info</Text>
        <View style={styles.row}>
          <Text style={styles.label}>Start:</Text>
          <Text style={styles.value}>{callData.call_timestamp}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>End:</Text>
          <Text style={styles.value}>{callData.call_end_time}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>IMSI:</Text>
          <Text style={styles.value}>{callData.imsi}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>IMEI:</Text>
          <Text style={styles.value}>{callData.imei}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>MCC:</Text>
          <Text style={styles.value}>{callData.mcc}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>MNC:</Text>
          <Text style={styles.value}>{callData.mnc}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>LAC:</Text>
          <Text style={styles.value}>{callData.lac}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Cell ID:</Text>
          <Text style={styles.value}>{callData.cell_id}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>Confidence:</Text>
          <Text style={styles.value}>{callData.confidence}</Text>
        </View>

      </View>
        <TouchableOpacity style={styles.goBackButton} onPress={() => router.back()}>
          <Text style={styles.goBackButtonText}>← Go Back</Text>
        </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f0f4f7" },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  headerTitle: { fontSize: 26, fontWeight: "700", color: "#333333ff", marginLeft:"130",paddingTop:"5" },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 12, color: "#333" },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  label: { fontSize: 14, fontWeight: "600", color: "#555" },
  value: { fontSize: 14, color: "#333", textAlign: "right" },
  goBackButton: {
    marginTop: 30,
    backgroundColor: "#4A90E2",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  goBackButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  goBackButton: {
  marginTop: 30,
  backgroundColor: "#4A90E2",
  paddingVertical: 12,
  borderRadius: 12,
  width: "70%",           // largeur à 50% du conteneur
  alignSelf: "center",    // centre le bouton horizontalement
  alignItems: "center",   // centre le texte à l'intérieur
},

});
