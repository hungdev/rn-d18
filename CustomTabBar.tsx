import { View, TouchableOpacity } from "react-native";
import React from "react";
import IonIcons from "@react-native-vector-icons/ionicons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const tabs = [
  { name: "Home", icon: "home", iconOutline: "home-outline" },
  { name: "Favorite", icon: "heart", iconOutline: "heart-outline" },
  { name: "Orders", icon: "receipt", iconOutline: "receipt-outline" },
  { name: "Profile", icon: "person", iconOutline: "person-outline" },
];

export default function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const focusedRoute = state.routes[state.index];
  const tabBarStyle = descriptors[focusedRoute.key].options.tabBarStyle;

  if (tabBarStyle && "display" in tabBarStyle && tabBarStyle.display === "none") {
    return null;
  }

  return (
    <View style={{ position: "absolute", left: 20, right: 20, bottom: insets.bottom + 10 }}>
      <View
        style={{
          flexDirection: "row",
          backgroundColor: "#1F1F1F",
          borderRadius: 40,
          paddingVertical: 12,
          paddingHorizontal: 10,
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const tab = tabs.find((item) => item.name === route.name);
          const iconName = isFocused ? tab?.icon : tab?.iconOutline;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              if (route.name === "Home") {
                navigation.navigate("Home", { screen: "HomeMain" });
              } else {
                navigation.navigate(route.name);
              }
            }
          };

          return (
            <TouchableOpacity key={route.key} onPress={onPress} style={{ padding: 10 }}>
              {isFocused ? (
                <View style={{ backgroundColor: "#A2FF63", padding: 12, borderRadius: 30 }}>
                  <IonIcons name={iconName as "home"} size={22} color="black" />
                </View>
              ) : (
                <IonIcons name={iconName as "home-outline"} size={24} color="white" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
