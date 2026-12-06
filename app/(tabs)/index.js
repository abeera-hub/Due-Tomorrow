
import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, FlatList, Pressable } from "react-native";

import Header from "../../components/Header";
import DeadlineCard from "../../components/DeadlineCard";
import ProgressBanner from "../../components/ProgressBanner";
import SubjectCard from "../../components/SubjectCard";
import SubjectModal from "../../components/SubjectModal";

import { deadlines, subjects as initialSubjects, taskProgress } from "../../data/DummyData";

export default function HomeScreen() {
  const [subjects, setSubjects] = useState(initialSubjects);
  const [modalVisible, setModalVisible] = useState(false);

  function addSubject(name) {
    const colors = ["#B5DCF7", "#E3CBFE", "#F4E79F"];

    const newSubject = {
      id: Date.now().toString(),
      name: name,
      materials: 0,
      color: colors[subjects.length % colors.length],
    };

    setSubjects((previousSubjects) => [...previousSubjects, newSubject]);
    setModalVisible(false);
  }

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Header />

        {/* Deadlines */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Deadlines</Text>

          <View style={styles.pendingBadge}>
            <Text style={styles.pendingText}>3 Pending</Text>
          </View>
        </View>

        <FlatList
          data={deadlines}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <DeadlineCard item={item} />}
          contentContainerStyle={styles.deadlineList}
        />

        {/* Task Progress */}
        <ProgressBanner
          completed={taskProgress.completed}
          total={taskProgress.total}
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

        <View style={styles.subjectGrid}>
          {subjects.map((item) => (
            <SubjectCard key={item.id} item={item} />
          ))}
        </View>
      </ScrollView>

      {/* Add / Join Subject Popup */}
      <SubjectModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onCreate={addSubject}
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
  subjectGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
