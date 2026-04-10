import { useState } from "react";
import { Upload, Send, Download, Mail, Settings2, CheckCircle2 } from "lucide-react";

const ApplicantBroadcast = () => {
  const [emailSettings, setEmailSettings] = useState({
    senderName: "",
    senderEmail: "",
    smtpHost: "",
    smtpPort: "",
    smtpUsername: "",
    smtpPassword: "",
  });

  const [applicants] = useState([
    {
      name: "Obaid Ullah",
      email: "obaid9628@gmail.com",
      phone: "03455612229",
      city: "Wah Cantt",
      propertyType: "House",
      budget: "GBP 60,000.00 - GBP 100,000.00",
      status: "Active",
    },
    {
      name: "Jillian Illsley",
      email: "jillsley2025@outlook.com",
      phone: "07572272094",
      city: "London",
      propertyType: "House",
      budget: "GBP 400,000.00 - GBP 500,000.00",
      status: "Active",
    },
    {
      name: "Mike Emery",
      email: "mike.emery@gmail.com",
      phone: "07889403889",
      city: "Poole",
      propertyType: "House",
      budget: "GBP 400,000.00 - GBP 500,000.00",
      status: "Active",
    },
    {
      name: "Muzammil Arif",
      email: "mubashirarif4770@gmail.com",
      phone: "0348232328490",
      city: "Tokyo",
      propertyType: "Townhouse",
      budget: "GBP 10.00 - GBP 100,000.00",
      status: "Active",
    },
  ]);

  const [selectedApplicants, setSelectedApplicants] = useState([]);

  const handleEmailChange = (e) => {
    const { name, value } = e.target;
    setEmailSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelectApplicant = (email) => {
    setSelectedApplicants((prev) =>
      prev.includes(email)
        ? prev.filter((item) => item !== email)
        : [...prev, email]
    );
  };

  const handleSelectAll = () => {
    if (selectedApplicants.length === applicants.length) {
      setSelectedApplicants([]);
      return;
    }

    setSelectedApplicants(applicants.map((applicant) => applicant.email));
  };

  const handleSendDocument = () => {
    console.log("Sending document to selected applicants:", selectedApplicants);
  };

  const inputClass =
    "mt-2 h-11 w-full rounded-xl border border-[#D9E6DC] bg-white px-4 text-[14px] text-[#1F2937] outline-none transition focus:border-[#164A41] focus:ring-2 focus:ring-[#E4F0E7]";

  return (
    <div className="pb-8">
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
          Applicant Management
        </p>
        <h1 className="mt-1 text-[32px] font-bold leading-tight text-[#1F2937]">
          Applicant Broadcast
        </h1>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F3EC] text-[#164A41]">
              <Settings2 size={20} />
            </div>
            <div>
              <h2 className="text-[20px] font-semibold text-[#1F2937]">
                Sender SMTP Settings
              </h2>
              <p className="text-[14px] text-[#6B7280]">
                Configure sender details before broadcasting property documents.
              </p>
            </div>
          </div>

          <form className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <div>
              <label className="text-[14px] font-medium text-[#4B5563]">
                Sender Name
              </label>
              <input
                type="text"
                name="senderName"
                value={emailSettings.senderName}
                onChange={handleEmailChange}
                className={inputClass}
                placeholder="Town & Country Property Auctions"
              />
            </div>

            <div>
              <label className="text-[14px] font-medium text-[#4B5563]">
                Sender Email
              </label>
              <input
                type="email"
                name="senderEmail"
                value={emailSettings.senderEmail}
                onChange={handleEmailChange}
                className={inputClass}
                placeholder="hello@example.com"
              />
            </div>

            <div>
              <label className="text-[14px] font-medium text-[#4B5563]">
                SMTP Host
              </label>
              <input
                type="text"
                name="smtpHost"
                value={emailSettings.smtpHost}
                onChange={handleEmailChange}
                className={inputClass}
                placeholder="smtp.gmail.com"
              />
            </div>

            <div>
              <label className="text-[14px] font-medium text-[#4B5563]">
                SMTP Port
              </label>
              <input
                type="text"
                name="smtpPort"
                value={emailSettings.smtpPort}
                onChange={handleEmailChange}
                className={inputClass}
                placeholder="587"
              />
            </div>

            <div>
              <label className="text-[14px] font-medium text-[#4B5563]">
                SMTP Username
              </label>
              <input
                type="text"
                name="smtpUsername"
                value={emailSettings.smtpUsername}
                onChange={handleEmailChange}
                className={inputClass}
                placeholder="SMTP username"
              />
            </div>

            <div>
              <label className="text-[14px] font-medium text-[#4B5563]">
                SMTP Password
              </label>
              <input
                type="password"
                name="smtpPassword"
                value={emailSettings.smtpPassword}
                onChange={handleEmailChange}
                className={inputClass}
                placeholder="••••••••"
              />
            </div>
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => console.log("Settings Saved")}
              className="inline-flex items-center gap-2 rounded-xl bg-[#164A41] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#123b34]"
            >
              <Mail size={16} />
              Save Sender Settings
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D9E6DC] bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-[#E8EFEA] p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[20px] font-semibold text-[#1F2937]">
                Select Applicants to Send Portfolio
              </h2>
              <p className="text-[14px] text-[#6B7280]">
                Choose one or more applicants, then send a property portfolio or manual document.
              </p>
            </div>

            <button
              type="button"
              onClick={handleSelectAll}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D9E6DC] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#164A41] transition hover:bg-[#F7FBF8]"
            >
              <CheckCircle2 size={16} />
              {selectedApplicants.length === applicants.length ? "Clear All" : "Select All"}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px]">
              <thead className="bg-[#F6FAF7]">
                <tr className="text-left">
                  <th className="w-[56px] px-5 py-4">
                    <input
                      type="checkbox"
                      checked={selectedApplicants.length === applicants.length && applicants.length > 0}
                      onChange={handleSelectAll}
                      className="h-4 w-4 rounded border-[#C7D8CB] accent-[#164A41]"
                    />
                  </th>
                  <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    Name
                  </th>
                  <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    Email
                  </th>
                  <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    Phone
                  </th>
                  <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    City
                  </th>
                  <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    Property Type
                  </th>
                  <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    Budget
                  </th>
                  <th className="px-5 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6B7280]">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {applicants.map((applicant, index) => {
                  const isSelected = selectedApplicants.includes(applicant.email);

                  return (
                    <tr
                      key={index}
                      className={`border-t border-[#EEF3EF] transition hover:bg-[#FAFCFB] ${
                        isSelected ? "bg-[#F7FBF8]" : "bg-white"
                      }`}
                    >
                      <td className="px-5 py-4">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelectApplicant(applicant.email)}
                          className="h-4 w-4 rounded border-[#C7D8CB] accent-[#164A41]"
                        />
                      </td>
                      <td className="px-5 py-4 text-[14px] font-semibold text-[#1F2937]">
                        {applicant.name}
                      </td>
                      <td className="px-5 py-4 text-[14px] text-[#4B5563]">
                        {applicant.email}
                      </td>
                      <td className="px-5 py-4 text-[14px] text-[#4B5563]">
                        {applicant.phone}
                      </td>
                      <td className="px-5 py-4 text-[14px] text-[#4B5563]">
                        {applicant.city}
                      </td>
                      <td className="px-5 py-4 text-[14px] text-[#4B5563]">
                        {applicant.propertyType}
                      </td>
                      <td className="px-5 py-4 text-[14px] text-[#4B5563]">
                        {applicant.budget}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-[#E8F3EC] px-3 py-1 text-[12px] font-semibold text-[#164A41]">
                          {applicant.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="border-t border-[#E8EFEA] p-6">
            <div className="mb-3">
              <h3 className="text-[16px] font-semibold text-[#1F2937]">
                Manual Document (Optional)
              </h3>
              <p className="mt-1 text-[14px] text-[#6B7280]">
                Upload a PDF if you want to send a manual file instead of the generated property portfolio.
              </p>
            </div>

            <input
              type="file"
              className="w-full rounded-xl border border-[#D9E6DC] bg-white p-3 text-[14px] text-[#4B5563]"
            />

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSendDocument}
                className="inline-flex items-center gap-2 rounded-xl bg-[#164A41] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#123b34]"
              >
                <Send size={16} />
                Send Document to Applicants
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F1B24A] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#d89d39]"
              >
                <Download size={16} />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicantBroadcast;