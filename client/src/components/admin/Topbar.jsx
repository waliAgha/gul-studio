import { Search, Bell, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Topbar() {
  const navigate = useNavigate();

  const admin = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <header className="h-20 bg-white border-b flex items-center justify-between px-8">
      <div className="relative w-96">
        <Search className="absolute left-3 top-3 text-gray-400" size={18} />

        <input
          placeholder="Search..."
          className="w-full rounded-lg border pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      <div className="flex items-center gap-6">
        <Bell className="cursor-pointer" />

        <div className="text-right">
          <p className="font-semibold">{admin?.name}</p>

          <p className="text-sm text-gray-500">Administrator</p>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-600 hover:text-red-700"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </header>
  );
}

export default Topbar;
