import { configureStore } from '@reduxjs/toolkit';
import carsReducer from './carsSlice';
import trucksReducer from './trucksSlice';

export const store = configureStore({
    reducer: {
        cars: carsReducer,
        trucks: trucksReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;