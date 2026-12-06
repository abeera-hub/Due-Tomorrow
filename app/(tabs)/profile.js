
import { useState } from "react";
import { ScrollView, View, Text, StyleSheet, Pressable, Image, Switch } from "react-native";
import { Bell, Info, ChevronRight, Pencil, UserRound } from "lucide-react-native";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import profile from "../../data/profile";

export default function ProfileScreen() {
  const router = useRouter();
  const [image, setImage] = useState(null);
  const [notifications, setNotifications] = useState(true);

  async function changeProfilePicture() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Gallery permission is required to select a picture.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>My Profile</Text>
      <Text style={styles.subtitle}>Manage your profile and preferences</Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          {image ? (
            <Image source={{ uri: image }} style={styles.profileImage} />
          ) : (
            <UserRound size={36} color="#6B58D6" />
          )}
        </View>

        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.email}>{profile.email}</Text>

        <Pressable style={styles.editButton} onPress={changeProfilePicture}>
          <Pencil size={15} color="#000000" />
          <Text style={styles.editText}>Edit Profile</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Preferences</Text>

      <View style={styles.menuCard}>
        <View style={styles.menuItem}>
          <View style={styles.iconBox}>
            <Bell size={20} color="#6B58D6" />
          </View>

          <View style={styles.menuDetails}>
            <Text style={styles.menuTitle}>Notifications</Text>
            <Text style={styles.menuSubtitle}>Receive deadline reminders</Text>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: "#D5D5D5", true: "#A99CF5" }}
            thumbColor="#FFFFFF"
          />
        </View>

        <Pressable
          style={styles.menuItem}
          onPress={() => router.push("/about")}
        >
          <View style={styles.iconBox}>
            <Info size={20} color="#6B58D6" />
          </View>

          <View style={styles.menuDetails}>
            <Text style={styles.menuTitle}>About Due Tomorrow</Text>
            <Text style={styles.menuSubtitle}>Learn more about the app</Text>
          </View>

          <ChevronRight size={19} color="#999999" />
        </Pressable>
      </View>

      <Text style={styles.version}>Due Tomorrow • Version {profile.version}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FCF8FF",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#000000",
  },
  subtitle: {
    fontSize: 13,
    color: "#72787D",
    marginTop: 6,
    marginBottom: 25,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F0EDF3",
    padding: 22,
    alignItems: "center",
    marginBottom: 30,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: "#E3CBFE",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 13,
    overflow: "hidden",
  },
  profileImage: {
    width: "100%",
    height: "100%",
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
  },
  email: {
    fontSize: 12,
    color: "#72787D",
    marginTop: 5,
  },
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#F2F0F5",
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
    marginTop: 16,
  },
  editText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#000000",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 13,
  },
  menuCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#F0EDF3",
    paddingHorizontal: 15,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0EDF3",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#F3EFFB",
    alignItems: "center",
    justifyContent: "center",
  },
  menuDetails: {
    flex: 1,
    marginLeft: 13,
  },
  menuTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#000000",
  },
  menuSubtitle: {
    fontSize: 11,
    color: "#72787D",
    marginTop: 4,
  },
  version: {
    textAlign: "center",
    color: "#999999",
    fontSize: 11,
    marginTop: 22,
  },
});
