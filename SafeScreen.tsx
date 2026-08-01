import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SafeScreen({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }} edges={["top"]}>
      {children}
    </SafeAreaView>
  );
}
