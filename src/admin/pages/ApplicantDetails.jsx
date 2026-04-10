import { useParams, useNavigate } from "react-router-dom";
import { applicantRequestData } from "../../data/applicantRequestData";
import { ArrowLeft, Home, UserRound } from "lucide-react";

const ApplicantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const applicant = applicantRequestData.find(
    (item) => item.id === Number(id)
  );

  if (!applicant) {
    return (
      <div className="rounded-2xl border border-[#E4EFE7] bg-white p-8 text-center shadow-sm">
        <h2 className="text-[24px] font-semibold text-[#1F2937]">
          Applicant not found
        </h2>
        <button
          onClick={() => navigate("/admin/applicants")}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#164A41] px-5 py-3 text-[14px] font-semibold text-white transition hover:bg-[#123b34]"
        >
          <ArrowLeft size={16} />
          Back to Applicants
        </button>
      </div>
    );
  }

  return (
    <div className="pb-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[13px] uppercase tracking-[0.14em] text-[#4D774E]">
            Applicant Management
          </p>
          <h1 className="mt-1 text-[32px] font-bold leading-tight text-[#1F2937]">
            Applicant Request Details
          </h1>
        </div>

        <button
          onClick={() => navigate("/admin/applicants")}
          className="inline-flex items-center gap-2 rounded-xl border border-[#D9E6DC] bg-white px-5 py-3 text-[14px] font-semibold text-[#164A41] transition hover:bg-[#F7FBF8]"
        >
          <ArrowLeft size={16} />
          Back
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F3EC] text-[#164A41]">
              <Home size={20} />
            </div>
            <div>
              <h2 className="text-[20px] font-semibold text-[#1F2937]">
                Requested Property
              </h2>
              <p className="text-[14px] text-[#6B7280]">
                Property preferences submitted by the applicant
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Title
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.title}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Property Type
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.propertyType}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Location
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.location}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Amenities
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.amenities}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D9E6DC] bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF4E5] text-[#F1B24A]">
              <UserRound size={20} />
            </div>
            <div>
              <h2 className="text-[20px] font-semibold text-[#1F2937]">
                Applicant Profile
              </h2>
              <p className="text-[14px] text-[#6B7280]">
                Contact information and request details
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Name
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.name}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Email
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.email}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Phone
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.phone}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Budget
              </p>
              <p className="mt-1 text-[16px] font-semibold text-[#1F2937]">
                {applicant.budget}
              </p>
            </div>

            <div className="rounded-xl bg-[#F7FBF8] p-4">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-[#6B7280]">
                Status
              </p>
              <span className="mt-2 inline-flex rounded-full bg-[#E8F3EC] px-3 py-1 text-[12px] font-semibold text-[#164A41]">
                {applicant.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApplicantDetails;