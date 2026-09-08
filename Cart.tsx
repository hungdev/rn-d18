import { Text, View, TouchableOpacity, FlatList, Image } from "react-native";
import React, { useState } from "react";
import IonIcons from "@react-native-vector-icons/ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import SafeScreen from "./SafeScreen";
import { useSelector, useDispatch } from "react-redux";

export default function Cart() {
  const insets = useSafeAreaInsets();
  const tabBarSpace = insets.bottom + 115;
  const checkoutBarHeight = 90;
  const [cartItems, setCartItems] = useState([]);
  const products = useSelector((state: any) => state.product.products);

  // const selectedItems = cartItems.filter((item) => item.selected);
  // const totalPrice = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const toggleSelect = (id: number) => {
    // setCartItems(cartItems.map((item) => (item.id === id ? { ...item, selected: !item.selected } : item)));
  };

  const toggleSelectAll = () => {
    // const allSelected = cartItems.every((item) => item.selected);
    // setCartItems(cartItems.map((item) => ({ ...item, selected: !allSelected })));
  };

  const updateQuantity = (id: number, change: number) => {
    // setCartItems(
    //   cartItems.map((item) => {
    //     if (item.id !== id) return item;
    //     const newQuantity = item.quantity + change;
    //     return { ...item, quantity: newQuantity < 1 ? 1 : newQuantity };
    //   })
    // );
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
        {/* {item.selected && <IonIcons name="checkmark" size={16} color="black" />} */}
      </TouchableOpacity>

      <Image source={{ uri: item.image }} style={{ width: 80, height: 80, borderRadius: 15, marginRight: 15 }} />

      <View style={{ flex: 1 }}>
        <Text style={{ fontWeight: "bold", fontSize: 16 }}>{item?.name}</Text>
        {/* <Text style={{ color: "gray", marginTop: 5 }}>Size = {item?.size}</Text>
        <Text style={{ fontWeight: "bold", marginTop: 5 }}>${item?.price.toFixed(2)}</Text> */}
      </View>

      <View style={{ flexDirection: "row", alignItems: "center", backgroundColor: "#F2F2F2", borderRadius: 20, padding: 5 }}>
        {/* <TouchableOpacity onPress={() => updateQuantity(item?.id, -1)} style={{ paddingHorizontal: 10 }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>-</Text>
        </TouchableOpacity>
        <Text style={{ marginHorizontal: 10, fontWeight: "bold" }}>{item?.quantity}</Text>
        <TouchableOpacity onPress={() => updateQuantity(item?.id, 1)} style={{ backgroundColor: "#A2FF63", width: 30, height: 30, borderRadius: 15, justifyContent: "center", alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>+</Text>
        </TouchableOpacity> */}
      </View>
    </View>
  );

  return (
    <SafeScreen>
      <View style={{ flex: 1, backgroundColor: "white" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20 }}>
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <IonIcons name="bag-handle" size={28} color="black" />
            <Text style={{ fontSize: 20, fontWeight: "bold", marginLeft: 10 }}>Cart ({cartItems.length})</Text>
          </View>
          <TouchableOpacity style={{ borderWidth: 1, borderRadius: 20, padding: 10 }}>
            <IonIcons name="search" size={24} color="black" />
          </TouchableOpacity>
        </View>

        <FlatList data={products} keyExtractor={(item) => item.id.toString()} renderItem={renderItem} contentContainerStyle={{ padding: 20, paddingBottom: tabBarSpace + checkoutBarHeight + 20 }} />

        <View
          style={{
            position: "absolute",
            bottom: tabBarSpace,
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
            style={
              {
                // width: 24,
                // height: 24,
                // backgroundColor: cartItems.every((item) => item.selected) ? "#A2FF63" : "white",
                // borderWidth: 1,
                // borderColor: cartItems.every((item) => item.selected) ? "#A2FF63" : "gray",
                // borderRadius: 5,
                // justifyContent: "center",
                // alignItems: "center",
                // marginRight: 15,
              }
            }
          >
            {/* {cartItems.every((item) => item.selected) && <IonIcons name="checkmark" size={16} color="black" />} */}
          </TouchableOpacity>

          <View style={{ flex: 1 }}>
            <Text style={{ color: "gray", fontSize: 12 }}>Total Price</Text>
            {/* <Text style={{ fontWeight: "bold", fontSize: 20 }}>${totalPrice.toFixed(2)}</Text> */}
          </View>

          <TouchableOpacity style={{ backgroundColor: "#A2FF63", paddingHorizontal: 30, paddingVertical: 15, borderRadius: 25 }}>
            <Text style={{ fontWeight: "bold", fontSize: 16 }}>Checkout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeScreen>
  );
}
