import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { listings } from "../../data/ListingData";

const EditProperty = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const property = listings.find((item) => String(item.id) === String(id));

  const [formData, setFormData] = useState({
    title: property?.title || "",
    description: property?.description || "Four bed terraced",
    category: property?.type || "Houses",
    price: property?.priceValue || 60000,
    epcRating: property?.epcRating || "C",
    councilTax: property?.councilTax || "0.00",
    sizeFt: property?.area || "",
    bedrooms: property?.beds || 4,
    bathrooms: property?.baths || 1,
    kitchens: property?.kitchens || 1,
    garages: property?.garages || 1,
    garageSize: property?.garageSize || "Double",
    yearBuilt: property?.yearBuilt || 1820,
    floors: property?.floors || 3,
    address: property?.address || property?.title || "10 Downing Street",
    postCode: property?.postCode || "SW1A 2AA",
    country: property?.country || "United Kingdom",
    city: property?.city || "London",
    mapLocation: property?.mapLocation || "",
  });

  const [amenities, setAmenities] = useState({
    heating: true,
    garages: true,
    swimmingPool: false,
    parking: false,
    lakeView: false,
    garden: true,
    disabledAccess: false,
    petFriendly: false,
    ceilingHeight: false,
    balcony: false,
    refrigerator: false,
    fireplace: false,
    wifi: false,
    tvCable: false,
    barbeque: false,
    laundry: false,
    dryer: false,
    lawn: false,
    elevator: false,
  });

  if (!property) {
    return (
      <div className="pb-8">
        <h1 className="mb-6 text-[42px] font-bold text-[#202020]">
          Edit Property
        </h1>

        <div className="rounded-[28px] bg-white p-8 shadow-sm">
          <p className="mb-6 text-[18px] text-[#666]">Property not found.</p>

          <Link
            to="/admin/properties"
            className="inline-flex rounded-[12px] border border-[#d8cfc8] px-6 py-3 text-[16px] font-semibold text-[#4b5563] transition hover:bg-[#f8f8f8]"
          >
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAmenityChange = (key) => {
    setAmenities((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Property Data:", formData, amenities);
    navigate("/admin/properties");
  };

  const amenityItems = [
    ["heating", "A/C & Heating"],
    ["garages", "Garages"],
    ["swimmingPool", "Swimming Pool"],
    ["parking", "Parking"],
    ["lakeView", "Lake View"],
    ["garden", "Garden"],
    ["disabledAccess", "Disabled Access"],
    ["petFriendly", "Pet Friendly"],
    ["ceilingHeight", "Ceiling Height"],
    ["balcony", "Balcony"],
    ["refrigerator", "Refrigerator"],
    ["fireplace", "Fireplace"],
    ["wifi", "Wifi"],
    ["tvCable", "TV Cable"],
    ["barbeque", "Barbeque"],
    ["laundry", "Laundry"],
    ["dryer", "Dryer"],
    ["lawn", "Lawn"],
    ["elevator", "Elevator"],
  ];

  return (
    <div className="pb-10">
      <div className="mb-8 flex items-center justify-between gap-4">
        <h1 className="text-[42px] font-bold text-[#202020]">Edit Property</h1>

        <Link
          to="/admin/properties"
          className="inline-flex rounded-[12px] border border-[#d8cfc8] px-5 py-3 text-[15px] font-semibold text-[#4b5563] transition hover:bg-[#f8f8f8]"
        >
          Back to Properties
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <section className="rounded-[24px] bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-[24px] font-bold text-[#202020]">Overview</h2>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Property Title*
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Description*
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                className="w-full rounded-[12px] border border-[#e7dfd8] px-4 py-4 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                  Category*
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
                >
                  <option>Houses</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                  <option>Flat</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                  Price*
                </label>
                <input
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
                />
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                  EPC Rating*
                </label>
                <select
                  name="epcRating"
                  value={formData.epcRating}
                  onChange={handleChange}
                  className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
                >
                  <option>A</option>
                  <option>B</option>
                  <option>C</option>
                  <option>D</option>
                  <option>E</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                  Council Tax*
                </label>
                <input
                  name="councilTax"
                  value={formData.councilTax}
                  onChange={handleChange}
                  className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[24px] bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-[24px] font-bold text-[#202020]">
            Listing Details
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Size in ft*
              </label>
              <input
                name="sizeFt"
                value={formData.sizeFt}
                onChange={handleChange}
                placeholder="Ex: 3,210 sqft"
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Bedrooms*
              </label>
              <select
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              >
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Bathrooms*
              </label>
              <select
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              >
                {[1, 2, 3, 4].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Kitchens*
              </label>
              <select
                name="kitchens"
                value={formData.kitchens}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              >
                {[1, 2, 3, 4].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Garages
              </label>
              <select
                name="garages"
                value={formData.garages}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              >
                {[0, 1, 2, 3].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Garage Size
              </label>
              <input
                name="garageSize"
                value={formData.garageSize}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Year Built*
              </label>
              <input
                name="yearBuilt"
                value={formData.yearBuilt}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Floors No*
              </label>
              <select
                name="floors"
                value={formData.floors}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="rounded-[24px] bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-[24px] font-bold text-[#202020]">
            Photo & Video Attachment
          </h2>

          <div className="space-y-4">
            <p className="text-[15px] font-semibold text-[#202020]">
              File Attachment*
            </p>

            <div className="w-[120px] rounded-[14px] border border-[#e7dfd8] p-3">
              <div className="mb-3 inline-flex rounded-full bg-[#1ca45c] px-3 py-1 text-[12px] font-bold text-white">
                Primary
              </div>

              <div className="mb-4 h-[80px] rounded-[10px] border border-[#ece7e2] bg-[#fafafa]" />

              <button
                type="button"
                className="w-full rounded-[10px] border border-[#f19999] py-2 text-[14px] font-semibold text-[#ef4444]"
              >
                Remove
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="rounded-[10px] bg-black px-5 py-3 text-[16px] font-semibold text-white"
              >
                + Upload File
              </button>

              <p className="text-[15px] text-[#7a7a7a]">
                Upload up to 10 images (.jpg,.jpeg,.png,.gif,.webp)
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-[24px] bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-[24px] font-bold text-[#202020]">
            Select Amenities
          </h2>

          <div className="grid grid-cols-2 gap-y-5 md:grid-cols-3 xl:grid-cols-5">
            {amenityItems.map(([key, label]) => (
              <label
                key={key}
                className="flex items-center gap-3 text-[16px] text-[#222]"
              >
                <input
                  type="checkbox"
                  checked={amenities[key]}
                  onChange={() => handleAmenityChange(key)}
                  className="h-4 w-4"
                />
                {label}
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-[24px] bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-[24px] font-bold text-[#202020]">
            Address & Location
          </h2>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Address*
              </label>
              <input
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Post Code*
              </label>
              <input
                name="postCode"
                value={formData.postCode}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Country*
              </label>
              <input
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                City*
              </label>
              <input
                name="city"
                value={formData.city}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-[15px] font-semibold text-[#202020]">
                Map Location*
              </label>
              <input
                name="mapLocation"
                value={formData.mapLocation}
                onChange={handleChange}
                className="h-[54px] w-full rounded-[12px] border border-[#e7dfd8] px-4 outline-none"
              />
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4">
          <button
            type="submit"
            className="rounded-[12px] bg-[#ff6b2c] px-6 py-3 text-[17px] font-semibold text-white transition hover:bg-[#e85f24]"
          >
            Update Property
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/properties")}
            className="text-[17px] font-semibold text-[#202020]"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProperty;