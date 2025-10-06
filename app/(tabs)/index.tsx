 import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  useColorScheme,
} from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import { useRouter } from "expo-router";

export default function Index() {
  const [status, setStatus] = useState("Not authenticated");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const colorScheme = useColorScheme(); // detect dark/light

  // Run biometric check every time app starts
  useEffect(() => {
    handleAuthentication();
  }, []);

  const handleAuthentication = async () => {
    setLoading(true);

    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      if (!hasHardware) {
        Alert.alert("Biometric authentication not supported on this device.");
        setLoading(false);
        return;
      }

      const enrolled = await LocalAuthentication.isEnrolledAsync();
      if (!enrolled) {
        Alert.alert("No biometrics enrolled. Please add a fingerprint or face in Settings.");
        setLoading(false);
        return;
      }

      const supported = await LocalAuthentication.supportedAuthenticationTypesAsync();
      if (supported.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
        console.log("Face authentication available");
      }
      if (supported.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
        console.log("Fingerprint authentication available");
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Authenticate",
        cancelLabel: "Cancel",
        disableDeviceFallback: true,
      });

      if (result.success) {
        setStatus("Authenticated");
        router.replace("/success");
      } else if (result.error === "user_cancel") {
        Alert.alert("Authentication canceled.");
        setStatus("Not authenticated");
      } else {
        Alert.alert("Authentication failed.");
        setStatus("Not authenticated");
      }
    } catch (e) {
      Alert.alert("Biometric hardware unavailable. Try again later.");
      setStatus("Not authenticated");
    } finally {
      setLoading(false);
    }
  };

  const isDark = colorScheme === "dark";

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F2F2F2" }]}>
      <Text style={[styles.status, { color: isDark ? "#fff" : "#000" }]}>{status}</Text>

      <TouchableOpacity
        style={[styles.button, loading && { backgroundColor: "#888" }]}
        onPress={handleAuthentication}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Authenticate</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  status: { fontSize: 20, fontWeight: "500", marginBottom: 20 },
  button: {
    minHeight: 48,
    paddingHorizontal: 24,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#007AFF",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },
});
