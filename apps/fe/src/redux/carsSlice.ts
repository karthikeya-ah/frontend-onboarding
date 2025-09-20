import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Car {
  name: string;
  model: string;
  year: number;
  brand: string;
  color: string;
}

const generateCar = (): Car => ({
  name: `Car-${Math.floor(Math.random() * 10000)}`,
  model: `Model-${Math.floor(Math.random() * 100)}`,
  year: 2000 + Math.floor(Math.random() * 23),
  brand: ['Toyota', 'Ford', 'BMW'][Math.floor(Math.random() * 3)],
  color: ['Red', 'Blue', 'Green'][Math.floor(Math.random() * 3)],
});

const initialState: Car[] = Array.from({ length: 10000 }, () => generateCar());

export const carsSlice = createSlice({
  name: 'cars',
  initialState,
  reducers: {
    addCar: (state, action: PayloadAction<Car>) => {
      state.push(action.payload);
    },
    removeCar: (state, action: PayloadAction<number>) => {
      state.splice(action.payload, 1);
    },
  },
});

export const { addCar, removeCar } = carsSlice.actions;
export default carsSlice.reducer;
