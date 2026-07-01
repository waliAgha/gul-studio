import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";

import AnnouncementBar from "./AnnouncementBar";

import { reloadCart } from "../../redux/slices/cartSlice";
import { reloadWishlist } from "../../redux/slices/wishlistSlice";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiLogOut,
} from "react-icons/fi";

import SearchBar from "../search/SearchBar";

import { logout } from "../../redux/slices/authSlice";

function Navbar() {
  const dispatch = useDispatch();

  const [searchOpen, setSearchOpen] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);

  const cartItems = useSelector((state) => state.cart.items);

  const wishlistItems = useSelector((state) => state.wishlist.items);

  const user = useSelector((state) => state.auth.user);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const wishlistCount = wishlistItems.length;

  const handleLogout = () => {
    dispatch(logout());

    dispatch(reloadCart());
    dispatch(reloadWishlist());

    setProfileOpen(false);
  };

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="group">
              <h1 className="text-3xl font-light tracking-[0.35em] group-hover:text-[#D6C6A8] transition">
                GUL STUDIO
              </h1>

              <p className="text-[10px] uppercase tracking-[0.45em] text-gray-500 mt-1">
                Luxury Ready-To-Wear
              </p>
            </Link>

            <nav className="hidden md:flex items-center gap-10 uppercase tracking-[0.18em] text-sm">
              <Link to="/" className="hover:text-[#D6C6A8] transition">
                Home
              </Link>

              <Link to="/shop" className="hover:text-[#D6C6A8] transition">
                Shop
              </Link>
            </nav>

            <div className="flex items-center gap-7">
              {/* Search */}

              <button
                onClick={() => setSearchOpen(true)}
                className="text-xl hover:text-[#D6C6A8] transition"
              >
                <FiSearch />
              </button>

              {/* User */}

              {!user ? (
                <Link
                  to="/login"
                  className="text-xl hover:text-[#D6C6A8] transition"
                >
                  <FiUser />
                </Link>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 hover:text-[#D6C6A8] transition"
                  >
                    <FiUser />

                    <div className="flex items-center gap-2">
                      <span>{user.name}</span>

                      {user.role === "admin" && (
                        <span className="text-xs bg-black text-white px-2 py-1 rounded">
                          ADMIN
                        </span>
                      )}
                    </div>
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-3 w-48 bg-white shadow-xl border rounded-lg overflow-hidden">
                      {user?.role === "admin" ? (
                        <>
                          <Link
                            to="/admin/dashboard"
                            className="block px-6 py-3 hover:bg-gray-100"
                            onClick={() => setProfileOpen(false)}
                          >
                            Dashboard
                          </Link>

                          <Link
                            to="/profile"
                            className="block px-6 py-3 hover:bg-gray-100"
                            onClick={() => setProfileOpen(false)}
                          >
                            Profile
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link
                            to="/profile"
                            className="block px-6 py-3 hover:bg-gray-100"
                            onClick={() => setProfileOpen(false)}
                          >
                            Profile
                          </Link>

                          <Link
                            to="/orders"
                            className="block px-6 py-3 hover:bg-gray-100"
                            onClick={() => setProfileOpen(false)}
                          >
                            My Orders
                          </Link>
                        </>
                      )}

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-6 py-3 hover:bg-gray-100"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Wishlist */}

              <Link
                to="/wishlist"
                className="relative text-xl hover:text-red-500 transition"
              >
                <FiHeart />

                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#D6C6A8] rounded-full w-5 h-5 text-[10px] flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}

              <Link
                to="/cart"
                className="relative text-xl hover:text-[#D6C6A8] transition"
              >
                <FiShoppingBag />

                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#D6C6A8] rounded-full w-5 h-5 text-[10px] flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      <SearchBar open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export default Navbar;
