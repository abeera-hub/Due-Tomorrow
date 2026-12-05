
import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Clock3, Check, Plus } from "lucide-react-native";
import { useTasks } from "../../hooks/useTasks";

const filters = ["All Tasks", "Pending", "Completed", "In Progress"];

export default function TasksScreen() {
  const { data: tasks, loading, error, setData } = useTasks();
  const [selectedFilter, setSelectedFilter] = useState("All Tasks");

  if (loading) return <View style={styles.container}><Text>Loading tasks...</Text></View>;
  if (error) return <View style={styles.container}><Text>{error}</Text></View>;

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
  if (selectedFilter === "All Tasks") {
    return true;
  }
  if (selectedFilter === "Completed") {
    return task.status === "Done";
  }
  if (selectedFilter === "Pending") {
    return task.status === "Pending";
  }
    return task.status === "In Progress";
});
  // Separate tasks
  const todayTasks = filteredTasks.filter((task) => task.section === "Today");
  const upcomingTasks = filteredTasks.filter((task) => task.section === "Upcoming");

  // Toggle task status
  function toggleTask(id) {
    setData((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Done" ? "Pending" : "Done" }
          : task
      )
    );
  }

  // Task card
  function renderTask(item) {
    const completed = item.status === "Done";

    return (
      <View key={item.id} style={styles.taskCard}>
        <Pressable
          style={[styles.checkbox, completed && styles.checkedBox]}
          onPress={() => toggleTask(item.id)}
        >
          {completed && <Check size={15} color="#FFFFFF" />}
        </Pressable>

        <View style={styles.taskDetails}>
          <Text style={[styles.taskTitle, completed && styles.completedTitle]}>
            {item.title}
          </Text>

          <Text style={styles.subject}>{item.subject}</Text>

          <View style={styles.taskFooter}>
            <View style={styles.timeRow}>
              <Clock3 size={13} color="#72787D" />
              <Text style={styles.time}>{item.time}</Text>
            </View>

            <View style={[
              styles.statusBadge,
              completed && styles.doneBadge,
              item.status === "In Progress" && styles.progressBadge,
            ]}>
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

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.heading}>My Tasks</Text>
          <Text style={styles.subtitle}>Keep track of what needs to be done</Text>
        </View>

        {/* Summary Cards */}
        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{tasks.length}</Text>
            <Text style={styles.summaryLabel}>All</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {tasks.filter((task) => task.status === "Pending").length}
            </Text>
            <Text style={styles.summaryLabel}>Pending</Text>
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>
              {tasks.filter((task) => task.status === "Done").length}
            </Text>
            <Text style={styles.summaryLabel}>Done</Text>
          </View>
        </View>

        {/* Filters */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterList}>
          {filters.map((filter) => (
            <Pressable
              key={filter}
              style={[styles.filterButton, selectedFilter === filter && styles.selectedFilter]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[styles.filterText, selectedFilter === filter && styles.selectedFilterText]}>
                {filter}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Today's Tasks */}
        {todayTasks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Today's Tasks</Text>
            {todayTasks.map(renderTask)}
          </View>
        )}

        {/* Upcoming Tasks */}
        {upcomingTasks.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Tasks</Text>
            {upcomingTasks.map(renderTask)}
          </View>
        )}

        {filteredTasks.length === 0 && (
          <Text style={styles.emptyText}>No tasks in this category.</Text>
        )}
      </ScrollView>

      {/* New Task Button */}
      <Pressable
        style={styles.newTaskButton}
        onPress={() => Alert.alert("New Task", "Add Task screen will be added later.")}
      >
        <Plus size={20} color="#FFFFFF" />
        <Text style={styles.newTaskText}>New Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCF8FF",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 24,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#000000",
  },
  subtitle: {
    fontSize: 13,
    color: "#72787D",
    marginTop: 6,
  },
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
  filterList: {
    gap: 9,
    marginBottom: 28,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EDF3",
  },
  selectedFilter: {
    backgroundColor: "#E3CBFE",
    borderColor: "#E3CBFE",
  },
  filterText: {
    fontSize: 12,
    color: "#555555",
    fontWeight: "500",
  },
  selectedFilterText: {
    color: "#000000",
    fontWeight: "bold",
  },
  section: {
    marginBottom: 26,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 14,
  },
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
  completedTitle: {
    color: "#888888",
    textDecorationLine: "line-through",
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
  emptyText: {
    textAlign: "center",
    color: "#72787D",
    marginTop: 30,
    fontSize: 13,
  },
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
