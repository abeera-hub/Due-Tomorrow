import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Image, Linking, Modal, ScrollView, Share, View, Text, StyleSheet, Pressable } from "react-native";
import { useFocusEffect, useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Copy, Megaphone, Clock3, Plus, FileText, Trash2, Image as ImageIcon, Link2, Pencil, Info, X } from "lucide-react-native";
import * as Clipboard from "expo-clipboard";
import { useApp } from "../../context/AppContext";
import { supabase } from "../../lib/supabase";
import SubjectOptions from "../../components/SubjectOptions";
import AnnouncementModal from "../../components/AnnouncementModal";
import { fileUrl } from "../../lib/files";
import { openPdf } from "../../lib/openFile";
import LoadState from "../../components/LoadState";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
}

export default function SubjectSpace() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { subjects, tasks, user, reload } = useApp();

  const [members, setMembers] = useState([]);
  const [notes, setNotes] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [posting, setPosting] = useState(false);
  const [opening, setOpening] = useState(null); // id of the material being opened
  const [photo, setPhoto] = useState(null);

  const subject = subjects.find((item) => item.id === id);
  const subjectTasks = tasks.filter((task) => task.subjectId === id);

  const load = useCallback(async () => {
    const [m, n, a] = await Promise.all([
      supabase.from("subject_members").select("user_id, profiles(name)").eq("subject_id", id).order("joined_at"),
      supabase.from("notes").select("id, title, description, link, author_id, file_path, created_at, profiles(name)").eq("subject_id", id).order("created_at", { ascending: false }),
      supabase.from("announcements").select("id, title, message, created_at").eq("subject_id", id).order("created_at", { ascending: false }),
    ]);

    const error = m.error || n.error || a.error;
    setFailed(Boolean(error));
    if (!error) {
      setMembers(m.data);
      setNotes(n.data);
      setAnnouncements(a.data);
    }
    setLoading(false);
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      load();
      reload();
    }, [load, reload])
  );

  async function copyCode() {
    await Clipboard.setStringAsync(subject.code);
    setCopied(true);
  }

  function inviteFriend() {
    Share.share({
      message: `Join "${subject.name}" on Due Tomorrow with class code ${subject.code}`,
    });
  }

  async function postAnnouncement(title, message) {
    const { error } = await supabase.from("announcements").insert({ subject_id: id, title, message });
    if (error) throw error;
    await load();
  }

  function deleteAnnouncement(announcementId) {
    Alert.alert("Delete announcement", "Remove it for all members?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          const { error } = await supabase.from("announcements").delete().eq("id", announcementId);
          if (error) Alert.alert("Could not delete", "Check your internet and try again.");
          load();
        },
      },
    ]);
  }

  function showDetails(noteId) {
    router.push({ pathname: "/note", params: { subjectId: id, noteId } });
  }

  // tapping a material opens its file or link straight away
  async function openMaterial(item) {
    if (opening) return;
    setOpening(item.id);
    try {
      if (item.file_path?.endsWith(".pdf")) await openPdf(item.file_path);
      else if (item.file_path) setPhoto(await fileUrl(item.file_path));
      else if (item.link) await Linking.openURL(item.link);
      else showDetails(item.id);
    } catch (error) {
      Alert.alert("Could not open", error.message);
    } finally {
      setOpening(null);
    }
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <ArrowLeft size={20} color="#1B1B22" />
          </Pressable>
          <Text style={styles.heading} numberOfLines={2}>
            {subject?.name || "Subject"}
          </Text>
          {subject && <SubjectOptions subjectId={id} subjectName={subject.name} />}
        </View>

        <LoadState loading={loading} error={failed} onRetry={load} />

        {subject && (
          <View style={styles.codeCard}>
            <View style={styles.codeHeader}>
              <Text style={styles.codeText}>SUBJECT CODE</Text>
              <Pressable style={styles.copyButton} onPress={copyCode}>
                <Copy size={14} color="#1B1B22" />
                <Text style={styles.copyText}>{copied ? "Copied!" : "Copy Code"}</Text>
              </Pressable>
            </View>
            <Text style={styles.subjectCode}>{subject.code}</Text>
            <Pressable style={styles.inviteButton} onPress={inviteFriend}>
              <Text style={styles.inviteText}>Invite Friend</Text>
            </Pressable>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>MEMBERS ({members.length})</Text>
          </View>
          <View style={styles.memberRow}>
            {members.map((item) => (
              <Text key={item.user_id} style={styles.member}>
                {item.profiles?.name || "Student"}
                {item.user_id === user.id ? " (you)" : ""}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>ANNOUNCEMENTS</Text>
            {subject?.isOwner && (
              <Pressable style={styles.postButton} onPress={() => setPosting(true)}>
                <Megaphone size={14} color="#1B1B22" />
                <Text style={styles.postText}>+ Post</Text>
              </Pressable>
            )}
          </View>

          {announcements.map((item) => (
            <View key={item.id} style={styles.announcementCard}>
              <View style={styles.announcementHeader}>
                <Text style={styles.announcementTitle}>{item.title}</Text>
                {subject?.isOwner && (
                  <Pressable onPress={() => deleteAnnouncement(item.id)}>
                    <Trash2 size={17} color="#6F662B" />
                  </Pressable>
                )}
              </View>
              <Text style={styles.author}>{formatDate(item.created_at)}</Text>
              <Text style={styles.announcementMessage}>{item.message}</Text>
            </View>
          ))}
          {!loading && !failed && announcements.length === 0 && (
            <Text style={styles.emptyText}>No announcements for this subject yet.</Text>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>TASKS & DEADLINES</Text>
            <Pressable
              style={styles.addNoteButton}
              onPress={() => router.push({ pathname: "/(tabs)/tasks", params: { subjectId: id } })}
            >
              <Text style={styles.addNoteText}>Manage</Text>
            </Pressable>
          </View>

          {subjectTasks.map((task) => (
            <View key={task.id} style={styles.taskCard}>
              <View style={styles.taskIcon}>
                <Clock3 size={20} color="#1B1B22" />
              </View>
              <View style={styles.taskDetails}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskSubtitle}>
                  {task.time} - {task.status}
                </Text>
              </View>
            </View>
          ))}
          {subjectTasks.length === 0 && (
            <Text style={styles.emptyText}>No tasks for this subject yet.</Text>
          )}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>STUDY MATERIALS</Text>
            <Pressable
              style={styles.addNoteButton}
              onPress={() => router.push({ pathname: "/note", params: { subjectId: id } })}
            >
              <Plus size={14} color="#1B1B22" />
              <Text style={styles.addNoteText}>Add Material</Text>
            </Pressable>
          </View>

          {notes.map((item) => (
            <Pressable
              key={item.id}
              style={styles.materialCard}
              onPress={() => openMaterial(item)}
            >
              <View style={[styles.materialIcon, { backgroundColor: "#C8E8FF" }]}>
                {opening === item.id ? (
                  <ActivityIndicator size="small" color="#1B1B22" />
                ) : item.file_path?.endsWith(".pdf") ? (
                  <FileText size={17} color="#1B1B22" />
                ) : item.file_path ? (
                  <ImageIcon size={17} color="#1B1B22" />
                ) : item.link ? (
                  <Link2 size={17} color="#1B1B22" />
                ) : (
                  <FileText size={17} color="#1B1B22" />
                )}
              </View>
              <View style={styles.materialDetails}>
                <Text style={styles.materialTitle}>{item.title}</Text>
                {item.description ? (
                  <Text style={styles.author} numberOfLines={2}>{item.description}</Text>
                ) : null}
                <Text style={styles.author}>
                  By {item.profiles?.name || "former member"} - {formatDate(item.created_at)}
                </Text>
              </View>
              <Pressable style={styles.detailsButton} onPress={() => showDetails(item.id)} hitSlop={8}>
                {item.author_id === user.id || subject?.isOwner ? (
                  <Pencil size={16} color="#72787D" />
                ) : (
                  <Info size={16} color="#72787D" />
                )}
              </Pressable>
            </Pressable>
          ))}
          {!loading && !failed && notes.length === 0 && (
            <Text style={styles.emptyText}>No study materials for this subject yet.</Text>
          )}
        </View>
      </ScrollView>

      <Modal visible={Boolean(photo)} transparent onRequestClose={() => setPhoto(null)}>
        <View style={styles.viewer}>
          <Pressable style={styles.viewerClose} onPress={() => setPhoto(null)}>
            <X size={22} color="#1B1B22" />
          </Pressable>
          {photo && <Image source={{ uri: photo }} style={styles.viewerImage} resizeMode="contain" />}
        </View>
      </Modal>

      <AnnouncementModal visible={posting} onClose={() => setPosting(false)} onPost={postAnnouncement} />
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
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  inviteButton: {
    backgroundColor: "#1B1B22",
    borderRadius: 20,
    paddingVertical: 11,
    alignItems: "center",
    marginTop: 14,
  },
  inviteText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  memberRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  member: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12,
    color: "#1B1B22",
  },
  detailsButton: { padding: 8 },
  viewer: { flex: 1, backgroundColor: "#000000", justifyContent: "center" },
  viewerImage: { width: "100%", height: "85%" },
  viewerClose: {
    position: "absolute",
    top: 45,
    right: 20,
    zIndex: 1,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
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