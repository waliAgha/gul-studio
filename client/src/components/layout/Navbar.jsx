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
  FiMenu,
  FiX,
} from "react-icons/fi";

import SearchBar from "../search/SearchBar";

import { logout } from "../../redux/slices/authSlice";

function Navbar() {
  const dispatch = useDispatch();

  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
    setMobileMenuOpen(false);
  };

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden text-2xl"
              aria-label="Open menu"
            >
              <FiMenu />
            </button>

            <Link to="/" className="group">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-light tracking-[0.2em] sm:tracking-[0.35em] group-hover:text-[#D6C6A8] transition">
                GUL STUDIO
              </h1>

              <p className="hidden sm:block text-[10px] uppercase tracking-[0.45em] text-gray-500 mt-1">
                Timeless Elegance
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

            <div className="flex items-center gap-4 sm:gap-7">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="text-lg sm:text-xl hover:text-[#D6C6A8] transition"
              >
                <FiSearch />
              </button>

              {/* User - hide name on small screens */}
              {!user ? (
                <Link
                  to="/login"
                  className="text-lg sm:text-xl hover:text-[#D6C6A8] transition"
                >
                  <FiUser />
                </Link>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-2 hover:text-[#D6C6A8] transition"
                  >
                    <FiUser className="text-lg sm:text-xl" />

                    <div className="hidden sm:flex items-center gap-2">
                      <span>{user.name}</span>

                      {user.role === "admin" && (
                        <span className="text-xs bg-black text-white px-2 py-1 rounded">
                          ADMIN
                        </span>
                      )}
                    </div>
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-3 w-48 bg-white shadow-xl border rounded-lg overflow-hidden z-50">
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
                className="relative text-lg sm:text-xl hover:text-red-500 transition"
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
                className="relative text-lg sm:text-xl hover:text-[#D6C6A8] transition"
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

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer */}
          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-xl p-6">
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl mb-10"
              aria-label="Close menu"
            >
              <FiX />
            </button>

            <nav className="flex flex-col gap-6 uppercase tracking-[0.18em] text-sm">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#D6C6A8] transition"
              >
                Home
              </Link>

              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#D6C6A8] transition"
              >
                Shop
              </Link>

              {!user && (
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-[#D6C6A8] transition"
                >
                  Login
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}

      <SearchBar open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

export default Navbar;
