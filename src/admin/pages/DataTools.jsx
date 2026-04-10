import { Upload, Download, Users, UserRound, Building2, Link2, FileUp} from "lucide-react";

const importCards = [
  {
    title: "Applicants Import",
    description: "Upload CSV for applicants dataset",
    buttonText: "Import Applicants",
  },
  {
    title: "Sellers Import",
    description: "Upload CSV for sellers dataset",
    buttonText: "Import Sellers",
  },
  {
    title: "Properties Import",
    description: "Upload CSV for properties dataset",
    buttonText: "Import Properties",
  },
];

const exportCards = [
  {
    title: "Export Applicants",
    description: "Applicants & request records",
    icon: Users,
  },
  {
    title: "Export Sellers",
    description: "Seller profiles",
    icon: UserRound,
  },
  {
    title: "Export Properties",
    description: "Property listings",
    icon: Building2,
  },
  {
    title: "Export Matches",
    description: "Applicant-property matches",
    icon: Link2,
  },
];

const DataTools = () => {
  return (
    <div className="pb-8">

      {/* HEADER */}
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-wider text-[#4D774E]">
          System Tools
        </p>
        <h1 className="text-[32px] font-bold text-[#1F2937]">
          Data Tools (CSV & Backup)
        </h1>
      </div>

      {/* IMPORT SECTION */}
      <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
        <div className="mb-5 flex justify-between items-center">
          <div>
            <h2 className="text-[20px] font-semibold text-[#1F2937]">
              CSV Import
            </h2>
            <p className="text-[14px] text-[#6B7280]">
              Upload datasets using CSV files
            </p>
          </div>

          <span className="rounded-full bg-[#E8F3EC] px-3 py-1 text-xs font-semibold text-[#164A41]">
            3 Modules
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {importCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-[#E4EFE7] p-5 hover:shadow-md transition"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E8F3EC] text-[#164A41]">
                  <FileUp size={18} />
                </div>
                <h3 className="font-semibold text-[#1F2937]">
                  {card.title}
                </h3>
              </div>

              <p className="text-[13px] text-[#6B7280] mb-4">
                {card.description}
              </p>

              <input
                type="file"
                className="w-full rounded-lg border border-[#E4EFE7] p-2 text-sm mb-4"
              />

              <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#164A41] py-2 text-sm font-semibold text-white hover:bg-[#0f3b34]">
                <Upload size={16} />
                {card.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* EXPORT SECTION */}
      <div className="mt-6 rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
        <div className="mb-5 flex justify-between items-center">
          <div>
            <h2 className="text-[20px] font-semibold text-[#1F2937]">
              CSV Export / Backup
            </h2>
            <p className="text-[14px] text-[#6B7280]">
              Download clean dataset backups
            </p>
          </div>

          <span className="rounded-full bg-[#FFF4E5] px-3 py-1 text-xs font-semibold text-[#F1B24A]">
            4 Actions
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {exportCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-xl border border-[#E4EFE7] p-5 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFF4E5] text-[#F1B24A]">
                    <Icon size={18} />
                  </div>

                  <h3 className="font-semibold text-[#1F2937]">
                    {card.title}
                  </h3>
                </div>

                <p className="text-[13px] text-[#6B7280] mb-4">
                  {card.description}
                </p>

                <button className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#164A41] py-2 text-sm font-semibold text-[#164A41] hover:bg-[#E8F3EC]">
                  <Download size={16} />
                  Download
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DataTools;