import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, Upload } from "lucide-react";

const AddSeller = () => {
  const navigate = useNavigate();

  // ===== State =====
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    altPhone: "",
    company: "",
    status: "Active",
    notes: "",
  });

  const [csvFile, setCsvFile] = useState(null);

  // ===== Handlers =====
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreateSeller = (e) => {
    e.preventDefault();
    console.log(formData);
    navigate("/admin/sellers");
  };

  const handleCsvChange = (e) => {
    setCsvFile(e.target.files[0]);
  };

  const handleImportCsv = (e) => {
    e.preventDefault();
    if (!csvFile) return alert("Choose CSV first");
    console.log(csvFile);
  };

  // ===== Input Fields =====
  const inputClass =
    "mt-1 h-11 w-full rounded-xl border border-[#E4EFE7] px-4 text-sm focus:border-[#164A41] outline-none";

  const fields = [
    { label: "First Name", name: "firstName" },
    { label: "Last Name", name: "lastName" },
  ];

  return (
    <div className="min-h-screen bg-[#F4F7F5] p-6 md:p-8">
      <div className="mx-auto max-w-[1200px]">

        {/* ===== Header ===== */}
        <div className="mb-8">
          <p className="text-[13px] uppercase text-[#4D774E]">Seller Management</p>
          <h1 className="text-[32px] font-bold text-[#1F2937]">Add Seller</h1>
        </div>

        {/* ===== Card ===== */}
        <div className="rounded-2xl border border-[#E4EFE7] bg-white p-6">
          <div className="grid gap-10 xl:grid-cols-2">

            {/* ===== Create Seller ===== */}
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-[#E8F3EC] p-3 text-[#164A41]">
                  <UserPlus size={20} />
                </div>
                <h2 className="text-[18px] font-semibold">Create Seller</h2>
              </div>

              <form onSubmit={handleCreateSeller}>
                <div className="grid gap-5 md:grid-cols-2">

                  {fields.map((field) => (
                    <div key={field.name}>
                      <label className="text-sm text-[#6B7280]">{field.label}</label>
                      <input
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  ))}

                  {/* Email */}
                  <div className="md:col-span-2">
                    <label className="text-sm text-[#6B7280]">Email</label>
                    <input
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  {/* Phones */}
                  {["phone", "altPhone"].map((field) => (
                    <div key={field}>
                      <label className="text-sm text-[#6B7280]">
                        {field === "phone" ? "Phone" : "Alt Phone"}
                      </label>
                      <input
                        name={field}
                        value={formData[field]}
                        onChange={handleChange}
                        className={inputClass}
                      />
                    </div>
                  ))}

                  {/* Company */}
                  <div className="md:col-span-2">
                    <label className="text-sm text-[#6B7280]">Company</label>
                    <input
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>

                  {/* Status */}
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

                  {/* Notes */}
                  <div className="md:col-span-2">
                    <label className="text-sm text-[#6B7280]">Notes</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows="3"
                      className="mt-1 w-full rounded-xl border border-[#E4EFE7] px-4 py-3 text-sm"
                    />
                  </div>

                </div>

                {/* Buttons */}
                <div className="mt-6 flex gap-3">
                  <button className="rounded-xl bg-[#164A41] px-6 py-2.5 text-white">
                    Create Seller
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate("/admin/sellers")}
                    className="rounded-xl border px-6 py-2.5 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>

            {/* ===== CSV Import ===== */}
            <div>
              <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-[#FFF4E5] p-3 text-[#F1B24A]">
                  <Upload size={20} />
                </div>
                <h2 className="text-[18px] font-semibold">Import CSV</h2>
              </div>

              <form onSubmit={handleImportCsv}>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleCsvChange}
                  className="mb-4 w-full rounded-xl border p-3 text-sm"
                />
                <button className="rounded-xl bg-[#F1B24A] px-6 py-2.5 text-white">
                  Import CSV
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddSeller;