// app/search.jsx
import { useUser } from "@clerk/clerk-expo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { 
  View, TextInput, FlatList, Text, TouchableOpacity, Keyboard, StyleSheet, ScrollView 
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles as homeStyles } from "../../assets/styles/home.styles";
import { useTransactions } from "../../hooks/useTransactions";
import { CallItem } from "../../components/TransactionItem";
import NoTransactionsFound from "../../components/NoTransactionsFound";

export default function SearchPage() {
  const { user } = useUser();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("search");
  const [searchText, setSearchText] = useState("");
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [summaryByNumber, setSummaryByNumber] = useState({ total: 0, normal: 0, fraudTypes: [] });

  const { cdrRecords, loadData } = useTransactions(user.id);

  useEffect(() => { loadData(); }, [loadData]);

  useEffect(() => {
    if (searchText.trim() === "") {
      setFilteredRecords([]);
      setSummaryByNumber({ total: 0, normal: 0, fraudTypes: [] });
      setHasSearched(false);
    } else {
      setHasSearched(true);
      const filtered = cdrRecords.filter(
        (item) =>
          (item.callee_number && item.callee_number.includes(searchText)) ||
          (item.predicted_fraud_type &&
            item.predicted_fraud_type.toLowerCase().includes(searchText.toLowerCase()))
      );
      setFilteredRecords(filtered);

      const normalCount = filtered.filter((i) => i.predicted_fraud_type.toLowerCase() === "normal").length;
      const fraudTypes = [...new Set(
        filtered.filter((i) => i.predicted_fraud_type.toLowerCase() !== "normal")
        .map((i) => i.predicted_fraud_type)
      )];

      setSummaryByNumber({
        total: filtered.length,
        normal: normalCount,
        fraudTypes: fraudTypes,
      });
    }
  }, [searchText, cdrRecords]);

  const handleDone = () => { Keyboard.dismiss(); };

  const tabs = [
    { name: "home", label: "Home", icon: "home", color: "#007AFF", route: "/" },
    { name: "files", label: "Files", icon: "folder", color: "#007AFF", route: "/file" },
    { name: "learning", label: "Learning", icon: "book", color: "#007AFF", route: "/learning" },
    { name: "search", label: "Search", icon: "search", color: "#007AFF", route: "" },
  ];

  return (
    <View style={homeStyles.container}>
      
      {/* SOUS-TITRE AVANT LA BARRE DE RECHERCHE */}
      <View style={{ marginHorizontal: 10, marginBottom: 10 }}>
       
        <View style={enhancedStyles.searchContainer}>
          <Ionicons name="search" size={20} color="#100e0eff" style={{ marginRight: 10 }} />
          <TextInput
            placeholder="Enter callee number or fraud type..."
            style={enhancedStyles.searchInput}
            keyboardType="default"
            value={searchText}
            onChangeText={(text) => setSearchText(text)}
          />
          <TouchableOpacity style={{ marginLeft: 10 }} onPress={handleDone}>
            <Text style={{ color: "#007AFF", fontWeight: "600" }}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* CONTENU INITIAL */}
      {!hasSearched && (
        <View style={enhancedStyles.initialContainer}>
          <Text style={enhancedStyles.pageTitle}>🔎 Search Your Calls</Text>
          <Text style={enhancedStyles.initialSubtitle}>
            Enter a callee number or fraud type to view your call history.
          </Text>
          <Ionicons
            name="search-circle-outline"
            size={100}
            color="#ccc"
            style={{ marginTop: 10 }}
          />
        </View>
      )}

      {/* RÉSUMÉ ET LISTE FILTRÉE */}
      {hasSearched && filteredRecords.length > 0 && (
        <View style={enhancedStyles.summaryCard}>
          <Text style={enhancedStyles.summaryText}>Total Calls: {summaryByNumber.total}</Text>
          <Text style={[enhancedStyles.summaryText, { color: "#219953" }]}>
            Normal: {summaryByNumber.normal}
          </Text>
          {summaryByNumber.fraudTypes.length > 0 && (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 5 }}>
              {summaryByNumber.fraudTypes.map((type, index) => (
                <View key={index} style={enhancedStyles.fraudBadge}>
                  <Text style={enhancedStyles.fraudText}>{type}</Text>
                </View>
              ))}
            </ScrollView>
          )}
        </View>
      )}

      {hasSearched && (
        <FlatList
          data={filteredRecords}
          keyExtractor={(item, index) =>
            item.timestamp && item.callee_number ? item.timestamp + item.callee_number : index.toString()
          }
          renderItem={({ item }) => <CallItem item={item} />}
          ListEmptyComponent={
            <NoTransactionsFound message="No calls found matching your search." />
          }
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 10 }}
        />
      )}

      {/* BOTTOM NAVIGATION */}
      <View style={homeStyles.bottomNav}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.name}
            onPress={() => {
              setActiveTab(tab.name);
              router.push(tab.route);
            }}
            style={homeStyles.navItem}
          >
            <Ionicons
              name={tab.icon}
              size={24}
              color={activeTab === tab.name ? tab.color : "#626060ff"}
            />
            <Text
              style={[
                homeStyles.navText,
                { color: activeTab === tab.name ? tab.color : "#626060ff" },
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

const enhancedStyles = StyleSheet.create({
  pageTitle: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    color: "#090909",
  },
  searchSubtitle: {
    fontSize: 20,
    fontWeight: 600,
    color: "#0707a0ff",
    marginBottom: 25,
    marginRight:70,
    fontStyle: "italic",
  },
  searchContainer: {
    padding: 15,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
  },
  searchInput: {
    flex: 1,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  initialContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 100,
    paddingHorizontal: 20,
  },
  initialSubtitle: {
    fontSize: 16,
    color: "#626060",
    textAlign: "center",
    marginTop: 10,
  },
  summaryCard: {
    backgroundColor: "#fff",
    marginHorizontal: 10,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 5,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 5,
  },
  fraudBadge: {
    backgroundColor: "#f72e2e",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 8,
  },
  fraudText: {
    color: "#fff",
    fontWeight: "600",
  },
});
