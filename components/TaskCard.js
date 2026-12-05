
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Clock3, Check } from "lucide-react-native";

export default function TaskCard({ item, onToggle }) {
  const completed = item.status === "Done";

  return (
    <View style={styles.taskCard}>
      <Pressable
        style={[styles.checkbox, completed && styles.checkedBox]}
        onPress={() => onToggle(item.id)}
      >
        {completed && <Check size={15} color="#FFFFFF" />}
      </Pressable>

      <View style={styles.taskDetails}>
        <Text style={styles.taskTitle}>{item.title}</Text>

        <Text style={styles.subject}>{item.subject}</Text>

        <View style={styles.taskFooter}>
          <View style={styles.timeRow}>
            <Clock3 size={13} color="#72787D" />
            <Text style={styles.time}>{item.time}</Text>
          </View>

          <View
            style={[
              styles.statusBadge,
              completed && styles.doneBadge,
              item.status === "In Progress" && styles.progressBadge,
            ]}
          >
            <Text style={styles.statusText}>{item.status}</Text>
          </View>
        </View>

        {item.remaining && (
          <Text style={styles.remaining}>{item.remaining}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  taskCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EDF3",
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },
  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "#A7A7A7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    marginTop: 2,
  },
  checkedBox: {
    backgroundColor: "#8E7CF0",
    borderColor: "#8E7CF0",
  },
  taskDetails: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#000000",
    lineHeight: 20,
  },
  subject: {
    fontSize: 11,
    color: "#72787D",
    marginTop: 5,
  },
  taskFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  time: {
    fontSize: 11,
    color: "#72787D",
  },
  statusBadge: {
    backgroundColor: "#F2F0F5",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 12,
  },
  doneBadge: {
    backgroundColor: "#E8F3EA",
  },
  progressBadge: {
    backgroundColor: "#F3EFFB",
  },
  statusText: {
    fontSize: 10,
    color: "#555555",
    fontWeight: "500",
  },
  remaining: {
    fontSize: 11,
    color: "#8E7CF0",
    marginTop: 9,
    fontWeight: "600",
  },
});
