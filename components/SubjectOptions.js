
import { useState } from "react";
import { View, Text, Pressable, StyleSheet, Alert, Modal, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { MoreVertical } from "lucide-react-native";
import { useApp } from "../context/AppContext";

export default function SubjectOptions({ subjectId, subjectName }) {
  const [visible, setVisible] = useState(false);
  const router = useRouter();
  const { removeSubject, renameSubject, subjects } = useApp();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("");
  const isOwner = subjects.find((item) => item.id === subjectId)?.isOwner;
  const action = isOwner ? "Delete" : "Leave";

  function leaveSubject() {
    setVisible(false);

    Alert.alert(
      `${action} Subject`,
      isOwner
        ? `Delete ${subjectName} for everyone? Its notes, announcements and tasks will also be deleted.`
        : `Are you sure you want to leave ${subjectName}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: action,
          style: "destructive",
          onPress: async () => {
            try {
              await removeSubject(subjectId);
              router.replace("/(tabs)");
            } catch {
              Alert.alert("Could not complete", "Check your internet and try again.");
            }
          },
        },
      ]
    );
  }

  function openRename() {
    setVisible(false);
    setName(subjectName);
    setEditing(true);
  }

  async function saveName() {
    if (!name.trim()) return;
    try {
      await renameSubject(subjectId, name.trim());
      setEditing(false);
    } catch {
      Alert.alert("Could not rename", "Check your internet and try again.");
    }
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={() => setVisible(!visible)}>
        <MoreVertical size={21} color="#1B1B22" />
      </Pressable>

      {visible && (
        <View style={styles.menu}>
          {isOwner && (
            <Pressable style={styles.menuItem} onPress={openRename}>
              <Text style={styles.editText}>Edit Name</Text>
            </Pressable>
          )}
          <Pressable style={styles.menuItem} onPress={leaveSubject}>
            <Text style={styles.leaveText}>{action} Subject</Text>
          </Pressable>
        </View>
      )}

      <Modal visible={editing} transparent animationType="fade" onRequestClose={() => setEditing(false)}>
        <View style={styles.overlay}>
          <View style={styles.dialog}>
            <TextInput style={styles.input} value={name} onChangeText={setName} autoFocus />
            <Pressable style={styles.menuItem} onPress={saveName}>
              <Text style={styles.editText}>Save</Text>
            </Pressable>
            <Pressable style={styles.menuItem} onPress={() => setEditing(false)}>
              <Text style={styles.editText}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    zIndex: 10,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EDF3",
    alignItems: "center",
    justifyContent: "center",
  },
  menu: {
    position: "absolute",
    top: 48,
    right: 0,
    width: 155,
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#F0EDF3",
    elevation: 5,
    shadowColor: "#000000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  editText: {
    fontSize: 13,
    color: "#1B1B22",
    fontWeight: "500",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: 25,
  },
  dialog: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#EEEAF3",
    borderRadius: 15,
    padding: 14,
    color: "#1B1B22",
    marginBottom: 8,
  },
  leaveText: {
    fontSize: 13,
    color: "#D14343",
    fontWeight: "500",
  },
});
