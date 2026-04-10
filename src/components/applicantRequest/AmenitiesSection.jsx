import SectionCard from "./SectionCard";
import { amenityOptions } from "../../data/applicantRequestData";

const AmenitiesSection = ({ formData, onAmenityChange }) => {
  return (
    <SectionCard title="Desired Amenities">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
        {amenityOptions.map((amenity) => {
          const isChecked = formData.amenities.includes(amenity);

          return (
            <label
              key={amenity}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[14px] transition ${
                isChecked
                  ? "border-[#CFE2D4] bg-[#F4FAF6] text-[#164A41]"
                  : "border-[#E4EFE7] bg-white text-[#4B5563] hover:bg-[#F9FBFA]"
              }`}
            >
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => onAmenityChange(amenity)}
                className="h-4 w-4 rounded border-[#C8D8CC] accent-[#164A41]"
              />
              <span className="font-medium">{amenity}</span>
            </label>
          );
        })}
      </div>
    </SectionCard>
  );
};

export default AmenitiesSection;