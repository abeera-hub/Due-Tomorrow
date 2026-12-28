import { useCallback, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { useApp } from "../../context/AppContext";

import TaskSummary from "../../components/TaskSummary";
import TaskFilters from "../../components/TaskFilters";
import TaskSection from "../../components/TaskSection";
import NewTaskButton from "../../components/NewTaskButton";
import CreateTaskModal from "../../components/CreateTaskModal";
import LoadState from "../../components/LoadState";

export default function TasksScreen() {
  const { tasks, subjects, addTask, toggleTask, loading, error, reload } = useApp();
  const router = useRouter();
  const { subjectId } = useLocalSearchParams();
  const subject = subjects.find((item) => item.id === subjectId);

  const [selectedFilter, setSelectedFilter] = useState("All Tasks");
  const [modalVisible, setModalVisible] = useState(false);

  // only one subject's tasks when opened from a subject
  const visibleTasks = subject ? tasks.filter((task) => task.subjectId === subject.id) : tasks;

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const filteredTasks = visibleTasks.filter((task) => {
    if (selectedFilter === "All Tasks") return true;

    const status = selectedFilter === "Completed" ? "Done" : selectedFilter;
    return task.status === status;
  });

  const todayTasks = filteredTasks.filter(
    (task) => task.section === "Today"
  );

  const upcomingTasks = filteredTasks.filter(
    (task) => task.section === "Upcoming"
  );

  const pastTasks = filteredTasks.filter((task) => task.section === "Past");

  async function handleAddTask(newTask) {
    setModalVisible(false);
    try {
      await addTask(newTask);
    } catch {
      Alert.alert("Could not save", "Check your internet and add the task again.");
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <Text style={styles.heading}>My Tasks</Text>
          <Text style={styles.subtitle}>
            Keep track of what needs to be done
          </Text>
        </View>

        {subject && (
          <Pressable style={styles.subjectChip} onPress={() => router.setParams({ subjectId: "" })}>
            <Text style={styles.chipText}>{subject.name} (tap to show all)</Text>
          </Pressable>
        )}

        <LoadState loading={loading} error={error} onRetry={reload} />

        <TaskSummary tasks={visibleTasks} />

        <TaskFilters
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />

        <TaskSection title="Past Tasks" tasks={pastTasks} onToggle={toggleTask} />

        <TaskSection
          title="Today's Tasks"
          tasks={todayTasks}
          onToggle={toggleTask}
        />

        <TaskSection
          title="Upcoming Tasks"
          tasks={upcomingTasks}
          onToggle={toggleTask}
        />

        {!loading && !error && filteredTasks.length === 0 && (
          <Text style={styles.emptyText}>
            No tasks in this category.
          </Text>
        )}
      </ScrollView>

      <NewTaskButton onPress={() => setModalVisible(true)} />

      <CreateTaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={handleAddTask}
      />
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
  subjectChip: {
    alignSelf: "flex-start",
    backgroundColor: "#E3CBFE",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 16,
  },
  chipText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#000000",
  },
  emptyText: {
    textAlign: "center",
    color: "#72787D",
    marginTop: 30,
    fontSize: 13,
  },
});