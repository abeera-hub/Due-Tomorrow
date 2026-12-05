
import { View, Text, StyleSheet } from "react-native";

export default function DeadlineCard({ item }) {
  return (
    <View style={[styles.card, { backgroundColor: item.color }]}>
      <View style={styles.timeBadge}>
        <Text style={styles.time}>{item.time}</Text>
      </View>

      <View style={styles.details}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.subtitle}>{item.subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 256,
    height: 130,
    borderRadius: 24,
    padding: 18,
    marginRight: 14,
    justifyContent: "space-between",
  },
  timeBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.7)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  time: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#000000",
  },
  details: {
    gap: 6,
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#000000",
    fontFamily: "cursive",
  },
  subtitle: {
    fontSize: 10,
    color: "#46454D",
    fontFamily: "cursive",
  },
});
