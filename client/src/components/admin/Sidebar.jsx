import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Layers,
  Home,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sticky top-0 h-screen w-72 bg-black text-white flex flex-col">
      <div className="p-8 border-b border-neutral-800">
        <h1 className="text-3xl font-semibold tracking-wide">Gul Studio</h1>

        <p className="text-sm text-gray-400 mt-2">Admin Dashboard</p>
      </div>

      <nav className="flex-1 p-6 space-y-2">
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive ? "bg-white text-black!" : "hover:bg-neutral-900"
            }`
          }
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/homepage"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive ? "bg-white text-black!" : "hover:bg-neutral-900"
            }`
          }
        >
          <Home size={20} />
          Homepage
        </NavLink>

        <NavLink
          to="/admin/products"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive ? "bg-white text-black!" : "hover:bg-neutral-900"
            }`
          }
        >
          <Package size={20} />
          Products
        </NavLink>

        <NavLink
          to="/admin/categories"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive ? "bg-white text-black!" : "hover:bg-neutral-900"
            }`
          }
        >
          <Layers size={20} />
          Categories
        </NavLink>

        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
              isActive ? "bg-white text-black!" : "hover:bg-neutral-900"
            }`
          }
        >
          <ShoppingBag size={20} />
          Orders
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;
