import naIcon from "../../assets/NA-icon.svg";
import bedIcon from "../../assets/bed-icon.svg";
import bathIcon from "../../assets/bath-icon.svg";

const PropertyCard = ({ property }) => {
  const displayPrice =
    typeof property.price === "object" && property.price !== null
      ? `${property.price.currency} ${property.price.value?.toLocaleString()}`
      : property.price;

  const displayArea =
    property.details?.area || property.area || "N/A";

  const displayBeds =
    property.details?.bedrooms !== undefined &&
    property.details?.bedrooms !== null
      ? `${property.details.bedrooms} bed`
      : property.beds || "N/A";

  const displayBaths =
    property.details?.bathrooms !== undefined &&
    property.details?.bathrooms !== null
      ? `${property.details.bathrooms} bath`
      : property.baths || "N/A";

  const displayTag =
    property.tag || (property.type === "rent" ? "FOR RENT" : "FOR SALE");

  return (
    <div className="overflow-hidden rounded-[22px] border border-[#D9E2DB] bg-white shadow-[0_10px_28px_rgba(15,74,67,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(15,74,67,0.10)]">
      <div className="relative h-[230px] overflow-hidden bg-[#E7EFE9]">
        <span className="absolute left-4 top-4 z-10 rounded-full bg-[#F1B24A] px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-[#16332F] shadow-sm">
          {displayTag}
        </span>

        {property.image ? (
          <img
            src={property.image}
            alt={property.title}
            className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[13px] font-medium text-[#6B7A75]">
            No image available
          </div>
        )}
      </div>

      <div className="bg-white px-5 py-5">
        <h3 className="text-[18px] font-bold text-[#1B2B27]">
          {property.title}
        </h3>

        <p className="mt-2 text-[14px] text-[#6B7A75]">
          {property.location}
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <div className="flex items-center gap-1.5 rounded-full bg-[#EEF6F0] px-3 py-1.5 text-[11px] font-medium text-[#4F5F59]">
            <img
              src={naIcon}
              alt="Area"
              className="h-3.5 w-3.5 object-contain"
            />
            <span>{displayArea}</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-[#EEF6F0] px-3 py-1.5 text-[11px] font-medium text-[#4F5F59]">
            <img
              src={bedIcon}
              alt="Beds"
              className="h-3.5 w-3.5 object-contain"
            />
            <span>{displayBeds}</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-full bg-[#EEF6F0] px-3 py-1.5 text-[11px] font-medium text-[#4F5F59]">
            <img
              src={bathIcon}
              alt="Baths"
              className="h-3.5 w-3.5 object-contain"
            />
            <span>{displayBaths}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#E7ECE8] pt-5">
          <p className="text-[20px] font-extrabold text-[#0F4A43]">
            {displayPrice}
          </p>

          <button className="rounded-[12px] bg-[#0F4A43] px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#164A41]">
            View
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;