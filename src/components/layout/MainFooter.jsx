import { Link } from "react-router-dom";
import footerIcon from "../../assets/footer-icon.svg";

const FacebookIcon = () => (
  <svg fill="currentColor" viewBox="0 0 320 512" className="h-4 w-4">
    <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
  </svg>
);

const InstagramIcon = () => (
  <svg fill="currentColor" viewBox="0 0 448 512" className="h-4 w-4">
    <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141z" />
  </svg>
);

const XIcon = () => (
  <svg fill="currentColor" viewBox="0 0 512 512" className="h-4 w-4">
    <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48z" />
  </svg>
);

const Footer = ({ showPropertyActions = false }) => {
  return (
    <footer className="bg-[#0F4A43] text-white">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 md:grid-cols-[1.2fr_1fr_1fr]">
        <div className="border-b border-r border-[#1E5F56] px-10 py-16 md:border-b-0">
          <img src={footerIcon} alt="Hammer" className="mb-6 h-9" />

          <p className="max-w-[300px] text-[14px] leading-7 text-[#CFE3DB]">
            Hammer Auction Property CRM — manage applicants, sellers, and
            property workflows in one clean system.
          </p>

          {showPropertyActions && (
            <div className="mt-8 flex gap-3">
              <Link
                to="/properties"
                className="rounded-[12px] border border-[#CFE3DB] px-5 py-3 text-[14px] font-semibold text-white hover:bg-white hover:text-[#0F4A43]"
              >
                Refresh Listings
              </Link>

              <Link
                to="/applicant-request"
                className="rounded-[12px] bg-[#F1B24A] px-5 py-3 text-[14px] font-semibold text-[#16332F] hover:bg-[#E3A53D]"
              >
                Submit Request
              </Link>
            </div>
          )}

          <div className="mt-10">
            <p className="mb-3 text-[11px] uppercase tracking-[0.1em] text-[#A8C7BE]">
              Contact
            </p>

            <a
              href="mailto:info@Hammer.com"
              className="text-[28px] font-semibold text-white hover:text-[#F1B24A]"
            >
              info@Hammer.com
            </a>
          </div>

          <div className="mt-8 flex gap-5 text-[#CFE3DB]">
            <a href="#" className="hover:text-[#F1B24A]">
              <FacebookIcon />
            </a>
            <a href="#" className="hover:text-[#F1B24A]">
              <XIcon />
            </a>
            <a href="#" className="hover:text-[#F1B24A]">
              <InstagramIcon />
            </a>
          </div>
        </div>

        <div className="border-b border-r border-[#1E5F56] px-12 py-16 md:border-b-0">
          <h3 className="mb-8 text-[24px] font-bold text-white">Product</h3>

          <div className="space-y-5">
            <Link
              to="/applicant-request"
              className="block text-[#CFE3DB] hover:text-[#F1B24A]"
            >
              Applicant Request
            </Link>

            <Link
              to="/properties"
              className="block text-[#CFE3DB] hover:text-[#F1B24A]"
            >
              Browse Properties
            </Link>
          </div>
        </div>

        <div className="px-12 py-16">
          <h3 className="mb-8 text-[24px] font-bold text-white">
            Quick Links
          </h3>

          <div className="space-y-5">
            <Link to="/" className="block text-[#CFE3DB] hover:text-[#F1B24A]">
              Home
            </Link>

            <Link
              to="/login"
              className="block text-[#CFE3DB] hover:text-[#F1B24A]"
            >
              Login / Sign up
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;