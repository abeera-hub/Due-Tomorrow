
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { MoreVertical } from "lucide-react-native";

export default function SubjectOptions() {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable
        style={styles.button}
        onPress={() => setVisible(!visible)}
      >
        <MoreVertical size={21} color="#1B1B22" />
      </Pressable>

      {visible && (
        <View style={styles.menu}>
          <Pressable
            style={styles.menuItem}
            onPress={() => setVisible(false)}
          >
            <Text style={styles.menuText}>Edit Subject</Text>
          </Pressable>

          <View style={styles.divider} />

          <Pressable
            style={styles.menuItem}
            onPress={() => setVisible(false)}
          >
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
  menuText: {
    fontSize: 13,
    color: "#1B1B22",
    fontWeight: "500",
  },
  leaveText: {
    fontSize: 13,
    color: "#D14343",
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#F0EDF3",
  },
});
