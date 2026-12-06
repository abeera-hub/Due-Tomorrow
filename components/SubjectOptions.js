
import { useState } from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { MoreVertical } from "lucide-react-native";
import { useApp } from "../context/AppContext";

export default function SubjectOptions({ subjectId, subjectName }) {
  const [visible, setVisible] = useState(false);
  const router = useRouter();
  const { removeSubject } = useApp();

  function leaveSubject() {
    setVisible(false);

    Alert.alert(
      "Leave Subject",
      `Are you sure you want to leave ${subjectName}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Leave",
          style: "destructive",
          onPress: () => {
            removeSubject(subjectId);
            router.replace("/(tabs)");
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={() => setVisible(!visible)}>
        <MoreVertical size={21} color="#1B1B22" />
      </Pressable>

      {visible && (
        <View style={styles.menu}>
          <Pressable style={styles.menuItem} onPress={leaveSubject}>
            <Text style={styles.leaveText}>Leave Subject</Text>
          </Pressable>
        </View>
      )}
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
  leaveText: {
    fontSize: 13,
    color: "#D14343",
    fontWeight: "500",
  },
});
