import { Link, useParams } from "react-router-dom";
import { listings } from "../../data/ListingData";

const PropertyDetails = () => {
  const { id } = useParams();

  const property = listings.find((item) => String(item.id) === String(id));

  if (!property) {
    return (
      <div className="pb-8">
        <h1 className="mb-6 text-[34px] font-bold text-[#1F2937]">
          Property Details
        </h1>

        <div className="rounded-2xl border border-[#E4EFE7] bg-white p-8 shadow-sm">
          <p className="mb-6 text-[16px] text-[#6B7280]">
            Property not found.
          </p>

          <Link
            to="/admin/properties"
            className="rounded-xl border border-[#D9E6DC] px-5 py-2.5 text-sm font-semibold text-[#164A41] hover:bg-[#F7FBF8]"
          >
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const price =
    property.price?.value
      ? `${property.price.currency} ${property.price.value.toLocaleString()}`
      : "-";

  const beds =
    property.details?.bedrooms ?? property.beds ?? "-";

  const baths =
    property.details?.bathrooms ?? property.baths ?? "-";

  const area =
    property.details?.area ?? property.area ?? "-";

  const location =
    property.location || property.city || "-";

  const propertyType =
    property.type || "House";

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-[13px] uppercase tracking-wider text-[#4D774E]">
            Property Management
          </p>
          <h1 className="text-[32px] font-bold text-[#1F2937]">
            Property Details
          </h1>
        </div>

        <Link
          to="/admin/properties"
          className="rounded-xl border border-[#D9E6DC] px-5 py-2.5 text-sm font-semibold text-[#164A41] hover:bg-[#F7FBF8]"
        >
          Back
        </Link>
      </div>

      {/* Title */}
      <h2 className="mb-6 text-[28px] font-semibold text-[#1F2937]">
        {property.title}
      </h2>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        {/* Overview */}
        <div className="rounded-2xl border border-[#E4EFE7] bg-white p-6 shadow-sm">
          <h3 className="mb-5 text-[18px] font-semibold text-[#1F2937]">
            Property Overview
          </h3>

          <div className="space-y-4 text-[14px]">
            {[
              ["Reference", `#${property.id}`],
              ["Type", propertyType],
              ["Location", location],
              ["Price", price],
              ["Beds / Baths", `${beds} bd / ${baths} ba`],
              ["Area", area],
              ["Amenities", property.amenities || "-"],
              ["Status", property.status || "-"],
              ["Created", property.createdAt || property.created || "-"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between border-b border-[#F0F3F1] pb-2"
              >
                <span className="text-[#6B7280]">{label}</span>
                <span className="font-medium text-[#1F2937]">{value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Matching Applicants */}
        <div className="rounded-2xl border border-[#E4EFE7] bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="text-[18px] font-semibold text-[#1F2937]">
              Matching Applicants
            </h3>

            <span className="rounded-full bg-[#F7FBF8] px-3 py-1 text-xs text-[#4D774E]">
              1 match
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-[14px]">
              <thead className="bg-[#F4F7F5] text-[#6B7280]">
                <tr>
                  <th className="px-4 py-3 text-left">Applicant</th>
                  <th>Contact</th>
                  <th>Budget</th>
                  <th>Target</th>
                  <th>Score</th>
                  <th>Reason</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-t hover:bg-[#F9FBFA]">
                  <td className="px-4 py-3 font-medium text-[#1F2937]">
                    Jillian Illsley
                  </td>

                  <td className="text-[#6B7280]">
                    jillsley2025@outlook.com
                    <br />
                    0757272094
                  </td>

                  <td>£60k - £100k</td>

                  <td>
                    {location === "-" ? "London" : location}
                    <br />
                    {propertyType}
                  </td>

                  <td>
                    <span className="rounded-full bg-[#164A41] px-3 py-1 text-xs text-white">
                      100%
                    </span>
                  </td>

                  <td className="text-[#6B7280]">
                    Matches buyer budget
                  </td>

                  <td>
                    <div className="flex gap-2">
                      <button className="rounded-lg border px-3 py-1.5 text-sm hover:bg-[#F7FBF8]">
                        View
                      </button>
                      <button className="rounded-lg bg-[#F1B24A] px-3 py-1.5 text-sm text-white hover:bg-[#d89c3f]">
                        Save
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;