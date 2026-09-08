import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface ProductState {
  products: any;
}

const initialState: ProductState = {
  products: [], // [{id: 1, name: "Product 1", price: 100}, {id: 2, name: "Product 2", price: 200},...]
};

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addProduct: (state, action) => {
      console.log("action.payload", action.payload);
      const newProduct = [...state.products, action.payload]; // ...state.products là lấy tất cả các phần tử trong state.products
      state.products = newProduct;
      // return {
      //   ...state,
      //   products: newProduct,
      // };
    },
  },
});

// Action creators are generated for each case reducer function
export const { addProduct } = productSlice.actions;

export default productSlice.reducer;
