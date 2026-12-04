
import { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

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
