import { configureStore } from "@reduxjs/toolkit";
import { useReducer } from "react";

const store = configureStore({
  reducer: {
    users: userReducer,
  },
});

export default store;
