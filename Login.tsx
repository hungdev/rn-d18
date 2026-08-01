import { TextInput, Text, View, StyleSheet, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import IonIcons from "@react-native-vector-icons/ionicons";

export default function App() {
  const [text, onChangeText] = useState("Hello@cee.com");
  return (
    <View style={{ flex: 1, padding: 50 }}>
      <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 50 }}>
        <Text style={{ marginRight: 10 }}>Icon</Text>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>Shopnest</Text>
      </View>
      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10, alignItems: "center" }}>
        <Text style={{ marginRight: 20, fontSize: 20, fontWeight: "bold" }}>Hi, Welcome Back</Text>
        <Text style={{ marginRight: 10 }}>Icon</Text>
      </View>
      <Text style={{ fontSize: 12, textAlign: "center", marginTop: 10 }}>Sign in to your account</Text>

      <View style={{ marginTop: 20 }}>
        <Text>Email</Text>
        <View>
          <TextInput style={{ borderWidth: 1, borderRadius: 20, borderColor: "gray", paddingLeft: 10, marginTop: 5 }} onChangeText={onChangeText} value={text} placeholder="Your email" />
          <IonIcons name="mail" size={30} color="#4F8EF7" />
        </View>
      </View>

      <View style={{ marginTop: 20 }}>
        <Text>Password</Text>
        <View>
          <TextInput
            style={{ borderWidth: 1, borderRadius: 20, borderColor: "gray", paddingLeft: 10, marginTop: 5 }}
            secureTextEntry={true}
            onChangeText={onChangeText}
            value={text}
            placeholder="Your password"
          />
          <Text style={{ position: "absolute", right: 10, top: 15 }}>Icon</Text>
        </View>
      </View>

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10, padding: 10, alignItems: "center" }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ marginRight: 10 }}>Icon</Text>
          <Text>Remember me</Text>
        </View>
        <Text style={{ textAlign: "right", color: "green" }}>Forgot Password?</Text>
      </View>

      <TouchableOpacity style={{ backgroundColor: "green", padding: 15, borderRadius: 20, marginTop: 20 }}>
        <Text style={{ color: "white", textAlign: "center" }}>Login</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: "row", alignItems: "center", marginTop: 20 }}>
        <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, flex: 1 }} />
        <Text style={{ textAlign: "center", marginHorizontal: 10 }}>Or sign in with</Text>
        <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, flex: 1 }} />
      </View>

      <TouchableOpacity style={{ padding: 15, borderRadius: 20, marginTop: 20, borderWidth: 1, borderColor: "gray", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
        <Text style={{ marginRight: 10 }}>Icon</Text>
        <Text style={{ textAlign: "center", fontWeight: "bold" }}>Sign in with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={{ padding: 15, borderRadius: 20, marginTop: 20, borderWidth: 1, borderColor: "gray", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
        <Text style={{ marginRight: 10 }}>Icon</Text>
        <Text style={{ textAlign: "center", fontWeight: "bold" }}>Sign in with Apple</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
        <Text>
          Don't have an account? <Text style={{ color: "green" }}>Register</Text>
        </Text>
      </View>
    </View>
  );
}
