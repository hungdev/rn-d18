import React from "react";
import { PersistGate } from "redux-persist/integration/react";
import AppNavigator from "./AppNavigator";
import { store } from "./store/store";
import { Provider } from "react-redux";
import { persistor } from "./store/store";

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AppNavigator />
      </PersistGate>
    </Provider>
  );
}
