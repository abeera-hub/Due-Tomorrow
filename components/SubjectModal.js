
import { useState } from "react";
import { Modal, View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { X, Plus } from "lucide-react-native";

export default function SubjectModal({ visible, onClose, onCreate }) {
  const [subjectName, setSubjectName] = useState("");

  function handleCreate() {
    if (!subjectName.trim()) {
      Alert.alert("Subject Name Required", "Please enter a subject name.");
      return;
    }

    onCreate(subjectName.trim());
    setSubjectName("");
  }

  function closeModal() {
    setSubjectName("");
    onClose();
  }

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={closeModal}
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.keyboardView}
        >
          <View style={styles.modalContainer}>
            <View style={styles.header}>
              <Text style={styles.title}>CREATE A NEW SUBJECT</Text>

              <Pressable style={styles.closeButton} onPress={closeModal}>
                <X size={20} color="#1B1B22" />
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>Subject Name</Text>

            <TextInput
              style={styles.input}
              placeholder="e.g. Mobile Application Development"
              placeholderTextColor="#92969A"
              value={subjectName}
              onChangeText={setSubjectName}
              autoCapitalize="words"
            />

            <Pressable style={styles.createButton} onPress={handleCreate}>
              <Plus size={18} color="#FFFFFF" />
              <Text style={styles.createButtonText}>CREATE SUBJECT</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.45)",
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  keyboardView: {
    width: "100%",
  },
  modalContainer: {
    backgroundColor: "#C8E8FF",
    borderRadius: 22,
    padding: 22,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  title: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#1B1B22",
    flex: 1,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 20,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1B1B22",
    marginBottom: 8,
    marginLeft: 5,
  },
  input: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingHorizontal: 16,
    fontSize: 13,
    color: "#1B1B22",
    borderWidth: 1,
    borderColor: "rgba(27, 27, 34, 0.1)",
    marginBottom: 20,
  },
  createButton: {
    height: 48,
    borderRadius: 25,
    backgroundColor: "#1B1B22",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "bold",
  },
});
