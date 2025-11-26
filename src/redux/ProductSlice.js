import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch Products
export const fetchProducts = createAsyncThunk("products/fetch", async () => {
    const res = await axios.get("https://dummyjson.com/products?limit=100");
    return res.data.products;
});

const productSlice = createSlice({
    name: "products",
    initialState: {
        items: [],
        loading: false,
    },
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.items = action.payload;
            state.loading = false;
        });
        builder.addCase(fetchProducts.rejected, (state) => {
            state.loading = false;
        });
    },
});

export default productSlice.reducer;
