import { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function AnnouncementModal({ visible, onClose, onPost }) {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function close() {
    setTitle("");
    setMessage("");
    setError("");
    onClose();
  }

  async function post() {
    if (!title.trim() || !message.trim()) {
      setError("Enter a title and a message.");
      return;
    }
    setBusy(true);
    try {
      await onPost(title.trim(), message.trim());
      close();
    } catch {
      setError("Could not post. Check your internet and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={close}>
      <KeyboardAvoidingView style={styles.overlay} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <View style={styles.box}>
          <Text style={styles.heading}>New announcement</Text>
          <TextInput style={styles.input} placeholder="Title" placeholderTextColor="#92969A" value={title} onChangeText={setTitle} />
          <TextInput
            style={[styles.input, styles.message]}
            placeholder="Message"
            placeholderTextColor="#92969A"
            value={message}
            onChangeText={setMessage}
            multiline
            textAlignVertical="top"
          />
          {error ? <Text style={styles.error}>{error}</Text> : null}
          <Pressable style={styles.button} onPress={post} disabled={busy}>
            <Text style={styles.buttonText}>{busy ? "Posting..." : "Post"}</Text>
          </Pressable>
          <Pressable onPress={close}>
            <Text style={styles.cancel}>Cancel</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.45)", justifyContent: "center", paddingHorizontal: 25 },
  box: { backgroundColor: "#F2E59D", borderRadius: 22, padding: 22 },
  heading: { fontSize: 18, fontWeight: "bold", color: "#1B1B22", marginBottom: 16 },
  input: { backgroundColor: "#FFFFFF", borderRadius: 15, padding: 14, fontSize: 13, color: "#1B1B22", marginBottom: 12 },
  message: { height: 100 },
  error: { color: "#D93025", fontSize: 12, marginBottom: 10 },
  button: { backgroundColor: "#1B1B22", borderRadius: 25, paddingVertical: 15, alignItems: "center" },
  buttonText: { color: "#FFFFFF", fontSize: 13, fontWeight: "bold" },
  cancel: { textAlign: "center", color: "#1B1B22", marginTop: 14, fontSize: 13 },
});