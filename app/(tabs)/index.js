import { useCallback, useState } from "react";
import { View, Text, StyleSheet, ScrollView, FlatList, Pressable } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { useApp } from "../../context/AppContext";

import Header from "../../components/Header";
import DeadlineCard from "../../components/DeadlineCard";
import ProgressBanner from "../../components/ProgressBanner";
import SubjectCard from "../../components/SubjectCard";
import SubjectModal from "../../components/SubjectModal";

import LoadState from "../../components/LoadState";

export default function HomeScreen() {
  const { subjects, tasks, addSubject, joinSubject, loading, error, reload } = useApp();
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);

  const completedTasks = tasks.filter(
    (task) => task.status === "Done"
  ).length;

  // the next few unfinished tasks, soonest first
  const pending = tasks.filter((task) => task.status === "Pending" && task.section !== "Past");
  const colors = ["#B5DCF7", "#E3CBFE", "#F4E79F"];
  const deadlines = pending.slice(0, 5).map((task, index) => ({
    id: task.id,
    title: task.title,
    subtitle: task.subject,
    time: task.remaining,
    color: colors[index % colors.length],
  }));

  // refresh every time the screen is opened
  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  function openSubject(id) {
    router.push({ pathname: "/subject/[id]", params: { id } });
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        <LoadState loading={loading} error={error} onRetry={reload} />

        {/* Deadlines */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Deadlines</Text>

          <View style={styles.pendingBadge}>
            <Text style={styles.pendingText}>{pending.length} Pending</Text>
          </View>
        </View>

        <FlatList
          data={deadlines}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <DeadlineCard item={item} />}
          contentContainerStyle={styles.deadlineList}
          ListEmptyComponent={<Text style={styles.empty}>No upcoming deadlines.</Text>}
        />

        {/* Task Progress */}
        <ProgressBanner
          completed={completedTasks}
          total={tasks.length}
        />

        {/* My Subjects */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Subjects</Text>

          <Pressable
            style={styles.addButton}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.addText}>+</Text>
          </Pressable>
        </View>
        {!loading && !error && subjects.length === 0 && (
          <Text style={styles.empty}>No subjects yet. Tap + to add one.</Text>
        )}

        <View style={styles.subjectGrid}>
          {subjects.map((item) => (
            <SubjectCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>

      <SubjectModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={addSubject}
        onJoin={async (code) => openSubject(await joinSubject(code))}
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
    paddingTop: 55,
    paddingBottom: 30,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
  },
  pendingBadge: {
    backgroundColor: "#E3CBFE",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  pendingText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#000000",
  },
  deadlineList: {
    paddingBottom: 2,
  },
  addButton: {
    width: 40,
    height: 40,
    borderRadius: 50,
    backgroundColor: "#B5DCF7",
    alignItems: "center",
    justifyContent: "center",
  },
  addText: {
    fontSize: 20,
    color: "#303030",
    lineHeight: 29,
  },
  empty: {
    fontSize: 13,
    color: "#72787D",
    marginBottom: 14,
  },
  subjectGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});