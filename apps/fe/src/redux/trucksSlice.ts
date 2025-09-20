import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Permit {
    permit_no: string;
    state: string;
}

export interface Truck {
    name: string;
    model: string;
    year: number;
    brand: string;
    permits?: Permit[];
}

const generateTruck = (): Truck => ({
    name: `Truck-${Math.floor(Math.random() * 10000)}`,
    model: `Model-${Math.floor(Math.random() * 100)}`,
    year: 2000 + Math.floor(Math.random() * 23),
    brand: ['Volvo', 'Scania', 'Ford'][Math.floor(Math.random() * 3)],
    permits: Array.from({ length: 2 + Math.floor(Math.random() * 3) }, (_, i) => ({
        permit_no: `${Math.floor(Math.random() * 10000)}`,
        state: ['NY', 'CA', 'TX', 'FL'][i % 4],
    })),
});

const initialState: Truck[] = Array.from({ length: 5000 }, () => generateTruck());

export const trucksSlice = createSlice({
    name: 'trucks',
    initialState,
    reducers: {
        addTruck: (state, action: PayloadAction<Truck>) => {
            state.push(action.payload);
        },
        removeTruck: (state, action: PayloadAction<number>) => {
            state.splice(action.payload, 1);
        },
    },
});

export const { addTruck, removeTruck } = trucksSlice.actions;
export default trucksSlice.reducer;
