
import { useState } from "react";
import {View,Text,StyleSheet, Pressable, Image, Alert,} from "react-native";
import { Bell, CalendarDays } from "lucide-react-native";
import * as ImagePicker from "expo-image-picker";

export default function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });

  const [profileImage, setProfileImage] = useState(null);

  async function pickImage() {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Please allow gallery access.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets?.length > 0) {
      setProfileImage(result.assets[0].uri);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Pressable style={styles.avatar} onPress={pickImage}>
          {profileImage !== null ? (
            <Image
              source={{ uri: profileImage }}
              style={styles.avatarImage}
              resizeMode="cover"
            />
          ) : (
            <Text style={styles.avatarText}>A</Text>
          )}
        </Pressable>

        <View>
          <Text style={styles.greeting}>Hello Abeera</Text>
          <Text style={styles.date}>{today}</Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <Pressable style={styles.iconButton}>
          <Bell size={22} color="#000000" strokeWidth={1.8} />
        </Pressable>

        <Pressable style={styles.iconButton}>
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
