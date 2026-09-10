import { Text, View, TextInput, TouchableOpacity, ScrollView, FlatList, Image } from "react-native";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import IonIcons from "@react-native-vector-icons/ionicons";
import { useNavigation } from "@react-navigation/native";
import SafeScreen from "./SafeScreen";
import { getProduct } from "./store/productSlice";

const categories = ["All", "T-Shirt", "Jacket", "Shoes", "Jeans"];

export default function Home() {
  const navigation = useNavigation<any>();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const dispatch = useDispatch();
  const products = useSelector((state: any) => state.product.products);

  console.log("products", products);

  useEffect(() => {
    dispatch(getProduct());
    // const getProducts = async () => {
    //   const products = await axios.get(
    //     "https://d18-mock-json-server-vercel-b8r6.vercel.app/products"
    //   );
    //   console.log('productList', products)
    //   setProductList(products?.data)
    // }

    // getProducts()
  }, []);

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
