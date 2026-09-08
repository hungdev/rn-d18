import { Text, View, TouchableOpacity, ScrollView, FlatList, Image } from "react-native";
import React, { useState } from "react";
import IonIcons from "@react-native-vector-icons/ionicons";
import { useNavigation, useRoute } from "@react-navigation/native";
import SafeScreen from "./SafeScreen";
import { useDispatch } from "react-redux";
import { addProduct } from "./store/productSlice";

const sizes = ["S", "M", "L", "XL", "XXL"];

const defaultImages = [
  { id: 1, image: "https://images.unsplash.com/photo-1576566588028-4145f87912f7?w=400&q=80" },
  { id: 2, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&q=80" },
  { id: 3, image: "https://images.unsplash.com/photo-1485968579580-b093cad31456?w=400&q=80" },
  { id: 4, image: "https://images.unsplash.com/photo-1496747618176-22033277b6fe?w=400&q=80" },
];

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    date: "2 days ago",
    rating: "5.0",
    text: "Absolutely love this knitted shirt! The quality is amazing and it's so comfortable to wear.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  {
    id: 2,
    name: "Mike Chen",
    date: "1 week ago",
    rating: "5.0",
    text: "Great product! Fits perfectly and the material feels premium. Highly recommend!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
  },
];

export default function Detail() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const params = route.params || {};
  const dispatch = useDispatch();

  const productName = params.name || "Knitted Clothes Women";
  const productPrice = params.price || "$12.00";
  const productImage = params.image || defaultImages[0].image;

  const images = params.image
    ? [
        { id: 1, image: params.image },
        ...defaultImages
          .filter((item) => item.image !== params.image)
          .slice(0, 3)
          .map((item, index) => ({ id: index + 2, image: item.image })),
      ]
    : defaultImages;

  const [selectedImage, setSelectedImage] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  const mainImage = images.find((img) => img.id === selectedImage)?.image || productImage;

  const onAddToCart = () => {
    dispatch(addProduct({ ...params, quantity: quantity }));
    navigation.getParent()?.navigate("Orders");
  };

  const renderThumbnail = ({ item }: { item: (typeof images)[0] }) => (
    <TouchableOpacity
      onPress={() => setSelectedImage(item.id)}
      style={{
        width: 70,
        height: 70,
        borderRadius: 10,
        marginRight: 10,
        overflow: "hidden",
        borderWidth: selectedImage === item.id ? 2 : 0,
        borderColor: "black",
      }}
    >
      <Image source={{ uri: item.image }} style={{ width: 70, height: 70 }} />
    </TouchableOpacity>
  );

  const renderReview = ({ item }: { item: (typeof reviews)[0] }) => (
    <View style={{ backgroundColor: "#F2F2F2", borderRadius: 15, padding: 15, marginBottom: 15 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Image source={{ uri: item.avatar }} style={{ width: 40, height: 40, borderRadius: 20, marginRight: 10 }} />
          <View>
            <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
            <Text style={{ color: "gray", fontSize: 12 }}>{item.date}</Text>
          </View>
        </View>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <IonIcons name="star" size={14} color="#FFD700" />
          <Text style={{ marginLeft: 5, fontWeight: "bold" }}>{item.rating}</Text>
          <TouchableOpacity style={{ marginLeft: 10 }}>
            <IonIcons name="ellipsis-vertical" size={18} color="black" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={{ marginTop: 10, color: "gray", lineHeight: 20 }}>{item.text}</Text>
    </View>
  );

  return (
    <SafeScreen>
      <View style={{ flex: 1, backgroundColor: "white" }}>
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 180 }}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ backgroundColor: "#F2F2F2", padding: 10, borderRadius: 20 }}>
              <IonIcons name="arrow-back" size={24} color="black" />
            </TouchableOpacity>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>Detail Product</Text>
            <TouchableOpacity style={{ backgroundColor: "#F2F2F2", padding: 10, borderRadius: 20 }}>
              <IonIcons name="ellipsis-horizontal" size={24} color="black" />
            </TouchableOpacity>
          </View>

          <Image source={{ uri: mainImage }} style={{ width: "100%", height: 300, borderRadius: 20, marginTop: 20 }} />

          <FlatList data={images} keyExtractor={(item) => item.id.toString()} horizontal showsHorizontalScrollIndicator={false} renderItem={renderThumbnail} style={{ marginTop: 15 }} />

          <Text style={{ color: "green", marginTop: 20, fontWeight: "bold" }}>Best Seller</Text>

          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
            <Text style={{ fontSize: 22, fontWeight: "bold", flex: 1 }}>{productName}</Text>
            <TouchableOpacity>
              <IonIcons name="heart" size={24} color="red" />
            </TouchableOpacity>
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10 }}>
            <Text style={{ fontSize: 24, fontWeight: "bold" }}>{productPrice}</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <IonIcons name="star" size={18} color="#FFD700" />
              <Text style={{ marginLeft: 5, fontWeight: "bold" }}>5.0</Text>
            </View>
          </View>

          <Text style={{ marginTop: 15, color: "gray", lineHeight: 22 }}>
            Experience ultimate comfort and style with our premium knitted shirt. Crafted from high-quality materials, this versatile piece combines softness with durability. Perfect for casual
            outings or relaxed office wear. Sho...
          </Text>

          <View style={{ flexDirection: "row", marginTop: 20 }}>
            {sizes.map((size) => (
              <TouchableOpacity
                key={size}
                onPress={() => setSelectedSize(size)}
                style={{
                  borderWidth: 1,
                  borderColor: selectedSize === size ? "black" : "gray",
                  backgroundColor: selectedSize === size ? "black" : "white",
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderRadius: 10,
                  marginRight: 10,
                }}
              >
                <Text style={{ color: selectedSize === size ? "white" : "black", fontWeight: "bold" }}>{size}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 30 }}>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={{ fontSize: 18, fontWeight: "bold", marginRight: 10 }}>Reviews</Text>
              <IonIcons name="star" size={16} color="#FFD700" />
              <Text style={{ marginLeft: 5, fontWeight: "bold" }}>5.0</Text>
            </View>
            <TouchableOpacity style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={{ fontWeight: "bold" }}>View All</Text>
              <IonIcons name="arrow-forward" size={16} color="black" />
            </TouchableOpacity>
          </View>

          <FlatList data={reviews} keyExtractor={(item) => item.id.toString()} renderItem={renderReview} scrollEnabled={false} style={{ marginTop: 15 }} />
        </ScrollView>

        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "white",
            padding: 20,
            borderTopWidth: 1,
            borderTopColor: "#F2F2F2",
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 }}>
            <Text style={{ fontWeight: "bold" }}>Buy Item :</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TouchableOpacity
                onPress={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                style={{ borderWidth: 1, borderColor: "gray", paddingHorizontal: 15, paddingVertical: 8, borderRadius: 10 }}
              >
                <Text style={{ fontSize: 18, fontWeight: "bold" }}>-</Text>
              </TouchableOpacity>
              <Text style={{ marginHorizontal: 20, fontSize: 18, fontWeight: "bold" }}>{quantity}</Text>
              <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={{ borderWidth: 1, borderColor: "gray", paddingHorizontal: 15, paddingVertical: 8, borderRadius: 10 }}>
                <Text style={{ fontSize: 18, fontWeight: "bold" }}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity onPress={onAddToCart} style={{ borderWidth: 1, borderColor: "black", padding: 15, borderRadius: 30, marginRight: 15 }}>
              <IonIcons name="cart-outline" size={24} color="black" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.getParent()?.navigate("Orders")} style={{ flex: 1, backgroundColor: "#A2FF63", padding: 18, borderRadius: 30 }}>
              <Text style={{ textAlign: "center", fontWeight: "bold", fontSize: 16 }}>Buy Now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeScreen>
  );
}
