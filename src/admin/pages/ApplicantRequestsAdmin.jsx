import { useMemo, useState } from "react";
import { Eye, Pencil, CheckCircle, Archive, Trash2, Filter } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { applicantRequestData } from "../../data/applicantRequestData";

const ApplicantRequestsAdmin = () => {
  const navigate = useNavigate();

  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [appliedStatus, setAppliedStatus] = useState("All");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [applicants, setApplicants] = useState(applicantRequestData);

  const filteredApplicants = useMemo(() => {
    return applicants.filter((item) => {
      const matchesStatus =
        appliedStatus === "All" ? true : item.status === appliedStatus;

      const query = appliedSearch.trim().toLowerCase();
      const matchesSearch =
        query === ""
          ? true
          : item.name?.toLowerCase().includes(query) ||
            item.email?.toLowerCase().includes(query);

      return matchesStatus && matchesSearch;
    });
  }, [applicants, appliedStatus, appliedSearch]);

  const handleFilter = () => {
    setAppliedStatus(statusFilter);
    setAppliedSearch(search);
  };

  const handleReset = () => {
    setStatusFilter("All");
    setSearch("");
    setAppliedStatus("All");
    setAppliedSearch("");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this applicant?")) return;
    setApplicants((prev) => prev.filter((item) => item.id !== id));
  };

  const handleArchive = (id) => {
    setApplicants((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Archived" } : item
      )
    );
  };

  const handleApprove = (id) => {
    setApplicants((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: "Active" } : item
      )
    );
  };

  const getStatusClasses = (status) => {
    switch (status) {
      case "Active":
        return "bg-[#E8F3EC] text-[#164A41]";
      case "Inactive":
        return "bg-[#F3F4F6] text-[#6B7280]";
      case "Archived":
        return "bg-[#FFF1F2] text-[#B42318]";
      default:
        return "bg-[#F3F4F6] text-[#6B7280]";
    }
  };

  return (
    <div className="pb-8">
      {/* HEADER */}
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
          Applicant Management
        </p>
        <h1 className="mt-1 text-[32px] font-bold text-[#1F2937]">
          Applicant Requests
        </h1>
      </div>

      {/* FILTER CARD */}
      <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-11 rounded-xl border border-[#D9E6DC] px-4 text-sm focus:border-[#164A41] outline-none"
          >
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Archived</option>
          </select>

          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-11 rounded-xl border border-[#D9E6DC] px-4 text-sm focus:border-[#164A41] outline-none"
          />

          <button
            onClick={handleFilter}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#164A41] text-white text-sm font-semibold hover:bg-[#0f3b34]"
          >
            <Filter size={16} />
            Apply
          </button>

          <button
            onClick={handleReset}
            className="rounded-xl border border-[#D9E6DC] text-sm font-semibold hover:bg-[#F7FBF8]"
          >
            Reset
          </button>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            onClick={() => navigate("/applicant-request")}
            className="rounded-xl bg-[#F1B24A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#d89c3f]"
          >
            + Add Applicant
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="mt-6 rounded-2xl border border-[#D9E6DC] bg-white shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#F6FAF7] text-xs uppercase text-[#6B7280]">
            <tr>
              <th className="px-5 py-4 text-left">Name</th>
              <th>Budget</th>
              <th>Location</th>
              <th>Status</th>
              <th className="text-right pr-5">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredApplicants.length > 0 ? (
              filteredApplicants.map((item) => (
                <tr key={item.id} className="border-t hover:bg-[#F9FBFA]">
                  <td className="px-5 py-4 font-semibold text-[#1F2937]">
                    {item.name}
                  </td>

                  <td>{item.budget || "-"}</td>
                  <td>{item.location || "-"}</td>

                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusClasses(
                        item.status
                      )}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="pr-5">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() =>
                          navigate(`/admin/applicants/${item.id}`)
                        }
                        className="p-2 rounded-lg bg-[#E8F3EC] text-[#164A41] hover:bg-[#d6e8dd]"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() =>
                          navigate(`/admin/applicants/edit/${item.id}`)
                        }
                        className="p-2 rounded-lg bg-[#EEF2FF] text-[#3730A3]"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleApprove(item.id)}
                        className="p-2 rounded-lg bg-[#DCFCE7] text-[#166534]"
                      >
                        <CheckCircle size={16} />
                      </button>

                      <button
                        onClick={() => handleArchive(item.id)}
                        className="p-2 rounded-lg bg-[#FEF3C7] text-[#92400E]"
                      >
                        <Archive size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 rounded-lg bg-[#FEE2E2] text-[#991B1B]"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="py-10 text-center text-[#6B7280]"
                >
                  No applicant requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApplicantRequestsAdmin;