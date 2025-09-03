// app/search.jsx
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PageLoader from "../../components/PageLoader";
import { useTransactions } from "../../hooks/useTransactions";
import { useUser } from "@clerk/clerk-expo";

export default function SearchPage() {
  const { user } = useUser();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("learning");

  const { isLoading, loadData } = useTransactions(user.id);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const fraudTypes = [
    {
      type: "SIM Box Fraud",
      icon: "phone-portrait-outline",
      desc: "Utilisation d’un appareil (SIM Box) pour rediriger des appels internationaux en tant qu’appels locaux.",
      justification: "MCC ≠ 603 et type d'appel = National.",
    },
    {
      type: "Wangiri Fraud",
      icon: "call-outline",
      desc: "Arnaque par appels en absence (One Ring).",
      justification: "Durée = 0 et numéro international appelant plusieurs numéros locaux rapidement.",
    },
    {
      type: "Night Call Fraud",
      icon: "moon-outline",
      desc: "Appels suspects effectués la nuit.",
      justification: "Détecté entre 01h et 05h du matin.",
    },
    {
      type: "Short Calls Fraud",
      icon: "timer-outline",
      desc: "Multiples appels très courts vers plusieurs numéros.",
      justification: "Durée < seuil et appels répétés depuis un numéro national.",
    },
    {
      type: "Shared IMEI Fraud",
      icon: "finger-print-outline",
      desc: "Même IMEI utilisé pour plusieurs appels.",
      justification: "IMEI répété sur différents appels nationaux.",
    },
    {
      type: "SIM Cloning",
      icon: "duplicate-outline",
      desc: "Même IMSI utilisé frauduleusement sur plusieurs téléphones.",
      justification: "IMSI identique, MCC = 603 et appels nationaux détectés.",
    },
  ];

  const tabs = [
    { name: "home", label: "Home", icon: "home", color: "#007AFF", route: "/" },
    { name: "files", label: "Files", icon: "folder", color: "#007AFF", route: "/file" },
    { name: "learning", label: "Learning", icon: "book", color: "#007AFF", route: "" },
    { name: "search", label: "Search", icon: "search", color: "#007AFF", route: "/search" },
  ];

  if (isLoading) return <PageLoader />;

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <Text style={styles.pageTitle}>📡 Types de Fraude Télécom</Text>
      <Text style={styles.pageSubtitle}>
        Découvrez les différents types de fraude et leurs critères de détection.
      </Text>

      {/* FRAUD CARDS */}
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {fraudTypes.map((fraud, index) => (
          <View key={index} style={styles.card}>
            <Ionicons name={fraud.icon} size={32} color="#0056b3" style={styles.cardIcon} />
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{fraud.type}</Text>
              <Text style={styles.cardDesc}>{fraud.desc}</Text>
              <Text style={styles.justification}>
                🔍 <Text style={styles.justificationLabel}>Justification :</Text> {fraud.justification}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.name}
            onPress={() => {
              setActiveTab(tab.name);
              router.push(tab.route);
            }}
            style={styles.navItem}
          >
            <Ionicons
              name={tab.icon}
              size={24}
              color={activeTab === tab.name ? tab.color : "#8a8a8a"}
            />
            <Text
              style={[
                styles.navText,
                { color: activeTab === tab.name ? tab.color : "#8a8a8a" },
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f8ff", paddingHorizontal: 18, paddingTop: 25, backgroundColor:"" },

  // Header
  pageTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#003366",
    textAlign: "center",
    marginBottom: 6,
    
  },
  pageSubtitle: {
    fontSize: 15,
    color: "#0e1011ff",
    textAlign: "center",
    marginBottom: 18,
  },

  // Cards
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardIcon: { marginRight: 14, marginTop: 4 },
  cardTitle: { fontSize: 17, fontWeight: "700", color: "#0b0c0cff" },
  cardDesc: { fontSize: 14, color: "#080707ff", marginTop: 4, lineHeight: 20 },
  justification: { fontSize: 13, marginTop: 8, color: "#0056b3", lineHeight: 18 },
  justificationLabel: { fontWeight: "700", color: "#003366" },

  // Bottom navigation
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#cce0ff",
    backgroundColor: "#fff",
  },
  navItem: { alignItems: "center",marginBottom: 20 },
  navText: { fontSize: 13, marginTop: 5, fontWeight: "600" },
});
