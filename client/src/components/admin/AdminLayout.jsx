import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-stone-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Topbar />

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}

export default AdminLayout;
