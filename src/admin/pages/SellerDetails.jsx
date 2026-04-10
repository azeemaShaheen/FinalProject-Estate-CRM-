import { useParams, useNavigate } from "react-router-dom";
import sellersData from "./sellersData";

const SellerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const seller = sellersData.find((item) => item.id === Number(id));

  if (!seller) {
    return (
      <div className="p-6">
        <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-6 shadow-sm">
          <h1 className="text-[24px] font-bold text-[#1F2937]">
            Seller not found
          </h1>

          <button
            onClick={() => navigate("/admin/sellers")}
            className="mt-4 rounded-xl border border-[#D9E6DC] bg-white px-5 py-2.5 text-sm font-medium text-[#1F2937] hover:bg-[#F4F7F5]"
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8">
      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <p className="text-[13px] uppercase tracking-[0.12em] text-[#4D774E]">
            Sellers
          </p>
          <h1 className="mt-1 text-[32px] font-bold text-[#1F2937]">
            Seller Details
          </h1>
        </div>

        <button
          onClick={() => navigate("/admin/sellers")}
          className="rounded-xl border border-[#D9E6DC] bg-white px-5 py-2.5 text-sm font-medium text-[#1F2937] hover:bg-[#F4F7F5]"
        >
          Back
        </button>
      </div>

      {/* Main Section */}
      <div className="grid gap-6 xl:grid-cols-[340px_1fr]">
        {/* Profile Card */}
        <div className="rounded-[24px] border border-[#E4EFE7] bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-4 border-b border-[#EEF3EF] pb-5">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#164A41] text-[22px] font-bold text-white">
              {seller.name.charAt(0)}
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-[20px] font-semibold text-[#1F2937]">
                {seller.name}
              </h3>
              <p className="mt-1 truncate text-sm text-[#6B7280]">
                {seller.email}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between border-b border-[#EEF3EF] pb-3">
              <span className="text-[#6B7280]">Phone</span>
              <span className="font-medium text-[#1F2937]">
                {seller.phone || "-"}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-[#EEF3EF] pb-3">
              <span className="text-[#6B7280]">Company</span>
              <span className="font-medium text-[#1F2937]">
                {seller.company || "-"}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-[#EEF3EF] pb-3">
              <span className="text-[#6B7280]">Status</span>
              <span className="rounded-full bg-[#E4EFE7] px-3 py-1 text-xs font-medium text-[#164A41]">
                {seller.status}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[#6B7280]">Created</span>
              <span className="font-medium text-[#1F2937]">22 Jan 2026</span>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => navigate(`/admin/sellers/edit/${seller.id}`)}
              className="flex-1 rounded-xl bg-[#164A41] py-2.5 text-sm font-semibold text-white hover:bg-[#0f3b34]"
            >
              Edit
            </button>

            <button
              onClick={() => navigate("/admin/sellers")}
              className="flex-1 rounded-xl border border-[#D9E6DC] bg-white py-2.5 text-sm font-medium text-[#1F2937] hover:bg-[#F4F7F5]"
            >
              Back
            </button>
          </div>
        </div>

        {/* Properties Table */}
        <div className="overflow-hidden rounded-[24px] border border-[#E4EFE7] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#EEF3EF] px-6 py-5">
            <h2 className="text-[18px] font-semibold text-[#1F2937]">
              Seller Properties
            </h2>
            <span className="text-sm text-[#6B7280]">0 total</span>
          </div>

          <table className="w-full table-fixed text-sm">
            <thead className="bg-[#F4F7F5] text-[#6B7280]">
              <tr>
                <th className="w-[24%] px-6 py-4 text-left text-[14px] font-semibold">
                  Title
                </th>
                <th className="w-[16%] px-6 py-4 text-left text-[14px] font-semibold">
                  City
                </th>
                <th className="w-[16%] px-6 py-4 text-left text-[14px] font-semibold">
                  Status
                </th>
                <th className="w-[16%] px-6 py-4 text-left text-[14px] font-semibold">
                  Price
                </th>
                <th className="w-[16%] px-6 py-4 text-left text-[14px] font-semibold">
                  Created
                </th>
                <th className="w-[12%] px-6 py-4 text-left text-[14px] font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-14 text-center text-[15px] text-[#9CA3AF]"
                >
                  No properties found
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerDetails;