import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

const AdminLayout = () => {
  return (
    // ===== Layout Wrapper =====
    <div className="bg-[#F6F8F4]">
      <div className="flex min-h-screen">

        {/* ===== Sidebar ===== */}
        <AdminSidebar />

        {/* ===== Main Content ===== */}
        <main className="flex-1 min-w-0">

          {/* Header */}
          <AdminHeader />

          {/* Page Content */}
          <div className="px-6 pt-6 pb-10 xl:px-8">
            <div className="mx-auto w-full max-w-[1280px]">
              <Outlet />
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};

export default AdminLayout;