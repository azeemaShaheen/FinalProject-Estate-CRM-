import { Link } from "react-router-dom";
import HelpCard from "./HelpCard";
import { helpSteps } from "../../data/HelpData";

const HowItWorksSection = () => {
  return (
    <section className="bg-[#EEF3EE] px-6 py-20">
      <div className="mx-auto max-w-[1180px]">
        <div className="text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6D8A6F]">
            How It Works
          </p>

          <h2 className="mt-3 text-[36px] font-extrabold leading-tight text-[#1B2B27] md:text-[56px]">
            How Hammer helps applicants & sellers
          </h2>

          <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-7 text-[#6B7A75]">
            A simple process designed around your Phase 1 flow, so sellers,
            applicants, and your team can move faster with less confusion.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {helpSteps.map((item) => (
            <HelpCard key={item.id} item={item} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/applicant-request"
            className="inline-flex items-center justify-center rounded-[14px] bg-[#0F4A43] px-8 py-3.5 text-[14px] font-semibold text-white transition hover:bg-[#164A41]"
          >
            Submit Applicant Requirement
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;