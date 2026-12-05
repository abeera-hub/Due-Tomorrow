
import { View, Text, StyleSheet } from "react-native";

export default function TaskSummary({ tasks =[] }) {
  const pending = tasks.filter((task) => task.status === "Pending").length;
  const completed = tasks.filter((task) => task.status === "Done").length;

  return (
    <View style={styles.summaryRow}>
      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>{tasks.length}</Text>
        <Text style={styles.summaryLabel}>All</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>{pending}</Text>
        <Text style={styles.summaryLabel}>Pending</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>{completed}</Text>
        <Text style={styles.summaryLabel}>Done</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 24,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EDF3",
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: "center",
  },
  summaryNumber: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#000000",
  },
  summaryLabel: {
    fontSize: 12,
    color: "#72787D",
    marginTop: 4,
  },
});
