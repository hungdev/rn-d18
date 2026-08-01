import { Text, View, TouchableOpacity, FlatList, Image } from "react-native";
import React, { useState } from "react";
import IonIcons from "@react-native-vector-icons/ionicons";

const initialCartItems = [
  { id: 1, name: "T-Shirt Hathem", size: "L", price: 9, quantity: 2, selected: true, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=200&q=80" },
  { id: 2, name: "Oversized Hoodie", size: "L", price: 12, quantity: 1, selected: true, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=200&q=80" },
  { id: 3, name: "Leather Jacket", size: "L", price: 20, quantity: 1, selected: true, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=200&q=80" },
  { id: 4, name: "Floral Blouse", size: "L", price: 18, quantity: 1, selected: true, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&q=80" },
  { id: 5, name: "Athleisure Joggers", size: "L", price: 17, quantity: 1, selected: true, image: "https://images.unsplash.com/photo-1517438459772-60e375bb1da9?w=200&q=80" },
];

export default function Cart() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const selectedItems = cartItems.filter((item) => item.selected);
  const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const toggleSelect = (id: number) => {
    setCartItems(cartItems.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)));
  };

  const toggleSelectAll = () => {
    const allSelected = cartItems.every((item) => item.selected);
    setCartItems(cartItems.map((item) => ({ ...item, selected: !allSelected })));
  };

  const updateQuantity = (id: number, change: number) => {
    setCartItems(
      cartItems.map((item) => {
        if (item.id !== id) return item;
        const newQuantity = item.quantity + change;
        return { ...item, quantity: newQuantity < 1 ? 1 : newQuantity };
      })
    );
  };

  const renderItem = ({ item }: { item: (typeof cartItems)[0] }) => (
    <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 20 }}>
      <TouchableOpacity
        onPress={() => toggleSelect(item.id)}
        style={{
          width: 24,
          height: 24,
          backgroundColor: item.selected ? "#A2FF63" : "white",
          borderWidth: 1,
          borderColor: item.selected ? "#A2FF63" : "gray",
          borderRadius: 5,
          justifyContent: "center",
          alignItems: "center",
          marginRight: 10,
        }}
      >
        {item.selected && <IonIcons name="checkmark" size={16} color="black" />}
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={{ width: 80, height: 80, borderRadius: 15, marginRight: 15 }} />

      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>{item.name}</Text>
        <Text style={{ color: "gray", marginTop: 5 }}>Size = {item.size}</Text>
        <Text style={{ fontWeight: "bold", marginTop: 5 }}>${item.price.toFixed(2)}</Text>
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#F2F2F2", borderRadius: 20, padding: 5 }}>
        <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={{ paddingHorizontal: 10 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>-</Text>
        </TouchableOpacity>
        <Text style={{ marginHorizontal: 10, fontWeight: "bold" }}>{item.quantity}</Text>
        <TouchableOpacity
          onPress={() => updateQuantity(item.id, 1)}
          style={{ backgroundColor: "#A2FF63", width: 30, height: 30, borderRadius: 15, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>+</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, marginTop: 40 }}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ marginRight: 10 }}>Icon</Text>
          <Text style={{ fontSize: 20, fontWeight: "bold" }}>Cart ({cartItems.length})</Text>
        </View>
        <TouchableOpacity style={{ borderWidth: 1, borderRadius: 20, padding: 10 }}>
          <IonIcons name="search" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
      />

      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          flexDirection: "row",
          alignItems: "center",
          padding: 20,
          borderTopWidth: 1,
          borderTopColor: "#F2F2F2",
          backgroundColor: "white",
        }}
      >
        <TouchableOpacity
          onPress={toggleSelectAll}
          style={{
            width: 24,
            height: 24,
            backgroundColor: cartItems.every((item) => item.selected) ? "#A2FF63" : "white",
            borderWidth: 1,
            borderColor: cartItems.every((item) => item.selected) ? "#A2FF63" : "gray",
            borderRadius: 5,
            justifyContent: "center",
            alignItems: "center",
            marginRight: 15,
          }}
        >
          {cartItems.every((item) => item.selected) && <IonIcons name="checkmark" size={16} color="black" />}
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Text style={{ color: "gray", fontSize: 12 }}>Total Price</Text>
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>${totalPrice.toFixed(2)}</Text>
        </View>

        <TouchableOpacity style={{ backgroundColor: "#A2FF63", paddingHorizontal: 30, paddingVertical: 15, borderRadius: 25 }}>
          <Text style={{ fontWeight: "bold", fontSize: 16 }}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
