import { useState } from "react";
import { Modal, View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { X, Plus, LogIn } from "lucide-react-native";

export default function SubjectModal({ visible, onClose, onCreate, onJoin }) {
  const [mode, setMode] = useState("create");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const joining = mode === "join";

  function changeMode(next) {
    setMode(next);
    setValue("");
    setError("");
  }

  function closeModal() {
    changeMode("create");
    onClose();
  }

  async function handleSubmit() {
    if (!value.trim()) {
      setError(joining ? "Please enter the class code." : "Please enter a subject name.");
      return;
    }

    setBusy(true);
    setError("");
    try {
      if (joining) await onJoin(value.trim().toUpperCase());
      else await onCreate(value.trim());
      closeModal();
    } catch (e) {
      setError(
        e.message === "No subject found with that code"
          ? e.message
          : "Something went wrong. Check your internet and try again."
      );
    } finally {
      setBusy(false);
    }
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
              <Text style={styles.title}>ADD A SUBJECT</Text>

              <Pressable style={styles.closeButton} onPress={closeModal}>
                <X size={20} color="#1B1B22" />
              </Pressable>
            </View>

            <View style={styles.tabs}>
              <Pressable style={[styles.tab, !joining && styles.activeTab]} onPress={() => changeMode("create")}>
                <Text style={styles.tabText}>Create new</Text>
              </Pressable>
              <Pressable style={[styles.tab, joining && styles.activeTab]} onPress={() => changeMode("join")}>
                <Text style={styles.tabText}>Join with code</Text>
              </Pressable>
            </View>

            <Text style={styles.inputLabel}>{joining ? "Class Code" : "Subject Name"}</Text>

            <TextInput
              style={styles.input}
              placeholder={joining ? "e.g. DT-7KM2QX" : "e.g. Mobile Application Development"}
              placeholderTextColor="#92969A"
              value={value}
              onChangeText={setValue}
              autoCapitalize={joining ? "characters" : "words"}
              autoCorrect={false}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable style={styles.createButton} onPress={handleSubmit} disabled={busy}>
              {joining ? <LogIn size={18} color="#FFFFFF" /> : <Plus size={18} color="#FFFFFF" />}
              <Text style={styles.createButtonText}>
                {busy ? "PLEASE WAIT..." : joining ? "JOIN CLASS" : "CREATE SUBJECT"}
              </Text>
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
  tabs: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    padding: 4,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 22,
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: "#F4E79F",
  },
  tabText: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#1B1B22",
  },
  error: {
    color: "#B3261E",
    fontSize: 12,
    marginTop: -10,
    marginBottom: 14,
    marginLeft: 5,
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