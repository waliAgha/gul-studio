import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Layers,
  Home,
  X,
} from "lucide-react";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
      isActive ? "bg-white text-black!" : "hover:bg-neutral-900"
    }`;

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 sm:w-72 bg-black text-white flex flex-col z-50 transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}
      >
        <div className="p-6 sm:p-8 border-b border-neutral-800 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-wide">
              Gul Studio
            </h1>

            <p className="text-xs sm:text-sm text-gray-400 mt-1 sm:mt-2">
              Admin Dashboard
            </p>
          </div>

          {/* Close button, mobile only */}
          <button onClick={closeSidebar} className="lg:hidden text-white">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 sm:p-6 space-y-2 overflow-y-auto">
          <NavLink
            to="/admin/dashboard"
            className={linkClass}
            onClick={closeSidebar}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/admin/homepage"
            className={linkClass}
            onClick={closeSidebar}
          >
            <Home size={20} />
            Homepage
          </NavLink>

          <NavLink
            to="/admin/products"
            className={linkClass}
            onClick={closeSidebar}
          >
            <Package size={20} />
            Products
          </NavLink>

          <NavLink
            to="/admin/categories"
            className={linkClass}
            onClick={closeSidebar}
          >
            <Layers size={20} />
            Categories
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={linkClass}
            onClick={closeSidebar}
          >
            <ShoppingBag size={20} />
            Orders
          </NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
