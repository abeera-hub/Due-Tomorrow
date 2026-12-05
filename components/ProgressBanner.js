
import { View, Text, StyleSheet, Image } from "react-native";

export default function ProgressBanner({ completed, total }) {
  return (
    <View style={styles.card}>
      <Image
        source={require("../assets/images/mascot.png")}
        style={styles.mascot}
        resizeMode="contain"
      />

      <View style={styles.content}>
        <Text style={styles.title}>You're doing great!</Text>

        <Text style={styles.message}>
          You've completed {completed} out of {total} tasks. Keep going!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginTop: 26,
    marginBottom: 30,
    borderWidth: 1,
    borderColor: "#F0EDF3",
  },
  mascot: {
    width: 65,
    height: 65,
  },
  content: {
    flex: 1,
    gap: 7,
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
  },
  message: {
    fontSize: 12,
    color: "#72787D",
    lineHeight: 18,
  },
});
