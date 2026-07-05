import {
  FiFacebook,
  FiInstagram,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { Link } from "react-router-dom";
import { BRAND } from "../../constants/brand";

function Footer() {
  return (
    <footer className="bg-[#111] text-gray-300 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}

          <div>
            <h2 className="text-3xl text-white tracking-[0.25em] mb-5">
              {BRAND.name}
            </h2>

            <p className="leading-7 text-gray-400">
              Luxury Pakistani ready-to-wear crafted with timeless elegance,
              premium fabrics, and effortless sophistication.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-white text-lg mb-5 font-medium">Quick Links</h3>

            <ul className="space-y-3">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/shop" className="hover:text-white transition">
                  Shop
                </Link>
              </li>

              <li>
                <Link to="/wishlist" className="hover:text-white transition">
                  Wishlist
                </Link>
              </li>

              <li>
                <Link to="/cart" className="hover:text-white transition">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}

          <div>
            <h3 className="text-white text-lg mb-5 font-medium">
              Customer Care
            </h3>

            <ul className="space-y-3">
              <li>Shipping Policy</li>

              <li>Returns & Exchanges</li>

              <li>Privacy Policy</li>

              <li>Terms & Conditions</li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-white text-lg mb-5 font-medium">Contact</h3>

            <div className="space-y-4">
              <div className="flex gap-3">
                <FiMail className="mt-1 shrink-0" />
                <span>{BRAND.email}</span>
              </div>

              <div className="flex gap-3">
                <FiPhone className="mt-1 shrink-0" />
                <span>{BRAND.whatsapp}</span>
              </div>

              <div className="flex gap-3">
                <FiMapPin className="mt-1 shrink-0" />
                <span>{BRAND.address}</span>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <a href="#">
                <FiFacebook size={22} className="hover:text-white transition" />
              </a>

              <a href="https://www.instagram.com/gul_studio__/">
                <FiInstagram
                  size={22}
                  className="hover:text-white transition"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>

          <p className="text-sm text-gray-500">
            Designed with ❤️ for modern Pakistani fashion.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
