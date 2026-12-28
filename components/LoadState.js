import { ActivityIndicator, Pressable, StyleSheet, Text, View } from "react-native";

export default function LoadState({ loading, error, onRetry }) {
  if (loading) {
    return <ActivityIndicator style={styles.box} size="large" color="#1B1B22" />;
  }
  if (!error) return null;

  return (
    <View style={styles.box}>
      <Text style={styles.text}>Could not load. Check your internet</Text>
      <Pressable style={styles.button} onPress={onRetry}>
        <Text style={styles.buttonText}>Retry</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", paddingVertical: 24 },
  text: { fontSize: 13, color: "#72787D", marginBottom: 12 },
  button: { backgroundColor: "#F4E79F", borderRadius: 20, paddingHorizontal: 22, paddingVertical: 10 },
  buttonText: { fontSize: 12, fontWeight: "bold", color: "#000000" },
});
