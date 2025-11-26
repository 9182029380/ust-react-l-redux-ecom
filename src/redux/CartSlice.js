import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        cartItems: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const exist = state.cartItems.find((p) => p.id === action.payload.id);
            if (exist) {
                exist.qty += 1;
            } else {
                state.cartItems.push({ ...action.payload, qty: 1 });
            }
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter((p) => p.id !== action.payload);
        },
        increaseQty: (state, action) => {
            const item = state.cartItems.find((p) => p.id === action.payload);
            item.qty++;
        },
        decreaseQty: (state, action) => {
            const item = state.cartItems.find((p) => p.id === action.payload);
            if (item.qty > 1) item.qty--;
        },
    },
});

export const { addToCart, removeFromCart, increaseQty, decreaseQty } = cartSlice.actions;
export default cartSlice.reducer;
