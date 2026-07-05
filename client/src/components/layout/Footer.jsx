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
    <footer className="bg-[#111] text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-10 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <h2 className="text-2xl sm:text-3xl text-white tracking-[0.2em] sm:tracking-[0.25em] mb-4">
              {BRAND.name}
            </h2>

            <p className="leading-7 text-gray-400 max-w-sm mx-auto sm:mx-0">
              Luxury Pakistani ready-to-wear crafted with timeless elegance,
              premium fabrics, and effortless sophistication.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-left">
            <h3 className="text-white text-lg mb-4 font-medium">Quick Links</h3>

            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="hover:text-white transition duration-200"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="hover:text-white transition duration-200"
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/wishlist"
                  className="hover:text-white transition duration-200"
                >
                  Wishlist
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="hover:text-white transition duration-200"
                >
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="text-center sm:text-left">
            <h3 className="text-white text-lg mb-4 font-medium">
              Customer Care
            </h3>

            <ul className="space-y-2">
              <li className="hover:text-white transition cursor-pointer">
                Shipping Policy
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Returns & Exchanges
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Privacy Policy
              </li>

              <li className="hover:text-white transition cursor-pointer">
                Terms & Conditions
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="text-center sm:text-left">
            <h3 className="text-white text-lg mb-4 font-medium">Contact</h3>

            <div className="space-y-4">
              <div className="flex items-start justify-center sm:justify-start gap-3">
                <FiMail className="mt-1 shrink-0" />
                <span className="break-all">{BRAND.email}</span>
              </div>

              <div className="flex items-start justify-center sm:justify-start gap-3">
                <FiPhone className="mt-1 shrink-0" />
                <span>{BRAND.whatsapp}</span>
              </div>

              <div className="flex items-start justify-center sm:justify-start gap-3">
                <FiMapPin className="mt-1 shrink-0" />
                <span className="leading-6">{BRAND.address}</span>
              </div>
            </div>

            <div className="flex justify-center sm:justify-start gap-5 mt-8">
              <a
                href="#"
                aria-label="Facebook"
                className="hover:text-white transition duration-200"
              >
                <FiFacebook size={22} />
              </a>

              <a
                href="https://www.instagram.com/gul_studio__/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-white transition duration-200"
              >
                <FiInstagram size={22} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 mt-10 sm:mt-14 pt-6 sm:pt-8 flex flex-col md:flex-row justify-between items-center text-center gap-3">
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
