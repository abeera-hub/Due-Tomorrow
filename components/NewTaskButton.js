import { Alert, Pressable, Text, StyleSheet } from "react-native";
import { Plus } from "lucide-react-native";

export default function NewTaskButton() {
  return (
    <Pressable
      style={styles.newTaskButton}
      onPress={() => Alert.alert("New Task", "Add Task screen will be added later.")}
    >
      <Plus size={20} color="#FFFFFF" />
      <Text style={styles.newTaskText}>New Task</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  newTaskButton: {
    position: "absolute",
    bottom: 100,
    right: 20,
    backgroundColor: "#24212B",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 30,
    elevation: 4,
  },
  newTaskText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
});