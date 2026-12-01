import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../../features/redux-counter/counterSlice";
import vehicleReducer from "../../features/vehicle/vehicleSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    vehicle: vehicleReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;