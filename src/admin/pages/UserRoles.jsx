import { useState } from "react";
import { Shield } from "lucide-react";

const initialUsers = [
  { id: 1, name: "Azeema", email: "azeema@gmail.com", role: "Buyer", avatar: "A" },
  { id: 2, name: "Mahnoor", email: "mahnoor@gmail.com", role: "Buyer", avatar: "M" },
  { id: 3, name: "Afia", email: "afia@gmail.com", role: "Seller", avatar: "A" },
  { id: 4, name: "Kashaf", email: "kashaf@gmail.com", role: "Seller", avatar: "K" },
  { id: 5, name: "Ali Hamza", email: "ali@gmail.com", role: "Manager", avatar: "A" },
  { id: 6, name: "Admin", email: "admin@gmail.com", role: "Admin", avatar: "A" },
];

const roleOptions = ["Admin", "Manager", "Agent", "Seller", "Buyer"];

const roleBadgeStyles = {
  Admin: "bg-[#164A41] text-white",
  Manager: "bg-[#F1B24A] text-white",
  Agent: "bg-[#356AE6] text-white",
  Seller: "bg-[#10B981] text-white",
  Buyer: "bg-[#6B7280] text-white",
};

const UserRoles = () => {
  const [users, setUsers] = useState(initialUsers);

  const handleRoleChange = (id, newRole) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id ? { ...user, role: newRole } : user
      )
    );
  };

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] uppercase tracking-[0.12em] text-[#4D774E]">
            Access Control
          </p>
          <h1 className="mt-1 text-[32px] font-bold text-[#1F2937]">
            Assign User Roles
          </h1>
        </div>

        <button className="flex h-[46px] items-center gap-2 rounded-xl border border-[#D9E6DC] bg-white px-4 text-sm font-medium text-[#1F2937] hover:bg-[#F4F7F5]">
          <Shield size={14} />
          Manage Permissions
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-[24px] border border-[#E4EFE7] bg-white shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-[#B8B8B8]">
              <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#6B7280]">
                User
              </th>
              <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#6B7280]">
                Email
              </th>
              <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#6B7280]">
                Role
              </th>
              <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#6B7280]">
                Change
              </th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-[#B8B8B8] last:border-b-0"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#164A41] text-sm font-bold text-white">
                      {user.avatar}
                    </div>

                    <p className="text-[15px] font-semibold text-[#1F2937]">
                      {user.name}
                    </p>
                  </div>
                </td>

                <td className="px-6 py-4 text-[15px] text-[#6B7280]">
                  {user.email}
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`inline-flex min-w-[90px] items-center justify-center rounded-full px-3 py-1 text-xs font-medium ${
                      roleBadgeStyles[user.role]
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <select
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value)}
                    className="h-10 min-w-[120px] rounded-xl border border-[#D9E6DC] bg-white px-3 text-[14px] font-medium text-[#1F2937] outline-none focus:border-[#164A41]"
                  >
                    {roleOptions.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserRoles;