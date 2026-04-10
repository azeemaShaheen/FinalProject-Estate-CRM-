import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Users,
  UserRound,
  PieChart,
  Database,
  IdCard,
  Building2Icon,
  PlusCircle,
  LogOut,
} from "lucide-react";

const mainMenuItems = [
  { name: "Dashboard", path: "/applicant/dashboard", icon: LayoutDashboard },
  { name: "Properties", path: "/applicant/properties", icon: Building2 },
  { name: "Sellers", path: "/applicant/sellers", icon: Users },
  {
    name: "Applicant Requests",
    path: "/applicant/applications",
    icon: UserRound,
  },
  { name: "Reports", path: "/applicant/reports", icon: PieChart },
  {
    name: "Data Tools (CSV & Backup)",
    path: "/applicant/data-tools",
    icon: Database,
  },
];

const profileMenuItems = [
  { name: "Profile", path: "/applicant/profile", icon: IdCard },
];

const listingMenuItems = [
  {
    name: "My Properties",
    path: "/applicant/my-properties",
    icon: Building2Icon,
  },
  {
    name: "Add New Property",
    path: "/applicant/add-property",
    icon: PlusCircle,
  },
];

const linkBase =
  "group flex items-center gap-3 rounded-2xl px-4 py-3 text-[15px] font-medium transition-all duration-200";

const ApplicantSidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <aside className="sticky top-0 h-screen w-[290px] shrink-0 border-r border-[#D7E2D8] bg-[#164A41] text-white shadow-[8px_0_30px_rgba(0,0,0,0.06)]">
      <div className="flex h-full flex-col overflow-hidden">
        <div className="border-b border-white/10 px-6 py-7">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1B24A] text-[18px] font-bold text-[#164A41] shadow-sm">
              H
            </div>

            <div>
              <h1 className="text-[20px] font-bold tracking-[-0.02em] text-white">
                Hammer Applicant
              </h1>
              <p className="mt-1 text-[12px] uppercase tracking-[0.14em] text-[#BFD3C1]">
                Real Estate CRM
              </p>
            </div>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
          <nav>
            <div className="space-y-1.5">
              {mainMenuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    className={({ isActive }) =>
                      `${linkBase} ${
                        isActive
                          ? "bg-[#4D774E] text-white shadow-sm"
                          : "text-[#E7F0E8] hover:bg-white/8 hover:text-white"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                            isActive
                              ? "bg-[#F1B24A] text-[#164A41]"
                              : "bg-white/8 text-[#DCE9DE] group-hover:bg-white/12"
                          }`}
                        >
                          <Icon size={17} />
                        </div>
                        <span className="leading-none">{item.name}</span>
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="mb-3 px-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#AFC7B2]">
                Profile
              </p>

              <div className="space-y-1.5">
                {profileMenuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      className={({ isActive }) =>
                        `${linkBase} ${
                          isActive
                            ? "bg-[#4D774E] text-white shadow-sm"
                            : "text-[#E7F0E8] hover:bg-white/8 hover:text-white"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                              isActive
                                ? "bg-[#F1B24A] text-[#164A41]"
                                : "bg-white/8 text-[#DCE9DE] group-hover:bg-white/12"
                            }`}
                          >
                            <Icon size={17} />
                          </div>
                          <span className="leading-none">{item.name}</span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 border-t border-white/10 pt-5">
              <p className="mb-3 px-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#AFC7B2]">
                Listing
              </p>

              <div className="space-y-1.5">
                {listingMenuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      className={({ isActive }) =>
                        `${linkBase} ${
                          isActive
                            ? "bg-[#4D774E] text-white shadow-sm"
                            : "text-[#E7F0E8] hover:bg-white/8 hover:text-white"
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                              isActive
                                ? "bg-[#F1B24A] text-[#164A41]"
                                : "bg-white/8 text-[#DCE9DE] group-hover:bg-white/12"
                            }`}
                          >
                            <Icon size={17} />
                          </div>
                          <span className="leading-none">{item.name}</span>
                        </>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          </nav>
        </div>

        <div className="border-t border-white/10 px-4 py-5">
          <div className="mb-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F1B24A] text-[16px] font-bold text-[#164A41]">
                K
              </div>

              <div>
                <p className="text-[15px] font-semibold text-white">Kashaf</p>
                <p className="mt-1 text-[13px] text-[#BFD3C1]">Applicant</p>
              </div>
            </div>
          </div>

          <button
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F1B24A] px-4 py-3.5 text-[16px] font-semibold text-[#164A41] transition hover:bg-[#e4a53c]"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export default ApplicantSidebar;