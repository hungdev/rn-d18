import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

export interface ProductState {
  products: any;
}

const initialState: ProductState = {
  products: [], // [{id: 1, name: "Product 1", price: 100, qty: 1}, {id: 2, name: "Product 2", price: 200, qty 2},...]
};

export const getProduct = createAsyncThunk("product/getProduct", async (params: number, thunkAPI) => {
  const products = await axios.get("https://d18-mock-json-server-vercel-b8r6.vercel.app/products");
  return products?.data; // trả về là action.payload trong extraReducers
});

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const isExisted = state.products.find((product: any) => product.id === action.payload.id);
      if (isExisted) {
        return {
          ...state,
          // lặp qua tất cả các sản phẩm trong state.products và nếu sản phẩm có id trùng với id của action.payload thì cập nhật quantity của sản phẩm đó thành quantity của action.payload
          products: state.products.map((product: any) => (product.id === action.payload.id ? { ...product, quantity: product.quantity + action.payload.quantity } : product)),
        };
      } else {
        return {
          ...state,
          products: [...state.products, action.payload],
        };
      }
    },
    changeQuantity: (state, action) => {
      console.log("action.payload", action.payload);
      return {
        ...state,
        products: state.products.map((product: any) => (product.id === action.payload.id ? { ...product, quantity: product.quantity + action.payload.quantity } : product)),
      };
    },
  },
  extraReducers: (builder) => {
    // Add reducers for additional action types here, and handle loading state as needed
    builder.addCase(getProduct.fulfilled, (state, action) => {
      // Add user to the state array
      state.products = action.payload;
    });
  },
});

// Action creators are generated for each case reducer function
export const { addProduct, changeQuantity } = productSlice.actions;

export default productSlice.reducer;
