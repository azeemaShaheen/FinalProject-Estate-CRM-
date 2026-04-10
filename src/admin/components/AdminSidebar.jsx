import { NavLink, useNavigate } from "react-router-dom";
import {LayoutDashboard, Building2,Users, UserRound, Megaphone, BarChart3, Database, Activity, Shield, KeyRound, LogOut,} from "lucide-react";

// ===== Menu Items =====
const menuItems = [
  { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
  { name: "Properties", path: "/admin/properties", icon: Building2 },
  { name: "Sellers", path: "/admin/sellers", icon: Users },
  { name: "Applicant Requests", path: "/admin/applicants", icon: UserRound },
  { name: "Applicant Broadcast", path: "/admin/applicant-broadcast", icon: Megaphone },
  { name: "Reports", path: "/admin/reports", icon: BarChart3 },
  { name: "Data Tools (CSV & Backup)", path: "/admin/data-tools", icon: Database },
  { name: "User Activity", path: "/admin/activity", icon: Activity },
];

const accessItems = [
  { name: "User Roles", path: "/admin/user-roles", icon: Shield },
  { name: "Permissions", path: "/admin/permissions", icon: KeyRound },
];

// ===== Sidebar =====
const AdminSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ===== Link Style =====
  const getLinkClass = (isActive) =>
    `group flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium transition ${
      isActive
        ? "bg-[#4D774E] text-white shadow-sm"
        : "text-[#E7F0E8] hover:bg-white/10 hover:text-white"
    }`;

  const getIconClass = (isActive) =>
    `flex h-9 w-9 items-center justify-center rounded-xl ${
      isActive
        ? "bg-[#F1B24A] text-[#164A41]"
        : "bg-white/10 text-[#DCE9DE]"
    }`;

  return (
    <aside className="sticky top-0 h-screen w-[290px] shrink-0 border-r border-[#D7E2D8] bg-[#164A41] text-white">
      <div className="flex h-full flex-col">

        {/* ===== Logo ===== */}
        <div className="border-b border-white/10 px-6 py-7 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1B24A] text-[18px] font-bold text-[#164A41]">
            H
          </div>
          <div>
            <h1 className="text-[20px] font-bold text-white">Hammer Admin</h1>
            <p className="text-[12px] uppercase text-[#BFD3C1]">
              Real Estate CRM
            </p>
          </div>
        </div>

        {/* ===== Menu ===== */}
        <div className="flex-1 overflow-y-auto px-4 py-5">
          <nav className="space-y-6">

            {/* Main Links */}
            <div className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink key={item.name} to={item.path} className={({ isActive }) => getLinkClass(isActive)}>
                    {({ isActive }) => (
                      <>
                        <div className={getIconClass(isActive)}>
                          <Icon size={17} />
                        </div>
                        <span>{item.name}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>

            {/* Access Control */}
            <div>
              <p className="mb-3 text-[12px] font-semibold uppercase text-[#AFC7B2]">
                Access Control
              </p>

              <div className="space-y-2">
                {accessItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink key={item.name} to={item.path} className={({ isActive }) => getLinkClass(isActive)}>
                      {({ isActive }) => (
                        <>
                          <div className={getIconClass(isActive)}>
                            <Icon size={17} />
                          </div>
                          <span>{item.name}</span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>

          </nav>
        </div>

        {/* ===== Bottom Section ===== */}
        <div className="border-t border-white/10 px-4 py-5">

          {/* User Card */}
          <div className="mb-4 flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F1B24A] text-[#164A41] font-bold">
              A
            </div>
            <div>
              <p className="font-semibold text-white">Azeema</p>
              <p className="text-[13px] text-[#BFD3C1]">Administrator</p>
            </div>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F1B24A] px-4 py-3 font-semibold text-[#164A41] hover:bg-[#e4a53c]"
          >
            <LogOut size={17} />
            Logout
          </button>

        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;