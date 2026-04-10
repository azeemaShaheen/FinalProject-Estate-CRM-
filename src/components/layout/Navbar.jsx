import { Link } from "react-router-dom";
import logo from "../../assets/LOGO.png";

const Navbar = ({ onOpenAuth }) => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#DCE5DD] bg-[#F8FAF8]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[92px] max-w-[1600px] items-center justify-between px-8 lg:px-12">
        <div className="flex items-center gap-12">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Hammer Logo"
              className="h-[58px] w-auto object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            <Link
              to="/"
              className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#31443F] transition hover:text-[#0F4A43]"
            >
              Home
            </Link>

            <Link
              to="/applicant-request"
              className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#31443F] transition hover:text-[#0F4A43]"
            >
              Applicant Request
            </Link>

            <Link
              to="/properties"
              className="text-[14px] font-semibold uppercase tracking-[0.04em] text-[#31443F] transition hover:text-[#0F4A43]"
            >
              Properties
            </Link>
          </nav>
        </div>

        <button
          onClick={() => {
            console.log("navbar button clicked");
            onOpenAuth();
          }}
          className="rounded-full bg-[#0F4A43] px-6 py-3 text-[14px] font-semibold text-white transition hover:bg-[#164A41]"
        >
          Login / Sign up
        </button>
      </div>
    </header>
  );
};

export default Navbar;