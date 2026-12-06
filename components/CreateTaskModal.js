
import { useState } from "react";
import { Modal, View, Text, TextInput, Pressable, ScrollView, StyleSheet, Alert, KeyboardAvoidingView, Platform } from "react-native";
import { X, ChevronDown, CalendarDays } from "lucide-react-native";
import { subjects } from "../data/DummyData";

export default function CreateTaskModal({ visible, onClose, onCreate }) {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [description, setDescription] = useState("");
  const [showSubjects, setShowSubjects] = useState(false);

  function resetForm() {
    setTitle("");
    setSubject("");
    setDeadline("");
    setDescription("");
    setShowSubjects(false);
  }

  function closeModal() {
    resetForm();
    onClose();
  }

  function handleCreate() {
    if (!title.trim() || !subject || !deadline.trim()) {
      Alert.alert("Missing Information", "Please enter a title, select a subject and add a deadline.");
      return;
    }

    const dateParts = deadline.split("/");
    
    if (dateParts.length !== 3) {
      Alert.alert("Invalid Deadline", "Please use DD/MM/YYYY format.");
      return;
    }

    const [day, month, year] = dateParts.map(Number);
    const date = new Date(year, month - 1, day);

    if (
      dateParts.some((part) => part.trim() === "") ||
      date.getDate() !== day ||
      date.getMonth() !== month - 1 ||
      date.getFullYear() !== year ||
      year < 2020
    ) {
      Alert.alert("Invalid Deadline", "Please enter a valid date in DD/MM/YYYY format.");
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      subject,
      deadline: deadline.trim(),
      description: description.trim(),
      time: date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Pending",
      section: date.getTime() <= today.getTime() ? "Today" : "Upcoming",
    };

    onCreate(newTask);
    resetForm();
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      statusBarTranslucent
      onRequestClose={closeModal}
    >
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.heading}>Create New Task</Text>
              <Text style={styles.subtitle}>Add a task to stay on track.</Text>
            </View>

            <Pressable style={styles.closeButton} onPress={closeModal}>
              <X size={21} color="#24212B" />
            </Pressable>
          </View>

          <Text style={styles.label}>Task Title</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Complete MAD Assignment"
            placeholderTextColor="#92969A"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Subject</Text>
          <Pressable
            style={styles.selectButton}
            onPress={() => setShowSubjects(!showSubjects)}
          >
            <Text style={subject ? styles.selectedText : styles.placeholder}>
              {subject || "Select a subject"}
            </Text>
            <ChevronDown size={19} color="#72787D" />
          </Pressable>

          {showSubjects && (
            <View style={styles.subjectList}>
              {subjects.map((item) => (
                <Pressable
                  key={item.id}
                  style={styles.subjectOption}
                  onPress={() => {
                    setSubject(item.name);
                    setShowSubjects(false);
                  }}
                >
                  <Text style={styles.selectedText}>{item.name}</Text>
                </Pressable>
              ))}
            </View>
          )}

          <Text style={styles.label}>Deadline</Text>
          <View style={styles.deadlineInput}>
            <TextInput
              style={styles.dateTextInput}
              placeholder="DD/MM/YYYY"
              placeholderTextColor="#92969A"
              value={deadline}
              onChangeText={setDeadline}
              keyboardType="numbers-and-punctuation"
              maxLength={10}
            />
            <CalendarDays size={19} color="#72787D" />
          </View>

          <Text style={styles.label}>Description <Text style={styles.optional}>(Optional)</Text></Text>
          <TextInput
            style={[styles.input, styles.descriptionInput]}
            placeholder="Add task details..."
            placeholderTextColor="#92969A"
            value={description}
            onChangeText={setDescription}
            multiline
            textAlignVertical="top"
          />

          <Pressable style={styles.createButton} onPress={handleCreate}>
            <Text style={styles.createButtonText}>CREATE TASK</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCF8FF",
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 65,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#24212B",
  },
  subtitle: {
    fontSize: 13,
    color: "#72787D",
    marginTop: 6,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#24212B",
    marginBottom: 9,
    marginTop: 19,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEAF3",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 13,
    color: "#24212B",
  },
  selectButton: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEAF3",
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  placeholder: {
    fontSize: 13,
    color: "#92969A",
  },
  selectedText: {
    fontSize: 13,
    color: "#24212B",
  },
  subjectList: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEAF3",
    borderRadius: 15,
    marginTop: 6,
    overflow: "hidden",
  },
  subjectOption: {
    padding: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EDF3",
  },
  deadlineInput: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EEEAF3",
    borderRadius: 15,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  dateTextInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 13,
    color: "#24212B",
  },
  optional: {
    color: "#92969A",
    fontWeight: "normal",
  },
  descriptionInput: {
    height: 110,
  },
  createButton: {
    backgroundColor: "#8E7CF0",
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: "center",
    marginTop: 30,
  },
  createButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "bold",
  },
});
