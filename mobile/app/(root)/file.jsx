// app/FilesPage.jsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { styles as homeStyles } from "../../assets/styles/home.styles";
import { PieChart, BarChart } from "react-native-chart-kit";

export default function FilesPage() {
  const [totalCalls, setTotalCalls] = useState(0);
  const [normalCalls, setNormalCalls] = useState(0);
  const [fraudCalls, setFraudCalls] = useState(0);
  const [fraudTypeCount, setFraudTypeCount] = useState({});
  const [activeTab, setActiveTab] = useState("files");
  const router = useRouter();

  useEffect(() => {
    const fetchCalls = async () => {
      try {
        const res = await fetch("https://fraud-calls-1.onrender.com/api/calls");
        const data = await res.json();

        const total = data.length;
        const normal = data.filter(c => c.predicted_fraud_type.toLowerCase() === "normal").length;
        const fraud = total - normal;

        const countFraudTypes = {};
        data.forEach(c => {
          if (c.predicted_fraud_type.toLowerCase() !== "normal") {
            const type = c.predicted_fraud_type;
            countFraudTypes[type] = (countFraudTypes[type] || 0) + 1;
          }
        });

        setTotalCalls(total);
        setNormalCalls(normal);
        setFraudCalls(fraud);
        setFraudTypeCount(countFraudTypes);
      } catch (err) {
        console.log("❌ Error fetching calls:", err);
      }
    };
    fetchCalls();
  }, []);

  const tabs = [
    { name: "home", label: "Home", icon: "home", color: "#007AFF", route: "/" },
    { name: "files", label: "Files", icon: "folder", color: "#007AFF", route: "/file" },
    { name: "learning", label: "Learning", icon: "book", color: "#007AFF", route: "/learning" },
    { name: "search", label: "Search", icon: "search", color: "#007AFF", route: "/search" },
  ];

  const pieData = [
    { 
      name: "Normal", 
      population: normalCalls, 
      color: "#2ecc71", 
      legendFontColor: "#2d3436", 
      legendFontSize: 14 
    },
    ...Object.keys(fraudTypeCount).map((type, i) => ({
      name: type,
      population: fraudTypeCount[type],
      color: ["#e74c3c", "#f1c40f", "#e67e22", "#9b59b6", "#8e44ad", "#3498db"][i % 6],
      legendFontColor: "#2d3436",
      legendFontSize: 14,
    })),
  ];

  const barData = {
    labels: ["Normal", ...Object.keys(fraudTypeCount)],
    datasets: [
      {
        data: [normalCalls, ...Object.values(fraudTypeCount)],
      },
    ],
  };

  return (
    <View style={homeStyles.container}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>📊 Call Summary</Text>

        {/* STATS CARD */}
        <View style={styles.card}>
          <View style={styles.statRow}>
            <Ionicons name="call" size={26} color="#0984e3" />
            <Text style={styles.statLabel}>Total Calls</Text>
            <Text style={styles.statValue}>{totalCalls}</Text>
          </View>
          <View style={styles.statRow}>
            <Ionicons name="checkmark-circle" size={26} color="#219953ff" />
            <Text style={[styles.statLabel, { color: "#219953ff" }]}>Normal Calls</Text>
            <Text style={[styles.statValue, { color: "#219953ff" }]}>{normalCalls}</Text>
          </View>
          <View style={styles.statRow}>
            <Ionicons name="alert-circle" size={26} color="#f72e2eff" />
            <Text style={[styles.statLabel, { color: "#f72e2eff" }]}>Fraudulent Calls</Text>
            <Text style={[styles.statValue, { color: "#f72e2eff" }]}>{fraudCalls}</Text>
          </View>
        </View>

        {/* PIE CHART */}
        {totalCalls > 0 && (
          <View style={[styles.card, { alignItems: "center" }]}>
            <Text style={styles.cardTitle}>📈 Call Distribution</Text>
            <PieChart
              data={pieData}
              width={Dimensions.get("window").width * 0.85}
              height={240}
              chartConfig={{
                backgroundGradientFrom: "#fff",
                backgroundGradientTo: "#fff",
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(0,0,0, ${opacity})`,
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
              absolute
            />
          </View>
        )}

        {/* BAR CHART - TRENDS */}
        {totalCalls > 0 && (
          <>
            <Text style={[styles.cardTitle, { marginBottom: 10, textAlign: "right" }]}>📊 Call Trends</Text>
            <View style={[styles.card, { alignItems: "center" }]}>
              <BarChart
                data={barData}
                width={Dimensions.get("window").width * 0.85}
                height={350}
                yAxisLabel=""
                chartConfig={{
                  backgroundColor: "#fff",
                  backgroundGradientFrom: "#fff",
                  backgroundGradientTo: "#fff",
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(46, 204, 113, ${opacity})`,
                  labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                  style: { borderRadius: 16, },
                  propsForLabels: { fontSize: 10, textAlign: "right" },
                  
                }}
                verticalLabelRotation={-90}
                
                fromZero={true}
                showValuesOnTopOfBars={true}
                style={{ marginVertical: 8, borderRadius: 16 }}
              />
            </View>
          </>
        )}

        {/* DETAILED LIST */}
        {totalCalls > 0 && (
          <>
            <Text style={[styles.cardTitle, { marginBottom: 10, textAlign: "right" }]}>📋 Details by Type</Text>
            <View style={styles.card}>
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Normal Calls:</Text>
                <Text style={[styles.detailValue, { color: "#219953ff" }]}>{normalCalls}</Text>
              </View>
              {Object.entries(fraudTypeCount).map(([type, count], index) => (
                <View key={type} style={styles.detailRow}>
                  <Text style={styles.detailLabel}>{type}:</Text>
                  <Text style={[styles.detailValue, { color: "#e74c3c" }]}>{count}</Text>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>

      {/* BOTTOM NAV */}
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

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    padding: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    color: "#090909ff",
    textAlign: "center",
  },
  card: {
    width: "95%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
    elevation: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
    color: "#050a0bff",
    textAlign: "center",
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    justifyContent: "space-between",
    width: "100%",
  },
  statLabel: {
    flex: 1,
    marginLeft: 10,
    fontSize: 18,
    fontWeight: "600",
    color: "#070707ff",
  },
  statValue: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0d0d0eff",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f2f6",
  },
  detailLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: "#2d3436",
  },
  detailValue: {
    fontSize: 16,
    fontWeight: "700",
  },
});
