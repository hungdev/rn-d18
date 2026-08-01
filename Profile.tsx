import { Text, View, TouchableOpacity, ScrollView, Image } from "react-native";
import React from "react";
import IonIcons from "@react-native-vector-icons/ionicons";
import { useNavigation } from "@react-navigation/native";
import SafeScreen from "./SafeScreen";

const menus = [
  { id: 1, title: "My Account", icon: "person-outline" },
  { id: 2, title: "Shipping Address", icon: "location-outline" },
  { id: 3, title: "Payment Method", icon: "card-outline" },
  { id: 4, title: "Settings", icon: "settings-outline" },
  { id: 5, title: "Help Center", icon: "help-circle-outline" },
  { id: 6, title: "Logout", icon: "log-out-outline" },
];

export default function Profile() {
  const navigation = useNavigation<any>();

  const handleLogout = () => {
    navigation.getParent()?.getParent()?.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <SafeScreen>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 120 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Profile</Text>

      <View style={{ alignItems: "center", marginTop: 30, marginBottom: 30 }}>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" }}
          style={{ width: 90, height: 90, borderRadius: 45 }}
        />
        <Text style={{ fontSize: 20, fontWeight: "bold", marginTop: 15 }}>Sarah Johnson</Text>
        <Text style={{ color: "gray", marginTop: 5 }}>sarah@shopnest.com</Text>
      </View>

      {menus.map((menu) => (
        <TouchableOpacity
          key={menu.id}
          onPress={menu.title === "Logout" ? handleLogout : undefined}
          style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#F2F2F2", borderRadius: 15, padding: 15, marginBottom: 12 }}
        >
          <IonIcons name={menu.icon as "person-outline"} size={22} color="black" />
          <Text style={{ marginLeft: 15, fontWeight: "bold", flex: 1 }}>{menu.title}</Text>
          <IonIcons name="chevron-forward" size={20} color="gray" />
        </TouchableOpacity>
      ))}
    </ScrollView>
    </SafeScreen>
  );
}
