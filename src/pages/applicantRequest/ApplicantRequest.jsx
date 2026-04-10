import { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import YourDetailsSection from "../../components/applicantRequest/YourDetailsSection";
import PropertyOverviewSection from "../../components/applicantRequest/PropertyOverviewSection";
import BudgetLocationSection from "../../components/applicantRequest/BudgetLocationSection";
import AmenitiesSection from "../../components/applicantRequest/AmenitiesSection";
import { initialApplicantFormData } from "../../data/applicantRequestData";

const ApplicantRequest = () => {
  const [formData, setFormData] = useState(initialApplicantFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAmenityChange = (amenity) => {
    setFormData((prev) => {
      const alreadySelected = prev.amenities.includes(amenity);

      return {
        ...prev,
        amenities: alreadySelected
          ? prev.amenities.filter((item) => item !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Applicant Request Submitted:", formData);
    alert("Applicant request submitted successfully!");
  };

  return (
    <>
      <Navbar onOpenAuth={() => {}} />

      <section className="relative overflow-hidden bg-[#EEF3EE] px-4 py-10 md:px-6 md:py-16">
        <div className="absolute left-0 top-0 h-full w-[12%] bg-[#DCE9DF]" />
        <div className="absolute right-0 top-0 h-full w-[12%] bg-[#DCE9DF]" />

        <div className="relative mx-auto max-w-[1100px]">
          <div className="overflow-hidden rounded-[32px] border border-[#D9E2DB] bg-[#F8FAF8] shadow-[0_22px_50px_rgba(15,74,67,0.08)]">
            <div className="border-b border-[#E2E9E3] bg-white/70 px-5 py-5 md:px-9">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center rounded-full bg-[#EEF6F0] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0F4A43]">
                  Applicant Request
                </span>

                <span className="inline-flex items-center rounded-full bg-[#FDF2DD] px-3 py-1 text-[12px] font-semibold text-[#8A5A08]">
                  Property Matching Form
                </span>
              </div>

              <div className="mt-5 max-w-[840px]">
                <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6D8A6F]">
                  Tell us what you need
                </p>

                <h1 className="mt-3 text-[34px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1B2B27] md:text-[64px]">
                  Tell us what kind of property you’re looking for
                </h1>

                <p className="mt-5 max-w-[720px] text-[16px] leading-8 text-[#61716A] md:text-[17px]">
                  Share your preferred property type, location, budget, and key
                  requirements so the team can review your request and connect
                  you with suitable options faster.
                </p>
              </div>
            </div>

            <div className="px-5 py-8 md:px-9 md:py-10">
              <div className="mb-8 grid gap-4 rounded-[22px] border border-[#DEE7E0] bg-white px-4 py-4 md:grid-cols-3 md:px-5">
                <div className="rounded-[16px] bg-[#F7FAF7] px-4 py-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6D8A6F]">
                    Step 1
                  </p>
                  <h3 className="mt-2 text-[16px] font-bold text-[#1B2B27]">
                    Your Details
                  </h3>
                  <p className="mt-1 text-[13px] leading-6 text-[#6B7A75]">
                    Add your contact details so the team can reach you easily.
                  </p>
                </div>

                <div className="rounded-[16px] bg-[#F7FAF7] px-4 py-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6D8A6F]">
                    Step 2
                  </p>
                  <h3 className="mt-2 text-[16px] font-bold text-[#1B2B27]">
                    Property Preferences
                  </h3>
                  <p className="mt-1 text-[13px] leading-6 text-[#6B7A75]">
                    Define the type, size, and features you want in a property.
                  </p>
                </div>

                <div className="rounded-[16px] bg-[#F7FAF7] px-4 py-4">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#6D8A6F]">
                    Step 3
                  </p>
                  <h3 className="mt-2 text-[16px] font-bold text-[#1B2B27]">
                    Budget & Location
                  </h3>
                  <p className="mt-1 text-[13px] leading-6 text-[#6B7A75]">
                    Tell us where you want to buy or rent and your budget range.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <YourDetailsSection formData={formData} onChange={handleChange} />

                <PropertyOverviewSection
                  formData={formData}
                  onChange={handleChange}
                />

                <BudgetLocationSection
                  formData={formData}
                  onChange={handleChange}
                />

                <AmenitiesSection
                  formData={formData}
                  onAmenityChange={handleAmenityChange}
                />

                <div className="flex flex-col gap-4 rounded-[22px] border border-[#DCE6DE] bg-white px-5 py-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-[16px] font-bold text-[#1B2B27]">
                      Ready to submit your request?
                    </h3>
                    <p className="mt-1 text-[14px] leading-7 text-[#6B7A75]">
                      Your request will be reviewed by the admin team and
                      matched against suitable listings.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-[14px] bg-[#0F4A43] px-8 py-4 text-[15px] font-semibold text-white transition hover:bg-[#164A41]"
                  >
                    Submit Applicant Request
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ApplicantRequest;