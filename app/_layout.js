
import { Stack } from "expo-router";
import { AppProvider } from "../context/AppContext";
import { AuthProvider } from "../context/AuthContext";

export default function RootLayout() {
  return (
    <AuthProvider>
      <AppProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="about" />
          <Stack.Screen
            name="subject/[id]"
            options={{
              headerShown: false,
              gestureEnabled: true,
            }}
          />
        </Stack>
      </AppProvider>
    </AuthProvider>
  );
}
