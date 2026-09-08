import React from "react";
import AppNavigator from "./AppNavigator";
import { store } from "./store/store";
import { Provider } from "react-redux";

export default function App() {
  return (
    <Provider store={store}>
      <AppNavigator />
    </Provider>
  );
}
