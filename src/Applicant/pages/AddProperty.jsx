import { useState } from "react";
import { Plus } from "lucide-react";

const amenityOptions = [
  "A/C & Heating",
  "Garages",
  "Swimming Pool",
  "Parking",
  "Lake View",
  "Garden",
  "Disabled Access",
  "Pet Friendly",
  "Ceiling Height",
  "Balcony",
  "Refrigerator",
  "Fireplace",
  "Wifi",
  "TV Cable",
  "Barbeque",
  "Laundry",
  "Dryer",
  "Lawn",
  "Elevator",
];

const inputClass =
  "h-[54px] w-full rounded-[14px] border border-[#D7E2D8] bg-white px-5 text-[16px] text-[#1F2937] outline-none transition focus:border-[#4D774E] focus:ring-2 focus:ring-[#9DC88D]/30";

const textareaClass =
  "w-full rounded-[14px] border border-[#D7E2D8] bg-white px-5 py-4 text-[16px] text-[#1F2937] outline-none transition focus:border-[#4D774E] focus:ring-2 focus:ring-[#9DC88D]/30";

const sectionClass =
  "rounded-[22px] border border-[#D7E2D8] bg-white p-6 shadow-sm md:p-8";

const labelClass =
  "mb-2 block text-[15px] font-semibold text-[#164A41]";

const AddProperty = () => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Apartments",
    reserve: "",
    guideFrom: "",
    guideTo: "",
    epcRating: "",
    councilTax: "",
    size: "",
    bedrooms: "0",
    bathrooms: "0",
    kitchens: "0",
    garages: "0",
    garageSize: "",
    yearBuilt: "",
    floorsNo: "Ground",
    address: "",
    postCode: "",
    county: "",
    city: "",
    mapLocation: "",
  });

  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAmenityChange = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((item) => item !== amenity)
        : [...prev, amenity]
    );
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles(files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Property:", {
      ...formData,
      amenities: selectedAmenities,
      files: selectedFiles,
    });
  };

  return (
    <section className="pb-10">
      <div className="mb-8 border-b border-[#D7E2D8] pb-6">
        <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#4D774E]">
          Property Management
        </p>
        <h1 className="mt-2 text-[30px] font-bold text-[#164A41]">
          Add New Property
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Overview */}
        <div className={sectionClass}>
          <h2 className="mb-8 text-[22px] font-bold text-[#164A41]">
            Overview
          </h2>

          <div className="grid gap-6">
            <div>
              <label className={labelClass}>Property Title*</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Your Property Name"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Description*</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="5"
                className={textareaClass}
                placeholder="Write a short property description"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>Category*</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Apartments</option>
                  <option>Bungalow</option>
                  <option>Houses</option>
                  <option>Industrial</option>
                  <option>Villas</option>
                  <option>Retirement</option>
                  <option>Park Home</option>
                  <option>Commercial</option>
                  <option>Land</option>
                  <option>Building Plot</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Reserve*</label>
                <input
                  type="text"
                  name="reserve"
                  value={formData.reserve}
                  onChange={handleChange}
                  placeholder="Your Price"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>Guide From*</label>
                <input
                  type="text"
                  name="guideFrom"
                  value={formData.guideFrom}
                  onChange={handleChange}
                  placeholder="Your Price"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Guide To*</label>
                <input
                  type="text"
                  name="guideTo"
                  value={formData.guideTo}
                  onChange={handleChange}
                  placeholder="Your Price"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>EPC Rating*</label>
                <select
                  name="epcRating"
                  value={formData.epcRating}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option value="">Select Rating</option>
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                  <option>D</option>
                  <option>E</option>
                  <option>F</option>
                  <option>G</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Council Tax*</label>
                <input
                  type="text"
                  name="councilTax"
                  value={formData.councilTax}
                  onChange={handleChange}
                  placeholder="Tax Rate"
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Listing Details */}
        <div className={sectionClass}>
          <h2 className="mb-8 text-[22px] font-bold text-[#164A41]">
            Listing Details
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className={labelClass}>Size in ft²*</label>
              <input
                type="text"
                name="size"
                value={formData.size}
                onChange={handleChange}
                placeholder="Ex: 3,210 sqft"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Bedrooms*</label>
              <select
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                className={inputClass}
              >
                {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num}>{num}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Bathrooms*</label>
              <select
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                className={inputClass}
              >
                {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num}>{num}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Kitchens*</label>
              <select
                name="kitchens"
                value={formData.kitchens}
                onChange={handleChange}
                className={inputClass}
              >
                {[0, 1, 2, 3, 4].map((num) => (
                  <option key={num}>{num}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Garages</label>
              <select
                name="garages"
                value={formData.garages}
                onChange={handleChange}
                className={inputClass}
              >
                {[0, 1, 2, 3, 4].map((num) => (
                  <option key={num}>{num}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>Garage Size</label>
              <input
                type="text"
                name="garageSize"
                value={formData.garageSize}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Year Built*</label>
              <input
                type="text"
                name="yearBuilt"
                value={formData.yearBuilt}
                onChange={handleChange}
                placeholder="Year built"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Floors No*</label>
              <select
                name="floorsNo"
                value={formData.floorsNo}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Ground</option>
                <option>1st Floor</option>
                <option>2nd Floor</option>
                <option>3rd Floor</option>
                <option>4th Floor</option>
              </select>
            </div>
          </div>
        </div>

        {/* Photo & Video */}
        <div className={sectionClass}>
          <h2 className="mb-8 text-[22px] font-bold text-[#164A41]">
            Photo & Video Attachment
          </h2>

          <div>
            <label className={labelClass}>File Attachment*</label>

            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-[12px] bg-[#4D774E] px-5 py-3 text-[16px] font-semibold text-white transition hover:bg-[#3E6140]">
                <Plus size={18} />
                Upload File
                <input
                  type="file"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <p className="text-[15px] text-[#6B7280]">
                Upload up to 10 images (.jpg, .jpeg, .png, .gif, .webp)
              </p>
            </div>

            {selectedFiles.length > 0 && (
              <div className="mt-4 rounded-[12px] border border-[#D7E2D8] bg-[#F7FBF7] p-4">
                <p className="mb-2 text-[15px] font-semibold text-[#164A41]">
                  Selected Files:
                </p>
                <ul className="space-y-1 text-[14px] text-[#4B5563]">
                  {selectedFiles.map((file, index) => (
                    <li key={index}>{file.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Amenities */}
        <div className={sectionClass}>
          <h2 className="mb-8 text-[22px] font-bold text-[#164A41]">
            Select Amenities
          </h2>

          <div className="grid gap-y-5 md:grid-cols-2 xl:grid-cols-5">
            {amenityOptions.map((amenity) => (
              <label
                key={amenity}
                className="flex items-center gap-3 text-[15px] font-medium text-[#1F2937]"
              >
                <input
                  type="checkbox"
                  checked={selectedAmenities.includes(amenity)}
                  onChange={() => handleAmenityChange(amenity)}
                  className="h-4 w-4 rounded border-[#B7CDB9] text-[#4D774E] focus:ring-[#9DC88D]"
                />
                {amenity}
              </label>
            ))}
          </div>
        </div>

        {/* Address & Location */}
        <div className={sectionClass}>
          <h2 className="mb-8 text-[22px] font-bold text-[#164A41]">
            Address & Location
          </h2>

          <div className="grid gap-6">
            <div>
              <label className={labelClass}>Address*</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="145/A, Ranchview"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Post Code*</label>
              <input
                type="text"
                name="postCode"
                value={formData.postCode}
                onChange={handleChange}
                placeholder="Enter Postcode"
                className={inputClass}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>County*</label>
                <input
                  type="text"
                  name="county"
                  value={formData.county}
                  onChange={handleChange}
                  placeholder="Enter County"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>City*</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City Name"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Map Location*</label>
              <input
                type="text"
                name="mapLocation"
                value={formData.mapLocation}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="rounded-[14px] bg-[#F1B24A] px-8 py-3 text-[16px] font-semibold text-[#164A41] transition hover:bg-[#DEA03C]"
          >
            Submit Property
          </button>

          <button
            type="button"
            className="rounded-[14px] border border-[#D7E2D8] bg-white px-6 py-3 text-[16px] font-semibold text-[#4B5563] transition hover:bg-[#F7FAF7]"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

export default AddProperty;