import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../../features/redux-counter/counterSlice'
import vehicleReducer from '../../features/vehicle/vehicleSlice'
import { heroesApi } from '../../features/hero/HeroApi'
import heroReducer from '../../features/hero/HeroSlicer'

export const store = configureStore({
    reducer: {
        counter: counterReducer,
        vehicle: vehicleReducer,
        hero: heroReducer,
        [heroesApi.reducerPath]: heroesApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(heroesApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store
