import { View, Text, StyleSheet, Pressable, Image } from "react-native";
import { CalendarDays } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useApp } from "../context/AppContext";

export default function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  const { user } = useApp();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.avatar}>
          {user.image ? (
            <Image
              source={{ uri: user.image }}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.avatarText}>{user.name.charAt(0).toUpperCase()}</Text>
          )}
        </View>

        <View>
          <Text style={styles.greeting}>Hello {user.name}</Text>
          <Text style={styles.date}>{today}</Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <Pressable style={styles.iconButton} onPress={() => router.push("/(tabs)/tasks")}>
          <CalendarDays size={22} color="#000000" strokeWidth={1.8} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 28,
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#B5DCF7",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
  },
  greeting: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000000",
  },
  date: {
    fontSize: 12,
    color: "#72787D",
    marginTop: 3,
  },
  rightSection: {
    flexDirection: "row",
    gap: 9,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#F0EDF3",
  },
});
