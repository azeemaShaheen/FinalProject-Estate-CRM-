import { useMemo, useState } from "react";
import { Eye, Pencil, Trash2, Filter, RotateCcw } from "lucide-react";
import { listings } from "../../data/ListingData";
import { useNavigate, useSearchParams } from "react-router-dom";

const statusOptions = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Live", value: "live" },
  { label: "Under Offer", value: "under-offer" },
  { label: "Sold", value: "sold" },
  { label: "Withdrawn", value: "withdrawn" },
  { label: "Archived", value: "archived" },
];

const AdminProperties = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [propertiesData, setPropertiesData] = useState(listings);

  const [status, setStatus] = useState(searchParams.get("status") || "all");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [sellerId, setSellerId] = useState(searchParams.get("seller") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("min") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("max") || "");

  const [appliedStatus, setAppliedStatus] = useState(
    searchParams.get("status") || "all"
  );
  const [appliedCity, setAppliedCity] = useState(searchParams.get("city") || "");
  const [appliedSellerId, setAppliedSellerId] = useState(
    searchParams.get("seller") || ""
  );
  const [appliedMinPrice, setAppliedMinPrice] = useState(
    searchParams.get("min") || ""
  );
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(
    searchParams.get("max") || ""
  );

  const filteredListings = useMemo(() => {
    return propertiesData.filter((property) => {
      const priceValue = property.price?.value ?? property.priceValue ?? 0;

      return (
        (appliedStatus === "all" || property.status === appliedStatus) &&
        (!appliedCity ||
          property.city?.toLowerCase().includes(appliedCity.toLowerCase())) &&
        (!appliedSellerId ||
          property.sellerId
            ?.toLowerCase()
            .includes(appliedSellerId.toLowerCase()) ||
          property.sellerName
            ?.toLowerCase()
            .includes(appliedSellerId.toLowerCase())) &&
        (!appliedMinPrice || priceValue >= Number(appliedMinPrice)) &&
        (!appliedMaxPrice || priceValue <= Number(appliedMaxPrice))
      );
    });
  }, [
    propertiesData,
    appliedStatus,
    appliedCity,
    appliedSellerId,
    appliedMinPrice,
    appliedMaxPrice,
  ]);

  const handleFilter = () => {
    setAppliedStatus(status);
    setAppliedCity(city);
    setAppliedSellerId(sellerId);
    setAppliedMinPrice(minPrice);
    setAppliedMaxPrice(maxPrice);

    const nextParams = {};
    if (status && status !== "all") nextParams.status = status;
    if (city.trim()) nextParams.city = city.trim();
    if (sellerId.trim()) nextParams.seller = sellerId.trim();
    if (minPrice) nextParams.min = minPrice;
    if (maxPrice) nextParams.max = maxPrice;

    setSearchParams(nextParams);
  };

  const handleReset = () => {
    setStatus("all");
    setCity("");
    setSellerId("");
    setMinPrice("");
    setMaxPrice("");

    setAppliedStatus("all");
    setAppliedCity("");
    setAppliedSellerId("");
    setAppliedMinPrice("");
    setAppliedMaxPrice("");

    setSearchParams({});
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete property?")) return;
    setPropertiesData((prev) => prev.filter((p) => p.id !== id));
  };

  const getStatusClasses = (statusValue) => {
    switch (statusValue) {
      case "live":
        return "bg-[#E8F3EC] text-[#164A41]";
      case "draft":
        return "bg-[#F3F4F6] text-[#6B7280]";
      case "under-offer":
        return "bg-[#FEF3C7] text-[#92400E]";
      case "sold":
        return "bg-[#DBEAFE] text-[#1D4ED8]";
      case "withdrawn":
        return "bg-[#FEE2E2] text-[#991B1B]";
      case "archived":
        return "bg-[#EDE9FE] text-[#6D28D9]";
      default:
        return "bg-[#F3F4F6] text-[#6B7280]";
    }
  };

  const formatStatusLabel = (value) => {
    if (!value) return "-";
    return value.replace("-", " ");
  };

  const formatPrice = (property) => {
    if (property.price?.value) {
      return `${property.price.currency} ${property.price.value.toLocaleString()}`;
    }

    if (property.priceValue) {
      return `£${property.priceValue.toLocaleString()}`;
    }

    return "-";
  };

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-6">
        <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
          Property Management
        </p>
        <h1 className="mt-1 text-[32px] font-bold leading-tight text-[#1F2937]">
          All Properties
        </h1>
      </div>

      {/* Filter */}
      <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#6B7280]">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E4EFE7] px-4 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41]"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#6B7280]">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E4EFE7] px-4 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41]"
              placeholder="Enter city"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#6B7280]">
              Seller ID
            </label>
            <input
              type="text"
              value={sellerId}
              onChange={(e) => setSellerId(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E4EFE7] px-4 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41]"
              placeholder="Enter seller ID"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#6B7280]">
              Min Price
            </label>
            <input
              type="number"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E4EFE7] px-4 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41]"
              placeholder="0"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-[#6B7280]">
              Max Price
            </label>
            <input
              type="number"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#E4EFE7] px-4 text-sm text-[#1F2937] outline-none transition focus:border-[#164A41]"
              placeholder="0"
            />
          </div>

          <div className="flex items-end gap-3">
            <button
              onClick={handleFilter}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#164A41] px-4 text-sm font-semibold text-white transition hover:bg-[#0f3b34]"
            >
              <Filter size={16} />
              Filter
            </button>

            <button
              onClick={handleReset}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-[#E4EFE7] px-4 text-sm font-semibold text-[#1F2937] transition hover:bg-[#F7FBF8]"
            >
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="mt-6 overflow-hidden rounded-[24px] border border-[#E4EFE7] bg-white shadow-sm">
        <table className="w-full table-fixed border-collapse text-sm">
          <thead className="bg-[#F4F7F5]">
            <tr className="border-b border-[#E4EFE7]">
              <th className="w-[28%] px-6 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Title
              </th>
              <th className="w-[18%] px-6 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Seller
              </th>
              <th className="w-[16%] px-6 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Status
              </th>
              <th className="w-[14%] px-6 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Price
              </th>
              <th className="w-[14%] px-6 py-4 text-left text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Created
              </th>
              <th className="w-[10%] px-6 py-4 text-right text-[13px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredListings.length > 0 ? (
              filteredListings.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-[#E4EFE7] transition hover:bg-[#F9FBFA] last:border-b-0"
                >
                  <td className="px-6 py-4 align-middle text-[15px] font-semibold text-[#1F2937]">
                    {p.title}
                  </td>

                  <td className="px-6 py-4 align-middle text-[15px] text-[#374151]">
                    {p.sellerName || p.sellerId || "Unknown"}
                  </td>

                  <td className="px-6 py-4 align-middle">
                    <span
                      className={`inline-flex min-w-[96px] items-center justify-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClasses(
                        p.status
                      )}`}
                    >
                      {formatStatusLabel(p.status)}
                    </span>
                  </td>

                  <td className="px-6 py-4 align-middle text-[15px] text-[#374151]">
                    {formatPrice(p)}
                  </td>

                  <td className="px-6 py-4 align-middle text-[15px] text-[#6B7280]">
                    {p.createdAt || "-"}
                  </td>

                  <td className="px-6 py-4 align-middle">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigate(`/admin/properties/${p.id}`)}
                        className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#E8F3EC] text-[#164A41] transition hover:bg-[#d6e8dd]"
                        title="View"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        onClick={() => navigate(`/admin/edit-property/${p.id}`)}
                        className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#EEF2FF] text-[#3730A3] transition hover:bg-[#dfe5ff]"
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(p.id)}
                        className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#FEE2E2] text-[#991B1B] transition hover:bg-[#fdd3d3]"
                        title="Delete"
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
                  colSpan={6}
                  className="px-6 py-12 text-center text-[15px] text-[#9CA3AF]"
                >
                  No properties found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminProperties;