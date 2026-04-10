import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import sellersData from "./sellersData";

const EditSeller = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const seller = sellersData.find((item) => item.id === Number(id));

  const [formData, setFormData] = useState({
    name: seller?.name || "",
    email: seller?.email || "",
    phone: seller?.phone || "",
    company: seller?.company || "",
    status: seller?.status || "Active",
    notes: "",
  });

  if (!seller) {
    return (
      <div className="rounded-2xl border border-[#E4EFE7] bg-white p-8 text-center shadow-sm">
        Seller not found
      </div>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#D9E6DC] bg-white px-4 py-3 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41] focus:ring-1 focus:ring-[#164A41]";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Data:", formData);
    navigate("/admin/sellers");
  };

  return (
    <div className="pb-8">
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
          Seller Management
        </p>
        <h1 className="mt-1 text-[32px] font-bold text-[#1F2937]">
          Edit Seller
        </h1>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="text-[14px] font-medium text-[#4B5563]">
              Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-[14px] font-medium text-[#4B5563]">
              Email
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-[14px] font-medium text-[#4B5563]">
              Phone
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-[14px] font-medium text-[#4B5563]">
              Company
            </label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
              className={inputClass}
            />
          </div>

          <div>
            <label className="text-[14px] font-medium text-[#4B5563]">
              Status
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClass}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="text-[14px] font-medium text-[#4B5563]">
              Notes
            </label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows="4"
              className={inputClass}
            />
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="submit"
            className="rounded-xl bg-[#164A41] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0f3b34]"
          >
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/sellers")}
            className="rounded-xl border border-[#D9E6DC] px-6 py-2.5 text-sm font-semibold text-[#1F2937] transition hover:bg-[#F7FBF8]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditSeller;