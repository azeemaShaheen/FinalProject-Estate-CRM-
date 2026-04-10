import { Link } from "react-router-dom";
import PropertyCard from "./PropertyCard";
import { listings } from "../../data/ListingData";

const ListingsSection = () => {
  const homeListings = listings.slice(0, 4);

  return (
    <section className="bg-[#F7FAF7] px-6 pb-16 pt-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6D8A6F]">
              Latest Properties
            </p>

            <h2 className="mt-3 text-[36px] font-extrabold leading-tight text-[#1B2B27] md:text-[56px]">
              New Listings
            </h2>

            <p className="mt-3 text-[16px] leading-7 text-[#6B7A75]">
              Latest live auction properties added by sellers.
            </p>
          </div>

          <Link
            to="/properties"
            className="inline-flex items-center justify-center rounded-[14px] bg-[#0F4A43] px-6 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#164A41]"
          >
            View All Properties ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {homeListings.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ListingsSection;