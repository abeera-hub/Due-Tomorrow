import { useState, useContext } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View, Image } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "expo-router";
import Input from "../../components/Input";
import { AuthContext } from "../../context/AuthContext";

export default function LoginScreen() {
  const router = useRouter();
  const { signIn } = useContext(AuthContext);
  const [showPassword, setShowPassword] = useState(false);

  const { control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(data) {
    try {
      await signIn(data.email, data.password);
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Login failed", error.message);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Image
            source={require("../../assets/images/mascot.png")}
            style={styles.mascot}
            resizeMode="contain"
          />

          <Text style={styles.heading}>WELCOME BACK!</Text>
        </View>

        <Controller
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "Enter a valid email",
            },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="EMAIL ADDRESS"
              required
              value={value}
              onChangeText={onChange}
              error={error?.message}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          )}
        />

        <View style={styles.passwordHeading}>
          <Text style={styles.label}>PASSWORD *</Text>

          <Pressable
            onPress={() =>
              Alert.alert(
                "Forgot Password",
                "Password recovery will be added later."
              )
            }
          >
            <Text style={styles.forgot}>Forgot password?</Text>
          </Pressable>
        </View>

        <Controller
          control={control}
          name="password"
          rules={{
            required: "Password is required",
            minLength: {
              value: 8,
              message: "At least 8 characters required",
            },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              value={value}
              onChangeText={onChange}
              error={error?.message}
              placeholder="Enter your password"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />
          )}
        />

        <Pressable
          style={styles.loginButton}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Text style={styles.loginButtonText}>{isSubmitting ? "PLEASE WAIT..." : "LOG IN"}</Text>
        </Pressable>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Don't have an account?{" "}
          </Text>

          <Pressable onPress={() => router.push("/signup")}>
            <Text style={styles.signupText}>Sign Up</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: "#FFFCFF" },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
    paddingVertical: 40,
  },
  header: {
    alignItems: "flex-start",
    marginBottom: 38,
  },
  mascot: {
    width: 120,
    height: 120,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  heading: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#000000",
    textAlign: "left",
  },
  passwordHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  label: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#000000",
    letterSpacing: 1,
    marginBottom: 9,
  },
  forgot: {
    color: "#7B68B5",
    fontSize: 12,
    marginBottom: 9,
  },
  loginButton: {
    height: 56,
    backgroundColor: "#E3CBFE",
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
  },
  loginButtonText: {
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 1,
    color: "#000000",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 35,
  },
  footerText: {
    color: "#72787D",
    fontSize: 13,
  },
  signupText: {
    color: "#7B68B5",
    fontSize: 13,
    fontWeight: "bold",
  },
});