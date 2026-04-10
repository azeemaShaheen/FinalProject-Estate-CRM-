import { useMemo, useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import sellersData from "./sellersData";

const Sellers = () => {
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState("All");
  const [appliedStatus, setAppliedStatus] = useState("All");
  const [sellers, setSellers] = useState(sellersData);

  const filteredSellers = useMemo(() => {
    if (appliedStatus === "All") return sellers;
    return sellers.filter((seller) => seller.status === appliedStatus);
  }, [appliedStatus, sellers]);

  const handleFilter = () => {
    setAppliedStatus(statusFilter);
  };

  const handleReset = () => {
    setStatusFilter("All");
    setAppliedStatus("All");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete seller?")) return;
    setSellers((prev) => prev.filter((seller) => seller.id !== id));
  };

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-[13px] uppercase tracking-wider text-[#4D774E]">
            Sellers
          </p>
          <h1 className="text-[32px] font-bold text-[#1F2937]">
            All Sellers
          </h1>
        </div>

        <button
          onClick={() => navigate("/admin/sellers/add")}
          className="rounded-xl bg-[#164A41] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f3b34]"
        >
          + Add Seller
        </button>
      </div>

      {/* Filter */}
      <div className="mb-6 flex flex-wrap items-end gap-3 rounded-2xl border border-[#E4EFE7] bg-white p-5 shadow-sm">
        <div>
          <label className="mb-1 block text-sm text-[#6B7280]">Status</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-xl border border-[#E4EFE7] px-3 text-sm outline-none focus:border-[#164A41]"
          >
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <button
          onClick={handleFilter}
          className="h-10 rounded-xl bg-[#164A41] px-4 text-sm text-white"
        >
          Filter
        </button>

        <button
          onClick={handleReset}
          className="h-10 rounded-xl border px-4 text-sm"
        >
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E4EFE7] bg-white shadow-sm">
        <table className="w-full table-fixed text-sm">
          <thead className="bg-[#F4F7F5] text-[#6B7280]">
            <tr>
              <th className="w-[20%] px-6 py-3 text-left">Name</th>
              <th className="w-[25%] px-6 py-3 text-left">Email</th>
              <th className="w-[15%] px-6 py-3 text-left">Phone</th>
              <th className="w-[15%] px-6 py-3 text-left">Company</th>
              <th className="w-[10%] px-6 py-3 text-left">Status</th>
              <th className="w-[15%] px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredSellers.length > 0 ? (
              filteredSellers.map((seller) => (
                <tr key={seller.id} className="border-t border-[#D1D5DB]">
                  <td className="px-6 py-3 font-medium text-[#1F2937]">
                    {seller.name}
                  </td>

                  <td className="px-6 py-3">{seller.email}</td>

                  <td className="px-6 py-3">{seller.phone || "-"}</td>

                  <td className="px-6 py-3">{seller.company || "-"}</td>

                  <td className="px-6 py-3">
                    <span className="rounded-full bg-[#E4EFE7] px-3 py-1 text-xs text-[#164A41]">
                      {seller.status}
                    </span>
                  </td>

                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigate(`/admin/sellers/${seller.id}`)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border hover:bg-[#F4F7F5]"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => navigate(`/admin/sellers/edit/${seller.id}`)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border hover:bg-[#F4F7F5]"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(seller.id)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="py-10 text-center text-[#9CA3AF]">
                  No sellers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Sellers;