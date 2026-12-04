
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";

export default function Input({
  label,
  required,
  value,
  onChangeText,
  error,
  placeholder,
  keyboardType,
  autoCapitalize,
  autoCorrect = false,
  secureTextEntry,
  showPassword,
  onTogglePassword,
}) {
  return (
    <View>
      {label ? (
        <Text style={styles.label}>
          {label}{required ? " *" : ""}
        </Text>
      ) : null}

      <View style={[styles.inputContainer, error && styles.inputError]}>
        <TextInput
          style={styles.textInput}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A3A3A8"
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          secureTextEntry={secureTextEntry}
        />

        {onTogglePassword ? (
          <Pressable onPress={onTogglePassword}>
            <Text style={styles.showPassword}>
              {showPassword ? "HIDE" : "SHOW"}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#000000",
    letterSpacing: 1,
    marginTop: 14,
    marginBottom: 9,
  },
  inputContainer: {
    height: 53,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#EAE6EF",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
  },
  textInput: {
    flex: 1,
    height: "100%",
    fontSize: 14,
    color: "#46454D",
  },
  showPassword: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#7B68B5",
  },
  inputError: {
    borderColor: "#D93025",
  },
  error: {
    fontSize: 13,
    color: "#D93025",
    marginTop: 5,
  },
});
