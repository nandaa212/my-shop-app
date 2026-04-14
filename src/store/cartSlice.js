import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',                    // (1) Nama slice
  initialState: {
    items: [],
    total: 0,                      // (2) Nilai awal total
  },
  reducers: {
    addItem: (state, action) => {
      // (3) Push item baru ke state.items
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      // (4) Tambahkan harga ke total
      state.total += action.payload.price;
    },
    removeItem: (state, action) => {
      // (5) Filter items - hapus item dengan id dari action.payload
      const item = state.items.find(item => item.id === action.payload);
      if (item) {
        state.total -= item.price * item.quantity;
      }
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart: (state) => {
      // (6) Reset state ke kondisi awal
      state.items = [];
      state.total = 0;
    },
  },
});

// (7) Export actions
export const { addItem, removeItem, clearCart } = cartSlice.actions;

// (8) Export reducer
export default cartSlice.reducer;