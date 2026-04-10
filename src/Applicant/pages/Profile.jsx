import { useState } from "react";
import { Camera, Plus, MapPin } from "lucide-react";

const inputClass =
  "h-[54px] w-full rounded-[14px] border border-[#D7E2D8] bg-white px-5 text-[16px] text-[#1F2937] outline-none transition focus:border-[#4D774E] focus:ring-2 focus:ring-[#9DC88D]/30";

const textareaClass =
  "w-full rounded-[14px] border border-[#D7E2D8] bg-white px-5 py-4 text-[16px] text-[#1F2937] outline-none transition focus:border-[#4D774E] focus:ring-2 focus:ring-[#9DC88D]/30";

const sectionClass =
  "rounded-[22px] border border-[#D7E2D8] bg-white p-6 shadow-sm md:p-8";

const labelClass =
  "mb-2 block text-[14px] font-semibold text-[#164A41]";

const ApplicantProfile = () => {
  const [formData, setFormData] = useState({
    username: "KashafHamayun",
    firstName: "Kashaf",
    lastName: "Hamayun",
    email: "kashaf123@gmail.com",
    position: "Agent",
    phone: "+880 01723801729",
    website: "http://somename.com",
    about: "About your profile",
    address: "bsti wah cantt",
    country: "Pakistan",
    city: "Wah Cantt",
    zipCode: "27080",
    state: "Maine",
    mapLocation: "",
  });

  const [socialLinks, setSocialLinks] = useState([
    { id: 1, value: "" },
    { id: 2, value: "" },
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (id, value) => {
    setSocialLinks((prev) =>
      prev.map((item) => (item.id === id ? { ...item, value } : item))
    );
  };

  const addMoreLink = () => {
    setSocialLinks((prev) => [
      ...prev,
      { id: Date.now(), value: "" },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Profile Data:", { ...formData, socialLinks });
  };

  return (
    <section className="pb-10">
      {/* Header */}
      <div className="mb-8 border-b border-[#D7E2D8] pb-6">
        <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#4D774E]">
          Account Settings
        </p>
        <h1 className="mt-2 text-[30px] font-bold text-[#164A41]">
          My Profile
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className={sectionClass}>
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[16px] bg-[#EAF3EA] text-[#164A41]">
              <Camera size={26} />
            </div>

            <button
              type="button"
              className="rounded-[12px] bg-[#4D774E] px-5 py-2.5 text-[14px] font-semibold text-white transition hover:bg-[#3E6140]"
            >
              Upload Photo
            </button>

            <button
              type="button"
              className="text-[14px] font-medium text-[#C75B39] hover:underline"
            >
              Remove
            </button>
          </div>

          <div className="grid gap-6">
            <div>
              <label className={labelClass}>Username*</label>
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>First Name*</label>
                <input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Last Name*</label>
                <input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>Email*</label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Position*</label>
                <select
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>Agent</option>
                  <option>Agency</option>
                </select>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label className={labelClass}>Phone*</label>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Website</label>
                <input
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>About</label>
              <textarea
                name="about"
                value={formData.about}
                onChange={handleChange}
                rows="5"
                className={textareaClass}
              />
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className={sectionClass}>
          <h2 className="mb-6 text-[20px] font-bold text-[#164A41]">
            Social Links
          </h2>

          <div className="space-y-5">
            {socialLinks.map((item, index) => (
              <div key={item.id}>
                <label className={labelClass}>
                  Link {index + 1}
                </label>
                <input
                  value={item.value}
                  onChange={(e) =>
                    handleSocialChange(item.id, e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            ))}

            <button
              type="button"
              onClick={addMoreLink}
              className="inline-flex items-center gap-2 rounded-[12px] bg-[#4D774E] px-4 py-2 text-[14px] font-semibold text-white hover:bg-[#3E6140]"
            >
              <Plus size={16} />
              Add Link
            </button>
          </div>
        </div>

        {/* Address */}
        <div className={sectionClass}>
          <h2 className="mb-6 text-[20px] font-bold text-[#164A41]">
            Address
          </h2>

          <div className="grid gap-6">
            <input name="address" value={formData.address} onChange={handleChange} className={inputClass} />

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              <input name="country" value={formData.country} onChange={handleChange} className={inputClass} />
              <input name="city" value={formData.city} onChange={handleChange} className={inputClass} />
              <input name="zipCode" value={formData.zipCode} onChange={handleChange} className={inputClass} />
              <input name="state" value={formData.state} onChange={handleChange} className={inputClass} />
            </div>

            <div className="relative">
              <input
                name="mapLocation"
                value={formData.mapLocation}
                onChange={handleChange}
                className={inputClass}
              />
              <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
            </div>

            <div className="rounded-[16px] border border-[#D7E2D8] bg-[#F7FBF7] p-10 text-center text-[#6B7280]">
              Map Preview
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-4">
          <button className="rounded-[12px] bg-[#F1B24A] px-6 py-2.5 text-[15px] font-semibold text-[#164A41] hover:bg-[#DEA03C]">
            Save Changes
          </button>

          <button
            type="button"
            className="rounded-[12px] border border-[#D7E2D8] px-6 py-2.5 text-[15px] font-medium text-[#4B5563] hover:bg-[#F7FAF7]"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

export default ApplicantProfile;