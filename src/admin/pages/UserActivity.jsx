import { useState } from "react";
import { RotateCcw, Filter, Eraser } from "lucide-react";

const sampleLogs = [];

const roles = ["All Roles", "Admin", "Buyer", "Guest", "Manager", "Seller"];

const UserActivity = () => {
  const [selectedRole, setSelectedRole] = useState("All Roles");
  const [emailFilter, setEmailFilter] = useState("");

  const handleReset = () => {
    setSelectedRole("All Roles");
    setEmailFilter("");
  };

  return (
    <div className="pb-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
            Activity Logs
          </p>
          <h1 className="mt-1 text-[32px] font-bold leading-tight text-[#1F2937]">
            User Activity
          </h1>
        </div>

        <button
          onClick={handleReset}
          className="flex h-[46px] items-center gap-2 rounded-xl border border-[#D9E6DC] bg-white px-4 text-sm font-medium text-[#1F2937] transition hover:bg-[#F4F7F5]"
        >
          <RotateCcw size={14} />
          Reset
        </button>
      </div>

      <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-6 shadow-sm">
        <div className="mb-5">
          <p className="text-sm text-[#6B7280]">
            Track user actions and system events
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.1fr_1.1fr_1fr_1fr]">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#6B7280]">
              Role
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#D9E6DC] bg-white px-3 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41]"
            >
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#6B7280]">
              User Email
            </label>
            <input
              type="text"
              value={emailFilter}
              onChange={(e) => setEmailFilter(e.target.value)}
              placeholder="Filter by email"
              className="h-11 w-full rounded-xl border border-[#D9E6DC] bg-white px-3 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41]"
            />
          </div>

          <div className="flex items-end">
            <button className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#164A41] text-sm font-medium text-white transition hover:bg-[#123c35]">
              <Filter size={14} />
              Apply
            </button>
          </div>

          <div className="flex items-end">
            <button
              onClick={handleReset}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#D9E6DC] bg-white text-sm font-medium text-[#1F2937] transition hover:bg-[#F4F7F5]"
            >
              <Eraser size={14} />
              Clear
            </button>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[20px] border border-[#E4EFE7]">
          <table className="w-full table-fixed border-collapse">
            <thead className="bg-[#F4F7F5]">
              <tr className="border-b border-[#E4EFE7]">
                <th className="w-[24%] px-5 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                  Email
                </th>
                <th className="w-[14%] px-5 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                  Action
                </th>
                <th className="w-[14%] px-5 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                  Entity
                </th>
                <th className="w-[24%] px-5 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                  Description
                </th>
                <th className="w-[12%] px-5 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                  IP
                </th>
                <th className="w-[12%] px-5 py-4 text-left text-[13px] font-semibold text-[#6B7280]">
                  Meta
                </th>
              </tr>
            </thead>

            <tbody>
              {sampleLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-5 py-16 text-center text-[15px] text-[#9CA3AF]"
                  >
                    No activity found
                  </td>
                </tr>
              ) : (
                sampleLogs.map((log, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#E4EFE7] transition hover:bg-[#F9FBFA] last:border-b-0"
                  >
                    <td className="truncate px-5 py-4 align-middle text-[15px] text-[#1F2937]">
                      {log.email}
                    </td>
                    <td className="px-5 py-4 align-middle text-[15px] text-[#1F2937]">
                      {log.action}
                    </td>
                    <td className="px-5 py-4 align-middle text-[15px] text-[#1F2937]">
                      {log.entity}
                    </td>
                    <td className="truncate px-5 py-4 align-middle text-[15px] text-[#6B7280]">
                      {log.description}
                    </td>
                    <td className="px-5 py-4 align-middle text-[15px] text-[#6B7280]">
                      {log.ip}
                    </td>
                    <td className="px-5 py-4 align-middle text-[15px] text-[#6B7280]">
                      {log.meta}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserActivity;