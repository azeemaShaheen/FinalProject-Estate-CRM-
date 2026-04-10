import { useState } from "react";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const MyProperties = () => {
  const [sortBy, setSortBy] = useState("Newest");

  const properties = [];

  return (
    <section className="pb-10">
      <div className="mb-8 border-b border-[#D7E2D8] pb-6">
        <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#4D774E]">
          Property Management
        </p>
        <h1 className="mt-2 text-[30px] font-bold text-[#164A41]">
          My Properties
        </h1>
      </div>

      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="text-[16px] text-[#4B5563]">
          Showing <span className="font-semibold text-[#164A41]">{properties.length}</span> results
        </p>

        <div className="flex items-center gap-3">
          <label className="text-[15px] font-medium text-[#4B5563]">
            Sort by:
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="h-[44px] rounded-full border border-[#D7E2D8] bg-white px-5 text-[15px] text-[#1F2937] outline-none transition focus:border-[#4D774E] focus:ring-2 focus:ring-[#9DC88D]/30"
          >
            <option>Newest</option>
            <option>Oldest</option>
            <option>A-Z</option>
            <option>Z-A</option>
          </select>
        </div>
      </div>

      <div className="rounded-[22px] border border-[#D7E2D8] bg-white p-6 shadow-sm md:p-8">
        <div className="overflow-hidden rounded-[16px] border border-[#E5ECE2]">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#164A41] text-white">
                <th className="px-5 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em]">
                  Title
                </th>
                <th className="px-5 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em]">
                  Date
                </th>
                <th className="px-5 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em]">
                  View
                </th>
                <th className="px-5 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em]">
                  Status
                </th>
                <th className="px-5 py-4 text-right text-[13px] font-semibold uppercase tracking-[0.08em]">
                  Action
                </th>
              </tr>
            </thead>

            <tbody>
              {properties.length === 0 ? (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-14 text-center text-[16px] text-[#6B7280]"
                  >
                    No properties found.
                    <Link
                      to="/applicant/add-property"
                      className="ml-1 font-semibold text-[#4D774E] hover:text-[#164A41] hover:underline"
                    >
                      Add your first property.
                    </Link>
                  </td>
                </tr>
              ) : (
                properties.map((property) => (
                  <tr
                    key={property.id}
                    className="border-b border-[#E5ECE2] transition hover:bg-[#F8FBF8] last:border-b-0"
                  >
                    <td className="px-5 py-5 text-[15px] font-semibold text-[#164A41]">
                      {property.title}
                    </td>

                    <td className="px-5 py-5 text-[15px] text-[#4B5563]">
                      {property.date}
                    </td>

                    <td className="px-5 py-5 text-[15px] text-[#4B5563]">
                      {property.views}
                    </td>

                    <td className="px-5 py-5">
                      <span className="rounded-full bg-[#EAF3EA] px-4 py-1.5 text-[13px] font-semibold text-[#4D774E]">
                        {property.status}
                      </span>
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex justify-end gap-2">
                        <button className="rounded-[10px] border border-[#D7E2D8] p-2 text-[#4B5563] transition hover:bg-[#F7FAF7] hover:text-[#164A41]">
                          <Eye size={16} />
                        </button>

                        <button className="rounded-[10px] border border-[#D7E2D8] p-2 text-[#4B5563] transition hover:bg-[#F7FAF7] hover:text-[#164A41]">
                          <Pencil size={16} />
                        </button>

                        <button className="rounded-[10px] border border-[#F3C7B8] p-2 text-[#C75B39] transition hover:bg-[#FFF4EF]">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default MyProperties;