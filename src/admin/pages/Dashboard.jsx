import { Users, Building2, Handshake, UserRound, ShieldCheck, PieChart, Download, Sparkles} from "lucide-react";
import StatCard from "../components/StatCard";
import AdminToolCard from "../components/AdminToolCard";
import RecentActivityItem from "../components/RecentActivityItem";

const Dashboard = () => {
  const stats = [
    {
      title: "Total Users",
      value: 6,
      icon: <Users size={22} />,
      iconBg: "#164A41",
    },
    {
      title: "All Properties",
      value: 5,
      icon: <Building2 size={22} />,
      iconBg: "#4D774E",
    },
    {
      title: "Active Matches",
      value: 3,
      icon: <Handshake size={22} />,
      iconBg: "#F1B24A",
    },
    {
      title: "Team Members",
      value: 1,
      icon: <UserRound size={22} />,
      iconBg: "#7AA874",
    },
  ];

  const tools = [
    {
      title: "Manage Roles",
      description: "Assign roles and permissions",
      icon: <ShieldCheck size={22} />,
    },
    {
      title: "Reports",
      description: "View system analytics",
      icon: <PieChart size={22} />,
    },
    {
      title: "GDPR Export",
      description: "Handle data export requests",
      icon: <Download size={22} />,
    },
  ];

  const activities = [
    {
      initial: "J",
      name: "Junaid",
      role: "Seller",
      roleBg: "#4D774E",
      text: "Matched with property: House E220000",
      time: "Nov 29, 2025 6:16 PM",
    },
    {
      initial: "A",
      name: "Ali Hamza",
      role: "Manager",
      roleBg: "#F1B24A",
      text: "Matched with property: House E220000",
      time: "Nov 29, 2025 6:16 PM",
    },
  ];

  return (
    <div className="pb-8">
      <div className="mb-8">
        <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
          Dashboard Overview
        </p>
        <h1 className="mt-1 text-[32px] font-bold leading-tight text-[#1F2937]">
          Admin Dashboard
        </h1>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            icon={item.icon}
            iconBg={item.iconBg}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.45fr_1fr]">
        <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F3EC] text-[#164A41]">
              <Sparkles size={20} />
            </div>

            <div>
              <h2 className="text-[22px] font-semibold text-[#1F2937]">
                Admin Tools
              </h2>
              <p className="text-[14px] text-[#6B7280]">
                Quick access to core admin actions
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {tools.map((tool) => (
              <AdminToolCard
                key={tool.title}
                title={tool.title}
                description={tool.description}
                icon={tool.icon}
              />
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4E5] text-[#F1B24A]">
              <RotateActivityIcon />
            </div>

            <div>
              <h2 className="text-[22px] font-semibold text-[#1F2937]">
                Recent Activity
              </h2>
              <p className="text-[14px] text-[#6B7280]">
                Latest actions from users and team members
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {activities.map((activity, index) => (
              <RecentActivityItem
                key={index}
                initial={activity.initial}
                name={activity.name}
                role={activity.role}
                roleBg={activity.roleBg}
                text={activity.text}
                time={activity.time}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const RotateActivityIcon = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      className="text-[#164A41]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 4V10H10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 20V14H14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 10C19.577 8.804 18.8464 7.7402 17.8843 6.91566C16.9222 6.09113 15.7647 5.52808 14.5237 5.28093C13.2828 5.03378 11.9997 5.1109 10.7965 5.50502C9.59323 5.89914 8.51768 6.59717 7.668 7.528"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4 14C4.42301 15.196 5.15362 16.2598 6.11572 17.0843C7.07782 17.9089 8.23528 18.4719 9.47626 18.7191C10.7172 18.9662 12.0003 18.8891 13.2035 18.495C14.4068 18.1009 15.4823 17.4028 16.332 16.472"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Dashboard;