import { useEffect, useMemo, useState } from "react";
import {
  Layers3,
  User,
  KeyRound,
  Lock,
  Check,
  Minus,
  Save,
  X,
  LayoutDashboard,
  Database,
  Mail,
  Activity,
  Link2,
  ShieldCheck,
  Building2,
  FileBarChart2,
  Users,
} from "lucide-react";

const roleOptions = ["Admin", "Manager", "Agent", "Seller", "Buyer"];

const basePermissionGroups = [
  {
    category: "Buyers",
    icon: User,
    items: [
      {
        id: "manage-buyers",
        title: "Manage Buyers",
        description: "Manage buyer records",
      },
    ],
  },
  {
    category: "Dashboard",
    icon: LayoutDashboard,
    items: [
      {
        id: "view-dashboard",
        title: "View Dashboard",
        description: "Access main dashboard",
      },
    ],
  },
  {
    category: "Data",
    icon: Database,
    items: [
      {
        id: "delete-data",
        title: "Delete Data",
        description: "Permanently delete records",
      },
    ],
  },
  {
    category: "Data",
    icon: Database,
    items: [
      {
        id: "export-data",
        title: "Export Data",
        description: "Export data to CSV/Excel",
      },
    ],
  },
  {
    category: "Phase3",
    icon: Mail,
    items: [
      {
        id: "connect-email-calendar",
        title: "Connect Email Calendar",
        description: "Connect email/calendar accounts",
      },
    ],
  },
  {
    category: "Phase3",
    icon: Database,
    items: [
      {
        id: "manage-backups",
        title: "Manage Backups",
        description: "Manage backups and schedules",
      },
    ],
  },
  {
    category: "Phase3",
    icon: Link2,
    items: [
      {
        id: "manage-integrations",
        title: "Manage Integrations",
        description: "Manage integration settings",
      },
    ],
  },
  {
    category: "Phase3",
    icon: ShieldCheck,
    items: [
      {
        id: "manage-sla",
        title: "Manage SLA",
        description: "Manage SLA policies and incidents",
      },
    ],
  },
  {
    category: "Phase3",
    icon: Activity,
    items: [
      {
        id: "view-activity-log",
        title: "View Activity Log",
        description: "View activity log",
      },
    ],
  },
  {
    category: "Phase3",
    icon: Link2,
    items: [
      {
        id: "view-integrations",
        title: "View Integrations",
        description: "View integrations status",
      },
    ],
  },
  {
    category: "Phase3",
    icon: ShieldCheck,
    items: [
      {
        id: "view-sla",
        title: "View SLA",
        description: "View SLA policies and incidents",
      },
    ],
  },
  {
    category: "Properties",
    icon: Building2,
    items: [
      {
        id: "manage-own-properties",
        title: "Manage Own Properties",
        description: "Manage own properties",
      },
    ],
  },
  {
    category: "Properties",
    icon: Building2,
    items: [
      {
        id: "view-all-properties",
        title: "View All Properties",
        description: "View all properties (admin)",
      },
    ],
  },
  {
    category: "Reports",
    icon: FileBarChart2,
    items: [
      {
        id: "view-reports",
        title: "View Reports",
        description: "View reports and analytics",
      },
    ],
  },
  {
    category: "Users",
    icon: Users,
    items: [
      {
        id: "manage-roles",
        title: "Manage Roles",
        description: "Manage roles and permissions",
      },
    ],
  },
  {
    category: "Users",
    icon: Users,
    items: [
      {
        id: "manage-sellers",
        title: "Manage Sellers",
        description: "User can manage sellers",
      },
    ],
  },
  {
    category: "Users",
    icon: Users,
    items: [
      {
        id: "manage-users",
        title: "Manage Users",
        description: "Create/edit/delete users",
      },
    ],
  },
];

const rolePermissionsMap = {
  Admin: [
    "manage-buyers",
    "view-dashboard",
    "delete-data",
    "export-data",
    "manage-own-properties",
    "view-all-properties",
    "view-reports",
    "manage-roles",
    "manage-sellers",
    "manage-users",
  ],
  Manager: [
    "manage-buyers",
    "view-dashboard",
    "delete-data",
    "export-data",
    "manage-own-properties",
    "view-all-properties",
    "view-reports",
    "manage-roles",
    "manage-sellers",
    "manage-users",
  ],
  Agent: [
    "manage-buyers",
    "view-dashboard",
    "export-data",
    "manage-own-properties",
  ],
  Seller: [
    "view-dashboard",
    "manage-own-properties",
  ],
  Buyer: [
    "view-dashboard",
    "view-reports",
  ],
};

const getPermissionsForRole = (role) => {
  const allowed = rolePermissionsMap[role] || [];

  return basePermissionGroups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      checked: allowed.includes(item.id),
    })),
  }));
};

const PermissionCard = ({ group, checked, onToggle }) => {
  const Icon = group.icon;
  const item = group.items[0];

  return (
    <div className="rounded-2xl border border-[#D9E6DC] bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-2 border-b border-dashed border-[#E6EEE8] pb-3">
        <Icon size={16} className="text-[#164A41]" />
        <span className="text-[14px] font-semibold text-[#1F2937]">
          {group.category}
        </span>
      </div>

      <div className="mt-4 flex items-start gap-3">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          className="mt-1 h-4 w-4 rounded border-[#C8D8CC] accent-[#164A41]"
        />

        <div>
          <p className="text-[15px] font-semibold text-[#1F2937]">
            {item.title}
          </p>
          <p className="mt-1 text-[13px] text-[#6B7280]">
            {item.description}
          </p>
        </div>
      </div>
    </div>
  );
};

const Permissions = () => {
  const [selectedRole, setSelectedRole] = useState("Buyer");
  const [permissions, setPermissions] = useState(getPermissionsForRole("Buyer"));

  useEffect(() => {
    setPermissions(getPermissionsForRole(selectedRole));
  }, [selectedRole]);

  const activePermissions = useMemo(() => {
    return permissions.reduce((acc, group) => {
      return acc + group.items.filter((item) => item.checked).length;
    }, 0);
  }, [permissions]);

  const totalPermissions = useMemo(() => {
    return permissions.reduce((acc, group) => acc + group.items.length, 0);
  }, [permissions]);

  const handleToggle = (id) => {
    setPermissions((prev) =>
      prev.map((group) => ({
        ...group,
        items: group.items.map((item) =>
          item.id === id ? { ...item, checked: !item.checked } : item
        ),
      }))
    );
  };

  const handleSelectAll = () => {
    setPermissions((prev) =>
      prev.map((group) => ({
        ...group,
        items: group.items.map((item) => ({ ...item, checked: true })),
      }))
    );
  };

  const handleClearAll = () => {
    setPermissions((prev) =>
      prev.map((group) => ({
        ...group,
        items: group.items.map((item) => ({ ...item, checked: false })),
      }))
    );
  };

  const handleSave = () => {
    const selectedIds = permissions.flatMap((group) =>
      group.items.filter((item) => item.checked).map((item) => item.id)
    );

    console.log("Role:", selectedRole);
    console.log("Selected permissions:", selectedIds);
    alert(`Permissions saved for ${selectedRole}`);
  };

  return (
    <div className="pb-8">
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
          Access Control
        </p>
        <h1 className="mt-1 text-[32px] font-bold text-[#1F2937]">
          Permissions Management
        </h1>
      </div>

      <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="text-[14px] text-[#6B7280]">
            Configure what each role can access across the system.
          </p>

          <div className="w-full md:w-auto">
            <label className="mb-2 block text-[14px] text-[#6B7280]">
              Selected Role
            </label>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#D9E6DC] bg-white px-4 text-[14px] text-[#1F2937] outline-none transition focus:border-[#164A41] md:w-[120px]"
            >
              {roleOptions.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full bg-[#F7FBF8] px-3 py-1.5">
            <User size={13} className="text-[#164A41]" />
            <span className="text-[12px] font-semibold text-[#1F2937]">
              Role: {selectedRole}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#F7FBF8] px-3 py-1.5">
            <KeyRound size={13} className="text-[#4D774E]" />
            <span className="text-[12px] font-semibold text-[#1F2937]">
              Active: {activePermissions}
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#F7FBF8] px-3 py-1.5">
            <Lock size={13} className="text-[#F1B24A]" />
            <span className="text-[12px] font-semibold text-[#1F2937]">
              Total: {totalPermissions}
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Layers3 size={20} className="text-[#164A41]" />
            <h2 className="text-[20px] font-semibold text-[#1F2937]">
              Permissions By Category
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleSelectAll}
              className="flex items-center gap-2 rounded-xl border border-[#D9E6DC] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#4B5563] transition hover:bg-[#F7FBF8]"
            >
              <Check size={14} />
              Select all
            </button>

            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 rounded-xl border border-[#D9E6DC] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#4B5563] transition hover:bg-[#F7FBF8]"
            >
              <Minus size={14} />
              Clear all
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {permissions.map((group) => (
            <PermissionCard
              key={group.items[0].id}
              group={group}
              checked={group.items[0].checked}
              onToggle={() => handleToggle(group.items[0].id)}
            />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-xl bg-[#164A41] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#0f3b34]"
          >
            <Save size={15} />
            Save Permissions
          </button>

          <button
            onClick={() => setPermissions(getPermissionsForRole(selectedRole))}
            className="flex items-center gap-2 rounded-xl border border-[#D9E6DC] bg-white px-5 py-3 text-[15px] font-semibold text-[#4B5563] transition hover:bg-[#F7FBF8]"
          >
            <X size={15} />
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default Permissions;