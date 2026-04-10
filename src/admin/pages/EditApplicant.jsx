import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { applicantRequestData } from "../../data/applicantRequestData";

const EditApplicant = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const applicant = useMemo(
    () => applicantRequestData.find((item) => item.id === Number(id)),
    [id]
  );

  const [formData, setFormData] = useState({
    fullName: applicant?.name || "",
    email: applicant?.email || "",
    contactNumber: applicant?.phone || "",
    preferredCity: applicant?.location || "",
    status: applicant?.status || "Active",
    budgetMin: applicant?.budgetMin || "",
    budgetMax: applicant?.budgetMax || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();

    console.log("Updated Applicant:", {
      id,
      ...formData,
    });

    alert("Applicant updated successfully!");
    navigate("/admin/applicants");
  };

  const handleCancel = () => {
    navigate("/admin/applicants");
  };

  if (!applicant) {
    return (
      <div className="rounded-2xl border border-[#E4EFE7] bg-white p-8 text-center shadow-sm">
        Applicant not found
      </div>
    );
  }

  const inputClass =
    "mt-2 h-11 w-full rounded-xl border border-[#D9E6DC] px-4 text-sm outline-none focus:border-[#164A41] focus:ring-1 focus:ring-[#164A41]";

  return (
    <div className="pb-8">
      {/* HEADER */}
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-wider text-[#4D774E]">
          Applicant Management
        </p>
        <h1 className="text-[32px] font-bold text-[#1F2937]">
          Edit Applicant
        </h1>
      </div>

      {/* FORM CARD */}
      <form
        onSubmit={handleSave}
        className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <div>
            <label className="text-sm text-[#6B7280]">Full Name</label>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-sm text-[#6B7280]">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-sm text-[#6B7280]">Contact Number</label>
            <input
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-sm text-[#6B7280]">
              Preferred City
            </label>
            <input
              name="preferredCity"
              value={formData.preferredCity}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-sm text-[#6B7280]">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Active</option>
              <option>Inactive</option>
              <option>Archived</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-[#6B7280]">Budget Min</label>
            <input
              name="budgetMin"
              value={formData.budgetMin}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-sm text-[#6B7280]">Budget Max</label>
            <input
              name="budgetMax"
              value={formData.budgetMax}
              onChange={handleChange}
              className={inputClass}
            />
          </div>
        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex gap-3">
          <button className="rounded-xl bg-[#164A41] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#0f3b34]">
            Save Changes
          </button>

          <button
            type="button"
            onClick={handleCancel}
            className="rounded-xl border border-[#D9E6DC] px-6 py-2.5 text-sm font-semibold hover:bg-[#F7FBF8]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditApplicant;