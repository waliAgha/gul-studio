import { createSlice } from "@reduxjs/toolkit";

const getCartKey = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return user ? `cart_${user.id}` : "guest_cart";
};

const loadCart = () => {
  const cart = localStorage.getItem(getCartKey());

  return cart ? JSON.parse(cart) : [];
};

const saveCart = (items) => {
  localStorage.setItem(getCartKey(), JSON.stringify(items));
};

const initialState = {
  items: loadCart(),
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      const { quantity = 1, ...product } = action.payload;

      const existing = state.items.find((item) => item.id === product.id);

      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
        });
      }

      saveCart(state.items);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);

      saveCart(state.items);
    },

    increaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);

      if (item) {
        item.quantity++;
      }

      saveCart(state.items);
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);

      if (!item) return;

      if (item.quantity > 1) {
        item.quantity--;
      } else {
        state.items = state.items.filter((p) => p.id !== action.payload);
      }

      saveCart(state.items);
    },

    clearCart: (state) => {
      state.items = [];

      saveCart([]);
    },
    reloadCart: (state) => {
      state.items = loadCart();
    },
    mergeGuestCart: (state) => {
      state.items = loadCart();

      const guestCart = JSON.parse(localStorage.getItem("guest_cart")) || [];

      guestCart.forEach((guestItem) => {
        const existing = state.items.find((item) => item.id === guestItem.id);

        if (existing) {
          existing.quantity += guestItem.quantity;
        } else {
          state.items.push(guestItem);
        }
      });

      saveCart(state.items);

      localStorage.removeItem("guest_cart");
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
  reloadCart,
  mergeGuestCart,
} = cartSlice.actions;

export default cartSlice.reducer;
