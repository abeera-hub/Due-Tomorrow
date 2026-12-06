
import { useEffect, useContext } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { AuthContext } from "../context/AuthContext";

export default function SplashScreen() {
  const router = useRouter();
  const { user, checking } = useContext(AuthContext);

  useEffect(() => {
    if (checking) return;

    const timer = setTimeout(() => {
      if (user) {
        router.replace("/(tabs)");
      } else {
        router.replace("/login");
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [checking, user]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Image
          source={require("../assets/images/mascot.png")}
          style={styles.mascot}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.title}>DueTomorrow</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#A78BEA",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  mascot: {
    width: 280,
    height: 200,
  },
  title: {
    fontFamily: "Noteworthy",
    fontSize: 44,
    fontWeight: "500",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 40,
  },
});
