import { Home, Hourglass, CheckCircle2, Users, BarChart3 } from "lucide-react";

const stats = [
  {
    title: "Live Properties",
    value: 4,
    subtitle: "Currently on the market",
    icon: <Home size={20} />,
    iconBg: "bg-[#4D774E]",
  },
  {
    title: "Under Offer",
    value: 0,
    subtitle: "Awaiting completion",
    icon: <Hourglass size={20} />,
    iconBg: "bg-[#F1B24A]",
  },
  {
    title: "Sold",
    value: 1,
    subtitle: "Completed sales",
    icon: <CheckCircle2 size={20} />,
    iconBg: "bg-[#3E8E5B]",
  },
  {
    title: "Active Applicants",
    value: 6,
    subtitle: "Applicants marked as active",
    icon: <Users size={20} />,
    iconBg: "bg-[#2F6F73]",
  },
];

const topLiveProperties = [
  {
    ref: "PROP-3-1770203770",
    title: "10 Downing Street",
    city: "London",
    reserve: "60,000.00",
  },
  {
    ref: "PROP-1-1764857339",
    title: "Test",
    city: "Tokyo",
    reserve: "15,000.00",
  },
  {
    ref: "PROP-3-1768382939",
    title: "My House",
    city: "Poole",
    reserve: "500.00",
  },
  {
    ref: "PROP-3-1769159491",
    title: "One bedroom flat",
    city: "Bournemouth",
    reserve: "80.00",
  },
];

const Dashboard = () => {
  return (
    <section className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#4D774E]">
          Applicant Panel
        </p>
        <h2 className="mt-2 text-[34px] font-bold text-[#164A41]">
          Dashboard
        </h2>
      </div>

      {/* Stats */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.title}
            className="rounded-[22px] border border-[#D7E2D8] bg-white p-6 shadow-sm transition hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[14px] font-medium text-[#6B7280]">
                  {item.title}
                </p>

                <h3 className="mt-3 text-[36px] font-bold text-[#164A41]">
                  {item.value}
                </h3>

                <p className="mt-2 text-[13px] text-[#8B949E]">
                  {item.subtitle}
                </p>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-[14px] text-white ${item.iconBg}`}
              >
                {item.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-[24px] border border-[#D7E2D8] bg-white p-6 shadow-sm">
        <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#EAF3EA] text-[#164A41]">
              <BarChart3 size={18} />
            </div>

            <div>
              <h3 className="text-[24px] font-bold text-[#164A41]">
                Top Live Properties
              </h3>
              <p className="text-[14px] text-[#6B7280]">
                Sorted by reserve price
              </p>
            </div>
          </div>

          <p className="text-[13px] text-[#8B949E]">
            Applicant overview table
          </p>
        </div>

        <div className="overflow-hidden rounded-[16px] border border-[#E5ECE2]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-[#E5ECE2] bg-[#F7FAF7]">
                  <th className="px-5 py-4 text-left text-[12px] font-bold uppercase tracking-[0.08em] text-[#667085]">
                    Ref
                  </th>
                  <th className="px-5 py-4 text-left text-[12px] font-bold uppercase tracking-[0.08em] text-[#667085]">
                    Title
                  </th>
                  <th className="px-5 py-4 text-left text-[12px] font-bold uppercase tracking-[0.08em] text-[#667085]">
                    City
                  </th>
                  <th className="px-5 py-4 text-right text-[12px] font-bold uppercase tracking-[0.08em] text-[#667085]">
                    Reserve
                  </th>
                </tr>
              </thead>

              <tbody>
                {topLiveProperties.map((property, index) => (
                  <tr
                    key={property.ref}
                    className={`border-b border-[#E5ECE2] transition hover:bg-[#F9FCF9] ${
                      index === topLiveProperties.length - 1
                        ? "border-b-0"
                        : ""
                    }`}
                  >
                    <td className="px-5 py-4 text-[14px] text-[#475467]">
                      {property.ref}
                    </td>

                    <td className="px-5 py-4 text-[14px] font-semibold text-[#164A41]">
                      {property.title}
                    </td>

                    <td className="px-5 py-4 text-[14px] text-[#475467]">
                      {property.city}
                    </td>

                    <td className="px-5 py-4 text-right text-[14px] font-semibold text-[#1F2937]">
                      {property.reserve}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;