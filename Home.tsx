import { Text, View, TextInput, TouchableOpacity, ScrollView, FlatList, Image } from "react-native";
import React, { useState } from "react";
import IonIcons from "@react-native-vector-icons/ionicons";
import { useNavigation } from "@react-navigation/native";
import SafeScreen from "./SafeScreen";

const categories = ["All", "T-Shirt", "Jacket", "Shoes", "Jeans"];

const products = [
  { id: 1, name: "T-Shirt Hathem", price: "$9.00", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80" },
  { id: 2, name: "Jacket Reffle W...", price: "$40.00", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&q=80" },
  { id: 3, name: "Shoes Nike Air", price: "$85.00", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80" },
  { id: 4, name: "Jeans Slim Fit", price: "$35.00", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80" },
  { id: 5, name: "T-Shirt Basic", price: "$12.00", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80" },
  { id: 6, name: "Jacket Winter", price: "$55.00", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80" },
  { id: 7, name: "Shoes Adidas", price: "$70.00", image: "https://images.unsplash.com/photo-1460353589661-47160ab0fd86?w=400&q=80" },
  { id: 8, name: "Jeans Classic", price: "$30.00", image: "https://images.unsplash.com/photo-1475178626629-a4d894773407?w=400&q=80" },
  { id: 9, name: "T-Shirt Polo", price: "$15.00", image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=400&q=80" },
  { id: 10, name: "Jacket Denim", price: "$45.00", image: "https://images.unsplash.com/photo-1578932750634-f7279e369875?w=400&q=80" },
  { id: 11, name: "Shoes Running", price: "$60.00", image: "https://images.unsplash.com/photo-1606107557195-0a42b7094cc2?w=400&q=80" },
  { id: 12, name: "Jeans Blue", price: "$28.00", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&q=80" },
  { id: 13, name: "T-Shirt Graphic", price: "$18.00", image: "https://images.unsplash.com/photo-1576566588028-4145f87912f7?w=400&q=80" },
  { id: 14, name: "Jacket Leather", price: "$90.00", image: "https://images.unsplash.com/photo-1521220230156-2106ec1b37a3?w=400&q=80" },
  { id: 15, name: "Shoes Casual", price: "$50.00", image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=400&q=80" },
  { id: 16, name: "Jeans Black", price: "$32.00", image: "https://images.unsplash.com/photo-1542272888088-4f59937b31aa?w=400&q=80" },
];

export default function Home() {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const goToDetail = (item: (typeof products)[0]) => {
    navigation.navigate("Detail", {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    });
  };

  const renderItem = ({ item }: { item: (typeof products)[0] }) => (
    <TouchableOpacity onPress={() => goToDetail(item)} style={{ width: "48%", marginBottom: 20 }}>
      <View style={{ borderRadius: 15, height: 180, overflow: "hidden" }}>
        <Image source={{ uri: item.image }} style={{ width: "100%", height: 180 }} />
        <TouchableOpacity style={{ position: "absolute", top: 10, right: 10 }}>
          <IonIcons name="heart-outline" size={24} color="red" />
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
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        renderItem={renderItem}
        ListHeaderComponent={
          <View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <IonIcons name="bag-handle" size={28} color="black" />
                <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Shopnest</Text>
              </View>
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity onPress={() => navigation.getParent()?.navigate("Orders")} style={{ borderWidth: 1, borderRadius: 20, padding: 8, marginRight: 10 }}>
                  <IonIcons name="cart-outline" size={24} color="black" />
                </TouchableOpacity>
                <TouchableOpacity style={{ borderWidth: 1, borderRadius: 20, padding: 8 }}>
                  <IonIcons name="notifications-outline" size={24} color="black" />
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ flexDirection: "row", marginTop: 20, alignItems: "center" }}>
              <View style={{ flex: 1, flexDirection: "row", alignItems: "center", backgroundColor: "#F2F2F2", borderRadius: 20, paddingHorizontal: 15, paddingVertical: 10 }}>
                <IonIcons name="search" size={20} color="gray" />
                <TextInput style={{ flex: 1, marginLeft: 10 }} placeholder="Explore Fashion" value={search} onChangeText={setSearch} />
              </View>
              <TouchableOpacity style={{ backgroundColor: "#A2FF63", padding: 12, borderRadius: 15, marginLeft: 10 }}>
                <IonIcons name="options-outline" size={24} color="black" />
              </TouchableOpacity>
            </View>

            <View style={{ backgroundColor: "black", borderRadius: 20, marginTop: 20, flexDirection: "row", overflow: "hidden", padding: 20 }}>
              <View style={{ flex: 1, justifyContent: "center" }}>
                <Text style={{ color: "white", fontSize: 18, fontWeight: "bold" }}>Get your special sale up to 50%</Text>
                <TouchableOpacity style={{ backgroundColor: "#A2FF63", padding: 10, borderRadius: 20, marginTop: 15, flexDirection: "row", alignItems: "center", alignSelf: "flex-start" }}>
                  <Text style={{ fontWeight: "bold", marginRight: 10 }}>Shop Now</Text>
                  <IonIcons name="arrow-up" size={16} color="black" />
                </TouchableOpacity>
              </View>
              <Image source={{ uri: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" }} style={{ width: 100, height: 120, borderRadius: 10 }} />
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 20 }}>
              {categories.map((category) => (
                <TouchableOpacity
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={{
                    backgroundColor: selectedCategory === category ? "black" : "#F2F2F2",
                    paddingHorizontal: 20,
                    paddingVertical: 10,
                    borderRadius: 20,
                    marginRight: 10,
                  }}
                >
                  <Text style={{ color: selectedCategory === category ? "white" : "black" }}>{category}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={{ marginTop: 20 }} />
          </View>
        }
      />
    </SafeScreen>
  );
}
