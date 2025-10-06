 import React, { useEffect } from "react";
import { View, Text, StyleSheet, useColorScheme } from "react-native";

export default function Success() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#121212" : "#F2F2F2" }]}>
      <Text style={[styles.text, { color: isDark ? "#4CAF50" : "#2E7D32" }]}>
          You are Authenticated 
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 22, fontWeight: "700" },
});
