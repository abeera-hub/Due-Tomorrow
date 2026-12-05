
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { NotebookPen } from "lucide-react-native";

export default function SubjectCard({ item }) {
  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: item.color }]}
    >
      <Text style={styles.name}>{item.name}</Text>

      <View style={styles.materialsRow}>
        <NotebookPen size={14} color="#46454D" strokeWidth={1.8} />
        <Text style={styles.materials}>
          {item.materials} Study Materials
        </Text>
      </View>

     
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    minHeight: 145,
    borderRadius: 22,
    padding: 15,
    marginBottom: 14,
    justifyContent: "space-between",
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#000000",
    lineHeight: 20,
  },
 materialsRow: {
  flexDirection: "row",
  alignItems: "center",
  alignSelf: "flex-start",
  gap: 6,
  marginTop: 15,
  backgroundColor: "rgba(255, 255, 255, 0.75)",
  paddingHorizontal: 10,
  paddingVertical: 7,
  borderRadius: 12,
},
  materials: {
    fontSize: 11,
    color: "#46454D",
  },
  
  
});
