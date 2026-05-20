import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";

import userAuthReducer from "../features/userAuthSlice";
import menuReducer from "../features/menuSlice";
import deliveryReducer from "../features/deliverySlice";

// Custom storage (same as original)
const customStorage = {
  getItem: (key) => Promise.resolve(localStorage.getItem(key)),
  setItem: (key, value) => { localStorage.setItem(key, value); return Promise.resolve(); },
  removeItem: (key) => { localStorage.removeItem(key); return Promise.resolve(); },
};

const combinedReducers = combineReducers({
  userAuth: userAuthReducer,  // was: auth
  menu: menuReducer,          // was: foods
  delivery: deliveryReducer,  // was: orders
});

const persistSettings = {
  key: "root",
  storage: customStorage,
  whitelist: ["userAuth"],   // was: ["auth"]
};

const persistedRootReducer = persistReducer(persistSettings, combinedReducers);

export const rootStore = configureStore({
  reducer: persistedRootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
});

export const storePersistor = persistStore(rootStore);
