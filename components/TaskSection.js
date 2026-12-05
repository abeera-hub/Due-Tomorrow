
import { View, Text, StyleSheet } from "react-native";
import TaskCard from "./TaskCard";

export default function TaskSection({ title, tasks, onToggle }) {
  if (tasks.length === 0) return null;

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      {tasks.map((item) => (
        <TaskCard key={item.id} item={item} onToggle={onToggle} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 14,
  },
});
