import { Home, BarChart3, Users, Handshake, Download } from "lucide-react";

const stats = [
  {
    title: "Total Properties",
    value: 5,
    icon: Home,
    color: "#356AE6",
  },
  {
    title: "Live Listings",
    value: 4,
    icon: BarChart3,
    color: "#16A34A",
  },
  {
    title: "Active Applicants",
    value: 6,
    icon: Users,
    color: "#F59E0B",
  },
  {
    title: "Total Matches",
    value: 3,
    icon: Handshake,
    color: "#06B6D4",
  },
];

const propertyRows = [
  {
    property: "10 Downing Street",
    city: "London",
    status: "Live",
    matches: 1,
  },
];

const applicantRows = [
  {
    applicant: "Jillian",
    email: "mail@example.com",
    matches: 1,
  },
];

const Reports = () => {
  const livePercent = 80;
  const soldPercent = 20;

  return (
    <div className="pb-8">
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
          Analytics
        </p>
        <h1 className="mt-1 text-[32px] font-bold leading-tight text-[#1F2937]">
          Reports & Analytics
        </h1>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-[24px] border border-[#E4EFE7] bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[14px] text-[#6B7280]">{item.title}</p>
                  <h3 className="mt-3 text-[36px] font-bold leading-none text-[#1F2937]">
                    {item.value}
                  </h3>
                </div>

                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                  style={{ backgroundColor: item.color }}
                >
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-6 shadow-sm">
          <h2 className="text-[18px] font-semibold text-[#1F2937]">
            Property Status
          </h2>

          <div className="mt-6 flex flex-col items-center justify-center">
            <div
              className="relative h-[170px] w-[170px] rounded-full"
              style={{
                background: `conic-gradient(#164A41 0% ${livePercent}%, #F1B24A ${livePercent}% 100%)`,
              }}
            >
              <div className="absolute left-1/2 top-1/2 h-[64px] w-[64px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm">
              <span className="flex items-center gap-2 text-[#1F2937]">
                <span className="h-3 w-3 rounded-full bg-[#164A41]" />
                Live ({livePercent}%)
              </span>
              <span className="flex items-center gap-2 text-[#1F2937]">
                <span className="h-3 w-3 rounded-full bg-[#F1B24A]" />
                Sold ({soldPercent}%)
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-6 shadow-sm">
          <h2 className="text-[18px] font-semibold text-[#1F2937]">
            Applicant Purpose
          </h2>

          <div className="mt-8 flex h-[220px] items-end justify-center gap-10">
            <div className="flex flex-col items-center gap-3">
              <div className="flex h-[150px] w-[74px] items-end rounded-t-[14px] bg-[#356AE6]">
                <div className="w-full rounded-t-[14px] bg-[#356AE6]" style={{ height: "100%" }} />
              </div>
              <span className="text-sm font-medium text-[#6B7280]">Buy</span>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="flex h-[150px] w-[74px] items-end rounded-t-[14px] bg-[#DDE7FF]">
                <div className="w-full rounded-t-[14px] bg-[#93B0F8]" style={{ height: "58%" }} />
              </div>
              <span className="text-sm font-medium text-[#6B7280]">Rent</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-[18px] font-semibold text-[#1F2937]">
            Top Properties
          </h2>

          <div className="overflow-hidden rounded-[18px] border border-[#E4EFE7]">
            <table className="w-full table-fixed border-collapse">
              <thead className="bg-[#F4F7F5]">
                <tr className="border-b border-[#E4EFE7]">
                  <th className="w-[48%] px-4 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                    Property
                  </th>
                  <th className="w-[22%] px-4 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                    City
                  </th>
                  <th className="w-[15%] px-4 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                    Status
                  </th>
                  <th className="w-[15%] px-4 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                    Matches
                  </th>
                </tr>
              </thead>

              <tbody>
                {propertyRows.map((row, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#E4EFE7] transition hover:bg-[#F9FBFA] last:border-b-0"
                  >
                    <td className="px-4 py-4 align-middle text-[15px] font-semibold text-[#1F2937]">
                      {row.property}
                    </td>
                    <td className="px-4 py-4 align-middle text-[15px] text-[#6B7280]">
                      {row.city}
                    </td>
                    <td className="px-4 py-4 align-middle">
                      <span className="inline-flex min-w-[58px] items-center justify-center rounded-full bg-[#DCFCE7] px-3 py-1 text-xs font-semibold text-[#166534]">
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-4 align-middle text-[15px] text-[#1F2937]">
                      {row.matches}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-[18px] font-semibold text-[#1F2937]">
            Top Applicants
          </h2>

          <div className="overflow-hidden rounded-[18px] border border-[#E4EFE7]">
            <table className="w-full table-fixed border-collapse">
              <thead className="bg-[#F4F7F5]">
                <tr className="border-b border-[#E4EFE7]">
                  <th className="w-[38%] px-4 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                    Applicant
                  </th>
                  <th className="w-[42%] px-4 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                    Email
                  </th>
                  <th className="w-[20%] px-4 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                    Matches
                  </th>
                </tr>
              </thead>

              <tbody>
                {applicantRows.map((row, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#E4EFE7] transition hover:bg-[#F9FBFA] last:border-b-0"
                  >
                    <td className="px-4 py-4 align-middle text-[15px] font-semibold text-[#1F2937]">
                      {row.applicant}
                    </td>
                    <td className="truncate px-4 py-4 align-middle text-[15px] text-[#6B7280]">
                      {row.email}
                    </td>
                    <td className="px-4 py-4 align-middle text-[15px] text-[#1F2937]">
                      {row.matches}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button className="flex h-10 items-center gap-2 rounded-xl bg-[#164A41] px-4 text-sm font-medium text-white transition hover:bg-[#123c35]">
              <Download size={14} />
              CSV
            </button>

            <button className="flex h-10 items-center rounded-xl border border-[#D9E6DC] bg-white px-4 text-sm font-medium text-[#1F2937] transition hover:bg-[#F4F7F5]">
              GDPR Export
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[24px] border border-[#E4EFE7] bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-[18px] font-semibold text-[#1F2937]">
          GDPR Overview
        </h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[18px] bg-[#F8FAF8] p-4">
            <p className="text-sm text-[#6B7280]">Total Users</p>
            <h3 className="mt-2 text-[30px] font-bold leading-none text-[#111827]">
              6
            </h3>
          </div>

          <div className="rounded-[18px] bg-[#F8FAF8] p-4">
            <p className="text-sm text-[#6B7280]">Applicants</p>
            <h3 className="mt-2 text-[30px] font-bold leading-none text-[#111827]">
              6
            </h3>
          </div>

          <div className="rounded-[18px] bg-[#F8FAF8] p-4">
            <p className="text-sm text-[#6B7280]">Last User</p>
            <h3 className="mt-2 text-[22px] font-semibold text-[#111827]">
              Mar 9
            </h3>
          </div>

          <div className="rounded-[18px] bg-[#F8FAF8] p-4">
            <p className="text-sm text-[#6B7280]">Last Applicant</p>
            <h3 className="mt-2 text-[22px] font-semibold text-[#111827]">
              Mar 9
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;