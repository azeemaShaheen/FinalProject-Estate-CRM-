import { Link } from "react-router-dom";
import footerIcon from "../../assets/footer-icon.svg";

const PropertyFooter = () => {
  return (
    <footer className="bg-[#0F4A43] px-6 py-12 text-white">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        
        <div>
          <img
            src={footerIcon}
            alt="Hammer"
            className="h-9 w-auto object-contain"
          />

          <p className="mt-4 max-w-[320px] text-[14px] leading-7 text-[#CFE3DB]">
            Hammer Auction Property CRM — helping applicants and sellers
            connect through a clean and efficient platform.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            to="/properties"
            className="rounded-[12px] border border-[#CFE3DB] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-white hover:text-[#0F4A43]"
          >
            Refresh Listings
          </Link>

          <Link
            to="/applicant-request"
            className="rounded-[12px] bg-[#F1B24A] px-6 py-3 text-[14px] font-semibold text-[#16332F] transition hover:bg-[#E3A53D]"
          >
            Submit Request
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default PropertyFooter;