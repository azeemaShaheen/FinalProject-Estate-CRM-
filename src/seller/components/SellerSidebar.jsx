import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  UserSquare2,
  Building2,
  PlusCircle,
  LogOut,
  Home,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/seller/dashboard", icon: LayoutDashboard },
  { name: "Profile", path: "/seller/profile", icon: UserSquare2 },
  { name: "My Properties", path: "/seller/properties", icon: Building2 },
  { name: "Add New Property", path: "/seller/add-property", icon: PlusCircle },
];

const SellerSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <aside className="flex h-screen w-[285px] shrink-0 flex-col bg-[#164A41] text-white">
      <div className="border-b border-white/10 px-6 py-7">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1B24A] text-[#164A41]">
            <Home className="h-7 w-7" strokeWidth={2.4} />
          </div>

          <div>
            <h2 className="text-[20px] font-bold leading-none text-white">
              Hammer Seller
            </h2>
            <p className="mt-2 text-[13px] uppercase tracking-[0.18em] text-[#D7E6D8]">
              Real Estate CRM
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <nav className="space-y-3">
          {menuItems.slice(0, 2).map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl px-4 py-4 text-[16px] font-semibold transition ${
                    isActive
                      ? "bg-[#4D774E] text-white"
                      : "text-[#EAF4EE] hover:bg-white/8"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                        isActive
                          ? "bg-[#F1B24A] text-[#164A41]"
                          : "bg-white/10 text-white"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="my-6 border-t border-white/10" />

        <div>
          <p className="mb-4 px-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#CFE0D1]">
            Listing
          </p>

          <nav className="space-y-3">
            {menuItems.slice(2).map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-4 text-[16px] font-semibold transition ${
                      isActive
                        ? "bg-[#4D774E] text-white"
                        : "text-[#EAF4EE] hover:bg-white/8"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${
                          isActive
                            ? "bg-[#F1B24A] text-[#164A41]"
                            : "bg-white/10 text-white"
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <span>{item.name}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="mb-4 rounded-2xl bg-[#25584F] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F1B24A] text-[18px] font-bold text-[#164A41]">
              S
            </div>

            <div>
              <p className="text-[18px] font-bold leading-none text-white">
                Sheema
              </p>
              <p className="mt-2 text-[14px] text-[#D7E6D8]">Seller</p>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#F1B24A] px-5 py-4 text-[18px] font-bold text-[#164A41] transition hover:bg-[#dea13b]"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default SellerSidebar;