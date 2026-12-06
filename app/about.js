
import { ScrollView, View, Text, StyleSheet, Pressable } from "react-native";
import { ArrowLeft, BookOpen } from "lucide-react-native";
import { useRouter } from "expo-router";
import profile from "../data/profile";

export default function AboutScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <ArrowLeft size={21} color="#000000" />
      </Pressable>

      <View style={styles.logo}>
        <BookOpen size={38} color="#6B58D6" />
      </View>

      <Text style={styles.title}>Due Tomorrow</Text>
      <Text style={styles.subtitle}>Stay organized. Stay on track.</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>About the App</Text>
        <Text style={styles.description}>{profile.description}</Text>
      </View>

      <Text style={styles.version}>Version {profile.version}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCF8FF",
  },
  content: {
    padding: 20,
    paddingTop: 60,
    flexGrow: 1,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 45,
  },
  logo: {
    width: 85,
    height: 85,
    borderRadius: 24,
    backgroundColor: "#E3CBFE",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 18,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    color: "#000000",
  },
  subtitle: {
    fontSize: 13,
    color: "#72787D",
    textAlign: "center",
    marginTop: 7,
    marginBottom: 35,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#F0EDF3",
    padding: 20,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    lineHeight: 23,
    color: "#72787D",
  },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: "#999999",
    marginTop: 30,
  },
});
