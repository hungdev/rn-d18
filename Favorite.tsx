import { Text, View, TouchableOpacity, FlatList, Image } from "react-native";
import React, { useState } from "react";
import IonIcons from "@react-native-vector-icons/ionicons";
import { useNavigation } from "@react-navigation/native";
import SafeScreen from "./SafeScreen";

const favorites = [
  { id: 1, name: "T-Shirt Hathem", price: "$9.00", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80" },
  { id: 2, name: "Jacket Reffle W...", price: "$12.00", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80" },
  { id: 3, name: "Jacket Reffle W...", price: "$12.00", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80" },
  { id: 4, name: "Jacket Reffle W...", price: "$12.00", image: "https://images.unsplash.com/photo-1578932750634-f7279e369875?w=400&q=80" },
  { id: 5, name: "Shoes Nike Air", price: "$85.00", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" },
  { id: 6, name: "Jeans Slim Fit", price: "$35.00", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80" },
  { id: 7, name: "T-Shirt Basic", price: "$12.00", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80" },
  { id: 8, name: "Jacket Winter", price: "$55.00", image: "https://images.unsplash.com/photo-1521220230156-2106ec1b37a3?w=400&q=80" },
  { id: 9, name: "Shoes Adidas", price: "$70.00", image: "https://images.unsplash.com/photo-1460353589661-47160ab0fd86?w=400&q=80" },
  { id: 10, name: "Jeans Classic", price: "$30.00", image: "https://images.unsplash.com/photo-1475178626629-a4d894773407?w=400&q=80" },
  { id: 11, name: "T-Shirt Polo", price: "$15.00", image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=400&q=80" },
  { id: 12, name: "Knitted Clothes", price: "$12.00", image: "https://images.unsplash.com/photo-1576566588028-4145f87912f7?w=400&q=80" },
  { id: 13, name: "Floral Blouse", price: "$18.00", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80" },
  { id: 14, name: "Oversized Hoodie", price: "$12.00", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80" },
  { id: 15, name: "Shoes Running", price: "$60.00", image: "https://images.unsplash.com/photo-1606107557195-0a42b7094cc2?w=400&q=80" },
  { id: 16, name: "Jeans Black", price: "$32.00", image: "https://images.unsplash.com/photo-1542272888088-4f59937b31aa?w=400&q=80" },
];

export default function Favorite() {
  const navigation = useNavigation<any>();
  const [viewMode, setViewMode] = useState("grid");

  const goToDetail = (item: (typeof favorites)[0]) => {
    navigation.navigate("Home", {
      screen: "Detail",
      params: {
        name: item.name,
        price: item.price,
        image: item.image,
      },
    });
  };

  const renderItem = ({ item }: { item: (typeof favorites)[0] }) => (
    <TouchableOpacity onPress={() => goToDetail(item)} style={{ width: viewMode === "grid" ? "48%" : "100%", marginBottom: 20 }}>
      <View style={{ borderRadius: 15, height: viewMode === "grid" ? 180 : 220, overflow: "hidden" }}>
        <Image source={{ uri: item.image }} style={{ width: "100%", height: viewMode === "grid" ? 180 : 220 }} />
        <TouchableOpacity style={{ position: "absolute", top: 10, right: 10 }}>
          <IonIcons name="heart" size={24} color="red" />
        </TouchableOpacity>
      </View>
      <Text style={{ marginTop: 10, fontWeight: "bold" }}>{item.name}</Text>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
        <Text style={{ fontWeight: "bold" }}>{item.price}</Text>
        <TouchableOpacity onPress={() => goToDetail(item)} style={{ backgroundColor: "#A2FF63", padding: 8, borderRadius: 20 }}>
          <IonIcons name="arrow-up" size={16} color="black" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeScreen>
      <FlatList
      data={favorites}
      key={viewMode}
      keyExtractor={(item) => item.id.toString()}
      numColumns={viewMode === "grid" ? 2 : 1}
      columnWrapperStyle={viewMode === "grid" ? { justifyContent: "space-between" } : undefined}
      contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
      renderItem={renderItem}
      ListHeaderComponent={
        <View>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={{ fontSize: 22, fontWeight: "bold" }}>Favorites</Text>
            <View style={{ flexDirection: "row", backgroundColor: "#F2F2F2", borderRadius: 20, padding: 5 }}>
              <TouchableOpacity
                onPress={() => setViewMode("grid")}
                style={{
                  backgroundColor: viewMode === "grid" ? "#A2FF63" : "transparent",
                  padding: 8,
                  borderRadius: 20,
                }}
              >
                <IonIcons name="grid" size={20} color="black" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setViewMode("list")}
                style={{
                  backgroundColor: viewMode === "list" ? "#A2FF63" : "transparent",
                  padding: 8,
                  borderRadius: 20,
                }}
              >
                <IonIcons name="list" size={20} color="black" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
            <Text style={{ fontSize: 16, fontWeight: "bold" }}>List</Text>
            <Text style={{ color: "gray" }}>170 Product</Text>
          </View>

          <View style={{ marginTop: 20 }} />
        </View>
      }
    />
    </SafeScreen>
  );
}
