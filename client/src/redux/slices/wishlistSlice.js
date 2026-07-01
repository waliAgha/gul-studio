import { createSlice } from "@reduxjs/toolkit";

const getWishlistKey = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return user ? `wishlist_${user.id}` : "guest_wishlist";
};

const loadWishlist = () => {
  const wishlist = localStorage.getItem(getWishlistKey());

  return wishlist ? JSON.parse(wishlist) : [];
};

const saveWishlist = (items) => {
  localStorage.setItem(getWishlistKey(), JSON.stringify(items));
};
const initialState = {
  items: loadWishlist(),
};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {
    toggleWishlist: (state, action) => {
      const existing = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existing) {
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id,
        );
      } else {
        state.items.push(action.payload);
      }

      saveWishlist(state.items);
    },

    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);

      saveWishlist(state.items);
    },

    clearWishlist: (state) => {
      state.items = [];

      saveWishlist([]);
    },
    reloadWishlist: (state) => {
      state.items = loadWishlist();
    },
    mergeGuestWishlist: (state) => {
      const guestWishlist =
        JSON.parse(localStorage.getItem("guest_wishlist")) || [];

      guestWishlist.forEach((guestItem) => {
        const exists = state.items.find((item) => item.id === guestItem.id);

        if (!exists) {
          state.items.push(guestItem);
        }
      });

      saveWishlist(state.items);

      localStorage.removeItem("guest_wishlist");
    },
  },
});

export const {
  toggleWishlist,
  removeFromWishlist,
  clearWishlist,
  reloadWishlist,
  mergeGuestWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
