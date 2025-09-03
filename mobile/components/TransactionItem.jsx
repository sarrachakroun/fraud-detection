import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { COLORS } from "../constants/colors";
import { formatDate } from "../lib/utils";

const CALL_TYPE_ICONS = {
  National: "call",
  Local: "call",
  International: "call-outline",
};

export const CallItem = ({ item }) => {
  const router = useRouter();

  const isNormal = item.predicted_fraud_type.toLowerCase() === "normal";
  const statusColor = isNormal ? COLORS.income : COLORS.expense;
  const iconName = CALL_TYPE_ICONS[item.call_type] || "call-outline";

  const handlePress = () => {
    router.push(`/callDetail?data=${encodeURIComponent(JSON.stringify(item))}`);
  };

  return (
    <TouchableOpacity onPress={handlePress}>
      <View style={{
        backgroundColor: "#fff",
        marginHorizontal: 0,
        marginVertical: 6,
        padding: 8,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      }}>
        <Ionicons
          name={iconName}
          size={28}
          color={statusColor}
          style={{ marginRight: 12 }}
        />

        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: "600", fontSize: 16, color: "#333" }}>
            {item.caller_number} → {item.callee_number}
          </Text>

          <Text style={{ fontSize: 13, color: "#555", marginTop: 2 }}>
            Type: {item.call_type} | Duration: {Math.floor(item.call_duration/60)}m {item.call_duration % 60}s
          </Text>

          <Text style={{ fontSize: 13, color: "#555" }}>
            {formatDate(item.call_timestamp)} 
          </Text>
        </View>

        {/* Badge normal/fraud */}
        <View style={{
          backgroundColor: isNormal ? "#2ECC71" : "#FF4D4D",
          paddingHorizontal: 8,
          paddingVertical: 4,
          borderRadius: 8,
          marginRight: 0,
        }}>
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 12 }}>
            {isNormal ? "Normal" : item.predicted_fraud_type}
          </Text>
        </View>

       
      </View>
    </TouchableOpacity>
  );
};
