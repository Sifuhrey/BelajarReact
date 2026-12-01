import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type VehicleFiltersState = {
    country: string;
    type: string;
};

const initialState: VehicleFiltersState = {
    country: sessionStorage.getItem("vehicle-country") ?? "usa",
    type: sessionStorage.getItem("vehicle-type") ?? "light_tank",
};

const vehicleSlice = createSlice({
    name: "vehicle",
    initialState,
    reducers: {
        setCountry(state, action: PayloadAction<string>) {
            state.country = action.payload;
            sessionStorage.setItem("vehicle-country", action.payload);
        },
        setType(state, action: PayloadAction<string>) {
            state.type = action.payload;
            sessionStorage.setItem("vehicle-type", action.payload);
        },
    },
});

export const { setCountry, setType } = vehicleSlice.actions;
export default vehicleSlice.reducer;