
import { ScrollView, View, Text, StyleSheet, Pressable, Image, Switch, Alert } from "react-native";
import { Bell, Info, ChevronRight, Pencil, UserRound, LogOut } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useApp } from "../../context/AppContext";
import { AuthContext } from "../../context/AuthContext";
import profile from "../../data/profile";
import { useState, useContext } from "react";

export default function ProfileScreen() {
  const router = useRouter();

  const { user, pickProfileImage } = useApp();
  const { signOut } = useContext(AuthContext);

  const [notifications, setNotifications] = useState(true);

  function handleLogout() {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log Out",
          style: "destructive",
          onPress: async () => {
            await signOut();
            router.replace("/login");
          },
        },
      ]
    );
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
          {user.image ? (
            <Image source={{ uri: user.image }} style={styles.profileImage} />
          ) : (
            <UserRound size={36} color="#6B58D6" />
          )}
        </View>

        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.email}>{user.email}</Text>

        <Pressable style={styles.editButton} onPress={pickProfileImage}>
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

      <Pressable style={styles.logoutButton} onPress={handleLogout}>
        <LogOut size={18} color="#D14343" />
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>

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
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#F0EDF3",
    borderRadius: 15,
    paddingVertical: 15,
    marginTop: 25,
  },
  logoutText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#D14343",
  },
  version: {
    textAlign: "center",
    color: "#999999",
    fontSize: 11,
    marginTop: 22,
  },
});
