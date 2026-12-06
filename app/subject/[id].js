
import { useState } from "react";
import { ScrollView, View, Text, StyleSheet, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Copy, Megaphone, Pin, Clock3, Plus, Download } from "lucide-react-native";
import * as Clipboard from "expo-clipboard";
import { useApp } from "../../context/AppContext";
import { announcements, materials } from "../../data/DummyData";
import SubjectOptions from "../../components/SubjectOptions";

export default function SubjectSpace() {
  const { id, name } = useLocalSearchParams();
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const { subjects, tasks } = useApp();

  const subjectId = Array.isArray(id) ? id[0] : id;
  const subject = subjects.find((item) => item.id === subjectId);
  const subjectName = subject?.name || name || "Subject";

  const subjectAnnouncements = announcements[subjectId] || [];
  const subjectMaterials = materials[subjectId] || [];
  const subjectTasks = tasks.filter((task) => task.subjectId === subjectId);

  const subjectCode = subject?.code || "No code available";

  async function copyCode() {
    await Clipboard.setStringAsync(subjectCode);
    setCopied(true);
  }

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.heading} numberOfLines={2}>
            {subjectName}
          </Text>

          <SubjectOptions subjectId={subjectId} subjectName={subjectName} />
        </View>

        {/* Subject Code */}
        <View style={styles.codeCard}>
          <View style={styles.codeHeader}>
            <Text style={styles.codeText}>SUBJECT CODE</Text>

            <Pressable style={styles.copyButton} onPress={copyCode}>
              <Copy size={14} color="#1B1B22" />
              <Text style={styles.copyText}>
                {copied ? "Copied!" : "Copy Code"}
              </Text>
            </Pressable>
          </View>

          <Text style={styles.subjectCode}>{subjectCode}</Text>

          <Text style={styles.codeDescription}>
            Share this code with your classmates to study together.
          </Text>
        </View>

        {/* Announcements */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>ANNOUNCEMENTS</Text>

            <Pressable style={styles.postButton}>
              <Megaphone size={14} color="#1B1B22" />
              <Text style={styles.postText}>+ Post</Text>
            </Pressable>
          </View>

          {subjectAnnouncements.length > 0 ? (
            subjectAnnouncements.map((item) => (
              <View key={item.id} style={styles.announcementCard}>
                <View style={styles.announcementHeader}>
                  <Text style={styles.announcementTitle}>{item.title}</Text>
                  <Pin size={17} color="#6F662B" />
                </View>

                <Text style={styles.author}>
                  {item.author || item.date}
                </Text>

                <Text style={styles.announcementMessage}>
                  {item.message}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>
              No announcements for this subject yet.
            </Text>
          )}
        </View>

        {/* Subject Tasks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>TASKS & DEADLINES</Text>
          </View>

          {subjectTasks.length > 0 ? (
            subjectTasks.map((task) => (
              <Pressable
                key={task.id}
                style={styles.taskCard}
                onPress={() => router.push("/(tabs)/tasks")}
              >
                <View style={styles.taskIcon}>
                  <Clock3 size={20} color="#1B1B22" />
                </View>

                <View style={styles.taskDetails}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={styles.taskSubtitle}>
                    {task.time} • {task.status}
                  </Text>
                </View>
              </Pressable>
            ))
          ) : (
            <Text style={styles.emptyText}>
              No tasks for this subject yet.
            </Text>
          )}
        </View>

        {/* Study Materials */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>STUDY MATERIALS</Text>

            <Pressable style={styles.addNoteButton}>
              <Plus size={14} color="#1B1B22" />
              <Text style={styles.addNoteText}>Add Note</Text>
            </Pressable>
          </View>

          {subjectMaterials.length > 0 ? (
            subjectMaterials.map((item) => {
              const MaterialIcon = item.icon;

              return (
                <View key={item.id} style={styles.materialCard}>
                  <View
                    style={[
                      styles.materialIcon,
                      { backgroundColor: item.color },
                    ]}
                  >
                    <MaterialIcon size={17} color="#1B1B22" />
                  </View>

                  <View style={styles.materialDetails}>
                    <Text
                      style={[
                        styles.category,
                        { backgroundColor: item.color },
                      ]}
                    >
                      {item.category}
                    </Text>

                    <Text style={styles.materialTitle}>{item.title}</Text>
                    <Text style={styles.author}>{item.author}</Text>
                  </View>

                  <Pressable style={styles.downloadButton}>
                    <Download size={18} color="#72787D" />
                  </Pressable>
                </View>
              );
            })
          ) : (
            <Text style={styles.emptyText}>
              No study materials for this subject yet.
            </Text>
          )}
        </View>
      </ScrollView>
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
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  heading: {
    flex: 1,
    fontSize: 22,
    fontWeight: "bold",
    color: "#1B1B22",
    textTransform: "uppercase",
  },
  codeCard: {
    backgroundColor: "#E3CBFE",
    borderRadius: 24,
    padding: 17,
    marginBottom: 16,
  },
  codeHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  codeText: {
    flex: 1,
    fontSize: 13,
    fontWeight: "bold",
    color: "#513E68",
  },
  subjectCode: {
    fontSize: 22,
    fontWeight: "bold",
    letterSpacing: 2,
    color: "#513E68",
    marginTop: 14,
  },
  copyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },
  copyText: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#1B1B22",
  },
  codeDescription: {
    fontSize: 12,
    color: "#66537E",
    marginTop: 10,
  },
  section: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1B1B22",
  },
  postButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#F0ECF6",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  postText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#1B1B22",
  },
  announcementCard: {
    backgroundColor: "#F2E59D",
    borderRadius: 24,
    padding: 17,
    marginBottom: 10,
  },
  announcementHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 8,
  },
  announcementTitle: {
    flex: 1,
    fontSize: 15,
    fontWeight: "bold",
    color: "#4F470F",
  },
  author: {
    fontSize: 10,
    color: "#72787D",
    marginTop: 6,
  },
  announcementMessage: {
    fontSize: 13,
    lineHeight: 20,
    color: "#4F470F",
    marginTop: 12,
  },
  taskCard: {
    backgroundColor: "#C8E8FF",
    borderRadius: 24,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  taskIcon: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  taskDetails: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#234B61",
  },
  taskSubtitle: {
    fontSize: 10,
    color: "#436981",
    marginTop: 5,
  },
  emptyText: {
    fontSize: 12,
    color: "#72787D",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 15,
  },
  addNoteButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "#F0EDF3",
  },
  addNoteText: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#1B1B22",
  },
  materialCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "#F0EDF3",
    padding: 13,
    marginBottom: 10,
  },
  materialIcon: {
    width: 34,
    height: 34,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  materialDetails: {
    flex: 1,
  },
  category: {
    alignSelf: "flex-start",
    overflow: "hidden",
    fontSize: 9,
    fontWeight: "bold",
    color: "#1B1B22",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 5,
  },
  materialTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1B1B22",
    lineHeight: 19,
  },
  downloadButton: {
    padding: 6,
    marginLeft: 5,
  },
});
