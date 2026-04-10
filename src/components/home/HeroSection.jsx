import { Link } from "react-router-dom";
import icon1 from "../../assets/Icon1.svg";
import icon2 from "../../assets/icon2.svg";
import icon3 from "../../assets/icon3.svg";

const stats = [
  {
    id: 1,
    title: "Active Properties",
    value: "4",
    icon: icon1,
  },
  {
    id: 2,
    title: "Registered Sellers",
    value: "5",
    icon: icon2,
  },
  {
    id: 3,
    title: "Registered Applicants",
    value: "6",
    icon: icon3,
  },
];

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#F3F6F2] pb-0 pt-0">
      <div className="absolute left-0 top-0 h-full w-[18%] bg-[#DCE9DF]" />
      <div className="absolute right-0 top-0 h-full w-[18%] bg-[#DCE9DF]" />

      <div className="relative mx-auto max-w-[1180px]">
        <div className="rounded-b-[26px] border border-[#D9E2DB] bg-[#F8FAF8] px-6 pb-12 pt-8 shadow-[0_18px_38px_rgba(15,74,67,0.08)] md:px-10">
          <div className="max-w-[820px]">
            <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6D8A6F]">
              Hammer Estate CRM
            </p>

            <h1 className="mt-4 max-w-[760px] text-[44px] font-extrabold leading-[1.08] text-[#1B2B27] md:text-[68px]">
              Match the right applicants with the right auction properties.
            </h1>

            <p className="mt-6 max-w-[620px] text-[17px] leading-8 text-[#5F6D67]">
              Sellers list once. Applicants submit requirements. Hammer CRM
              helps your team review, track, and match the right opportunities
              faster.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/properties"
                className="rounded-[12px] bg-[#0F4A43] px-6 py-[13px] text-[14px] font-semibold text-white transition hover:bg-[#164A41]"
              >
                Browse All Properties ↗
              </Link>

              <Link
                to="/applicant-request"
                className="rounded-[12px] bg-[#F1B24A] px-6 py-[13px] text-[14px] font-semibold text-[#16332F] transition hover:bg-[#E3A53D]"
              >
                Submit Applicant Requirement ↗
              </Link>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {stats.map((item) => (
              <div
                key={item.id}
                className="rounded-[18px] border border-[#D9E2DB] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(15,74,67,0.06)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[14px] bg-[#EEF6F0]">
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="h-5 w-5 object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-[13px] font-medium text-[#6B7A75]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-[24px] font-bold text-[#0F4A43]">
                      {item.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;