
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useTasks } from "../../hooks/useTasks";

import TaskSummary from "../../components/TaskSummary";
import TaskFilters from "../../components/TaskFilters";
import TaskSection from "../../components/TaskSection";
import NewTaskButton from "../../components/NewTaskButton";
import CreateTaskModal from "../../components/CreateTaskModal";

export default function TasksScreen() {
  const { data: tasks, loading, error, setData } = useTasks();
  const [selectedFilter, setSelectedFilter] = useState("All Tasks");
  const [modalVisible, setModalVisible] = useState(false);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Loading tasks...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text>{error}</Text>
      </View>
    );
  }

  const filteredTasks = tasks.filter((task) => {
    if (selectedFilter === "All Tasks") return true;

    const status = selectedFilter === "Completed" ? "Done" : selectedFilter;
    return task.status === status;
  });

  const todayTasks = filteredTasks.filter((task) => task.section === "Today");
  const upcomingTasks = filteredTasks.filter((task) => task.section === "Upcoming");

  function toggleTask(id) {
    setData((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, status: task.status === "Done" ? "Pending" : "Done" }
          : task
      )
    );
  }

  function addTask(newTask) {
    setData((previousTasks) => [newTask, ...previousTasks]);
    setModalVisible(false);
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

        <TaskSummary tasks={tasks} />

        <TaskFilters
          selectedFilter={selectedFilter}
          setSelectedFilter={setSelectedFilter}
        />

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

        {filteredTasks.length === 0 && (
          <Text style={styles.emptyText}>
            No tasks in this category.
          </Text>
        )}
      </ScrollView>

      <NewTaskButton onPress={() => setModalVisible(true)} />

      <CreateTaskModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={addTask}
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
  emptyText: {
    textAlign: "center",
    color: "#72787D",
    marginTop: 30,
    fontSize: 13,
  },
});
