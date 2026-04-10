import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/layout/Navbar";
import PropertyFooter from "../../components/layout/PropertyFooter";
import PropertyCard from "../../components/home/PropertyCard";
import { listings } from "../../data/ListingData";

const statusOptions = [
  { label: "All", value: "all" },
  { label: "Draft", value: "draft" },
  { label: "Live", value: "live" },
  { label: "Under Offer", value: "under-offer" },
  { label: "Sold", value: "sold" },
  { label: "Withdrawn", value: "withdrawn" },
  { label: "Archived", value: "archived" },
];

const Properties = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [status, setStatus] = useState(searchParams.get("status") || "all");
  const [city, setCity] = useState(searchParams.get("city") || "");
  const [sellerId, setSellerId] = useState(searchParams.get("seller") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("min") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("max") || "");

  const filteredListings = useMemo(() => {
    return listings.filter((property) => {
      const matchesStatus =
        status === "all" ? true : property.status === status;

      const matchesCity = city.trim()
        ? property.city.toLowerCase().includes(city.trim().toLowerCase())
        : true;

      const matchesSeller = sellerId.trim()
        ? property.sellerId.toLowerCase().includes(sellerId.trim().toLowerCase())
        : true;

      const parsedMin = minPrice !== "" ? Number(minPrice) : null;
      const parsedMax = maxPrice !== "" ? Number(maxPrice) : null;

      const matchesMin =
        parsedMin !== null && !Number.isNaN(parsedMin)
          ? property.priceValue >= parsedMin
          : true;

      const matchesMax =
        parsedMax !== null && !Number.isNaN(parsedMax)
          ? property.priceValue <= parsedMax
          : true;

      return (
        matchesStatus &&
        matchesCity &&
        matchesSeller &&
        matchesMin &&
        matchesMax
      );
    });
  }, [status, city, sellerId, minPrice, maxPrice]);

  const handleFilter = () => {
    const params = {};
    if (status && status !== "all") params.status = status;
    if (city.trim()) params.city = city.trim();
    if (sellerId.trim()) params.seller = sellerId.trim();
    if (minPrice !== "") params.min = minPrice;
    if (maxPrice !== "") params.max = maxPrice;

    setSearchParams(params);
  };

  const handleReset = () => {
    setStatus("all");
    setCity("");
    setSellerId("");
    setMinPrice("");
    setMaxPrice("");
    setSearchParams({});
  };

  return (
    <>
      <Navbar onOpenAuth={() => {}} />

      <section className="relative overflow-hidden bg-[#EEF3EE] px-6 py-12">
        <div className="absolute left-0 top-0 h-full w-[12%] bg-[#DCE9DF]" />
        <div className="absolute right-0 top-0 h-full w-[12%] bg-[#DCE9DF]" />

        <div className="relative mx-auto max-w-[1180px]">

          {/* HEADER */}
          <div className="rounded-[22px] border border-[#D9E2DB] bg-white px-6 py-6 shadow-[0_10px_30px_rgba(15,74,67,0.06)]">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-[32px] font-bold text-[#1B2B27]">
                  All Properties
                </h2>
                <p className="mt-2 text-[14px] text-[#6B7A75]">
                  Explore listings and filter by city, seller, status, and price.
                </p>
              </div>

              <div className="rounded-full bg-[#EEF6F0] px-4 py-1.5 text-[12px] font-semibold text-[#0F4A43]">
                {filteredListings.length} results
              </div>
            </div>
          </div>

          {/* FILTERS */}
          <div className="mt-6 rounded-[22px] border border-[#DCE6DE] bg-white px-5 py-6 shadow-sm">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-6">

              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="rounded-[12px] border border-[#DCE6DE] px-3 py-3 text-[13px] outline-none focus:border-[#0F4A43]"
              >
                {statusOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="rounded-[12px] border border-[#DCE6DE] px-3 py-3 text-[13px] outline-none focus:border-[#0F4A43]"
              />

              <input
                type="text"
                value={sellerId}
                onChange={(e) => setSellerId(e.target.value)}
                placeholder="Seller ID"
                className="rounded-[12px] border border-[#DCE6DE] px-3 py-3 text-[13px] outline-none focus:border-[#0F4A43]"
              />

              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min Price"
                className="rounded-[12px] border border-[#DCE6DE] px-3 py-3 text-[13px] outline-none focus:border-[#0F4A43]"
              />

              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max Price"
                className="rounded-[12px] border border-[#DCE6DE] px-3 py-3 text-[13px] outline-none focus:border-[#0F4A43]"
              />

              <button
                onClick={handleFilter}
                className="rounded-[12px] bg-[#0F4A43] px-4 py-3 text-[13px] font-semibold text-white hover:bg-[#164A41]"
              >
                Filter
              </button>
            </div>

            <div className="mt-4">
              <button
                onClick={handleReset}
                className="text-[13px] font-semibold text-[#0F4A43] hover:underline"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* LISTINGS */}
          {filteredListings.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredListings.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-[20px] border border-[#DCE6DE] bg-white px-6 py-14 text-center text-[15px] text-[#6B7A75]">
              No properties found for the selected filters.
            </div>
          )}
        </div>
      </section>

      <PropertyFooter />
    </>
  );
};

export default Properties;