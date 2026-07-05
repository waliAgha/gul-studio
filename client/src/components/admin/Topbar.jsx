import { Search, Bell, LogOut, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Topbar({ setSidebarOpen }) {
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <header className="h-16 sm:h-20 bg-white border-b flex items-center justify-between px-4 sm:px-8 gap-3">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {/* Hamburger, mobile/tablet only */}
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-gray-700 shrink-0"
        >
          <Menu size={24} />
        </button>

        <div className="relative w-full max-w-96 hidden sm:block">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />

          <input
            placeholder="Search..."
            className="w-full rounded-lg border pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-black text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-6 shrink-0">
        {/* Search icon only, mobile */}
        <button className="sm:hidden text-gray-700">
          <Search size={20} />
        </button>

        <Bell className="cursor-pointer hidden sm:block" size={20} />

        <div className="text-right hidden md:block">
          <p className="font-semibold text-sm sm:text-base">{admin?.name}</p>

          <p className="text-xs sm:text-sm text-gray-500">Administrator</p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 sm:gap-2 text-red-600 hover:text-red-700 text-sm sm:text-base"
        >
          <LogOut size={18} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;
