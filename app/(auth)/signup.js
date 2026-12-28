import { useState, useContext } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Controller, useForm } from "react-hook-form";
import { useRouter } from "expo-router";
import Input from "../../components/Input";
import { AuthContext } from "../../context/AuthContext";

export default function SignupScreen() {
  const router = useRouter();
  const { signUp } = useContext(AuthContext);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { control, handleSubmit, watch, formState: { isSubmitting } } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const password = watch("password");

  async function onSubmit(data) {
    try {
      const loggedIn = await signUp(data.name, data.email, data.password);
      if (loggedIn) {
        router.replace("/(tabs)");
      } else {
        Alert.alert("Check your email", "Confirm your email address, then log in.");
        router.replace("/login");
      }
    } catch (error) {
      Alert.alert("Sign up failed", error.message);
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
        {/* Top Bar */}
        <View style={styles.topBar}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backArrow}>←</Text>
          </Pressable>

          <View style={styles.brandBadge}>
            <View style={styles.brandDot} />
            <Text style={styles.brandText}>DUE TOMORROW</Text>
          </View>
        </View>

        {/* Heading */}
        <View style={styles.headingSection}>
          <Text style={styles.heading}>CREATE ACCOUNT</Text>
        </View>

        {/* Full Name */}
        <Controller
          control={control}
          name="name"
          rules={{ required: "Name is required" }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="FULL NAME"
              required
              value={value}
              onChangeText={onChange}
              error={error?.message}
              placeholder="Enter your full name"
            />
          )}
        />

        {/* Email */}
        <Controller
          control={control}
          name="email"
          rules={{
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+\.\S+$/,
              message: "That does not look like a valid email",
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

        {/* Password */}
        <Controller
          control={control}
          name="password"
          rules={{
            required: "Password is required",
            minLength: {
              value: 8,
              message: "Password must be at least 8 characters",
            },
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="PASSWORD"
              required
              value={value}
              onChangeText={onChange}
              error={error?.message}
              placeholder="At least 8 characters"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />
          )}
        />

        {/* Confirm Password */}
        <Controller
          control={control}
          name="confirmPassword"
          rules={{
            required: "Please confirm your password",
            validate: (value) =>
              value === password || "Passwords do not match",
          }}
          render={({ field: { onChange, value }, fieldState: { error } }) => (
            <Input
              label="CONFIRM PASSWORD"
              required
              value={value}
              onChangeText={onChange}
              error={error?.message}
              placeholder="Re-enter your password"
              secureTextEntry={!showConfirmPassword}
              autoCapitalize="none"
              showPassword={showConfirmPassword}
              onTogglePassword={() =>
                setShowConfirmPassword(!showConfirmPassword)
              }
            />
          )}
        />

        {/* Signup Button */}
        <Pressable
          style={styles.signupButton}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        >
          <Text style={styles.signupButtonText}>{isSubmitting ? "PLEASE WAIT..." : "CREATE ACCOUNT"}</Text>
        </Pressable>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>

          <Pressable onPress={() => router.replace("/login")}>
            <Text style={styles.loginText}>Login</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: "#FFFCFF",
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 35,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 45,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FCF8FF",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EAE6EF",
  },
  backArrow: {
    fontSize: 23,
    color: "#000000",
  },
  brandBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EAF6FF",
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
  },
  brandDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#8DC9F2",
    marginRight: 7,
  },
  brandText: {
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
    color: "#000000",
  },
  headingSection: {
    marginBottom: 18,
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#000000",
    letterSpacing: 1,
  },
  signupButton: {
    height: 56,
    backgroundColor: "#B5DCF7",
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },
  signupButtonText: {
    fontSize: 13,
    fontWeight: "bold",
    letterSpacing: 1,
    color: "#000000",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 32,
  },
  footerText: {
    color: "#72787D",
    fontSize: 13,
  },
  loginText: {
    color: "#7B68B5",
    fontWeight: "bold",
    fontSize: 13,
  },
});