import { TextInput, Text, View, TouchableOpacity, ScrollView } from "react-native";
import React, { useState } from "react";
import IonIcons from "@react-native-vector-icons/ionicons";
import { useNavigation } from "@react-navigation/native";
import SafeScreen from "./SafeScreen";

export default function Login() {
  const navigation = useNavigation<any>();
  const [email, setEmail] = useState("Hello@cee.com");
  const [password, setPassword] = useState("123456");

  return (
    <SafeScreen>
      <ScrollView contentContainerStyle={{ padding: 30, paddingBottom: 40 }}>
        <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", marginTop: 20 }}>
          <IonIcons name="bag-handle" size={28} color="black" />
          <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Shopnest</Text>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 10, alignItems: "center" }}>
          <Text style={{ marginRight: 20, fontSize: 20, fontWeight: "bold" }}>Hi, Welcome Back</Text>
          <IonIcons name="happy-outline" size={28} color="black" />
        </View>
        <Text style={{ fontSize: 12, textAlign: "center", marginTop: 10 }}>Sign in to your account</Text>

        <View style={{ marginTop: 20 }}>
          <Text>Email</Text>
          <View>
            <TextInput
              style={{ borderWidth: 1, borderRadius: 20, borderColor: "gray", paddingLeft: 10, marginTop: 5, paddingRight: 40 }}
              onChangeText={setEmail}
              value={email}
              placeholder="Your email"
            />
            <IonIcons name="mail" size={24} color="#4F8EF7" style={{ position: "absolute", right: 10, top: 12 }} />
          </View>
        </View>

        <View style={{ marginTop: 20 }}>
          <Text>Password</Text>
          <View>
            <TextInput
              style={{ borderWidth: 1, borderRadius: 20, borderColor: "gray", paddingLeft: 10, marginTop: 5, paddingRight: 40 }}
              secureTextEntry={true}
              onChangeText={setPassword}
              value={password}
              placeholder="Your password"
            />
            <IonIcons name="lock-closed-outline" size={24} color="gray" style={{ position: "absolute", right: 10, top: 12 }} />
          </View>
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 10, padding: 10, alignItems: "center" }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IonIcons name="checkbox-outline" size={20} color="black" />
            <Text style={{ marginLeft: 10 }}>Remember me</Text>
          </View>
          <Text style={{ textAlign: "right", color: "green" }}>Forgot Password?</Text>
        </View>

        <TouchableOpacity
          onPress={() => navigation.replace("MainTabs")}
          style={{ backgroundColor: "#A2FF63", padding: 15, borderRadius: 20, marginTop: 20 }}
        >
          <Text style={{ color: "black", textAlign: "center", fontWeight: "bold" }}>Login</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: "row", alignItems: "center", marginTop: 20 }}>
          <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, flex: 1 }} />
          <Text style={{ textAlign: "center", marginHorizontal: 10 }}>Or sign in with</Text>
          <View style={{ borderBottomWidth: 1, borderBottomColor: "gray", height: 1, flex: 1 }} />
        </View>

        <TouchableOpacity style={{ padding: 15, borderRadius: 20, marginTop: 20, borderWidth: 1, borderColor: "gray", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
          <IonIcons name="logo-google" size={22} color="black" />
          <Text style={{ textAlign: "center", fontWeight: "bold", marginLeft: 10 }}>Sign in with Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={{ padding: 15, borderRadius: 20, marginTop: 20, borderWidth: 1, borderColor: "gray", flexDirection: "row", justifyContent: "center", alignItems: "center" }}>
          <IonIcons name="logo-apple" size={22} color="black" />
          <Text style={{ textAlign: "center", fontWeight: "bold", marginLeft: 10 }}>Sign in with Apple</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: "row", justifyContent: "center", marginTop: 20 }}>
          <Text>
            Don't have an account? <Text style={{ color: "green" }}>Register</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeScreen>
  );
}
