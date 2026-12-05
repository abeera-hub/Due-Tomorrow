
import { Tabs } from "expo-router";
import { House, ClipboardList, UserRound } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#000000",
        tabBarInactiveTintColor: "#72787D",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size, focused }) => (
            <House
              size={size}
              color={color}
              fill={focused ? color : "none"}
              strokeWidth={1.7}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="tasks"
        options={{
          title: "Tasks",
          tabBarIcon: ({ color, size, focused }) => (
            <ClipboardList
              size={size}
              color={color}
              fill={focused ? color : "none"}
              strokeWidth={1.7}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size, focused }) => (
            <UserRound
              size={size}
              color={color}
              fill={focused ? color : "none"}
              strokeWidth={1.7}
            />
          ),
        }}
      />
    </Tabs>
  );
}
