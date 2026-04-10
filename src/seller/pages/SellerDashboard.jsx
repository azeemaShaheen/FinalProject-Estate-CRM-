import {
  Building2,
  BarChart3,
  Hourglass,
  Users,
  List,
} from "lucide-react";

const stats = [
  {
    title: "My Properties",
    value: 0,
    subtext: "Draft: 0 · Live: 0 · Sold: 0",
    icon: Building2,
    iconWrap: "bg-[#FFF4E4] text-[#164A41]",
  },
  {
    title: "Live Listings",
    value: 0,
    subtext: "Under Offer: 0",
    icon: BarChart3,
    iconWrap: "bg-[#4D774E] text-white",
  },
  {
    title: "Under Offer",
    value: 0,
    subtext: "Withdrawn: 0",
    icon: Hourglass,
    iconWrap: "bg-[#F1B24A] text-[#164A41]",
  },
  {
    title: "Matched Applicants",
    value: 0,
    subtext: "Applicants matched to your listings",
    icon: Users,
    iconWrap: "bg-[#164A41] text-white",
  },
];

const SellerDashboard = () => {
  return (
    <section>
      <div className="mb-6">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#4D774E]">
          Dashboard Overview
        </p>
        <h2 className="mt-2 text-[24px] font-bold text-[#164A41]">
          Seller Dashboard
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-[22px] border border-[#DDE7DD] bg-white px-5 py-5 shadow-[0_4px_14px_rgba(22,74,65,0.04)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[15px] text-[#6B7280]">{item.title}</p>
                  <h3 className="mt-3 text-[26px] font-bold leading-none text-[#164A41]">
                    {item.value}
                  </h3>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-[16px] ${item.iconWrap}`}
                >
                  <Icon size={22} />
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-6 text-[#6B7280]">
                {item.subtext}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[2.2fr_1fr]">
        <div className="rounded-[22px] border border-[#DDE7DD] bg-white p-5 shadow-[0_4px_14px_rgba(22,74,65,0.04)]">
          <div className="mb-4 flex items-start gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-[#FFF4E4] text-[#164A41]">
              <List size={20} />
            </div>

            <div>
              <h3 className="text-[16px] font-bold text-[#164A41]">
                Recent Properties
              </h3>
              <p className="mt-1 text-[14px] text-[#6B7280]">
                Quick view of your latest listings
              </p>
            </div>
          </div>

          <div className="rounded-[18px] border border-[#E7EFE6] bg-[#FAFCF8] px-5 py-9 text-[15px] text-[#8A948D]">
            No properties yet.
          </div>
        </div>

        <div className="rounded-[22px] border border-[#DDE7DD] bg-white p-5 shadow-[0_4px_14px_rgba(22,74,65,0.04)]">
          <h3 className="text-[16px] font-bold text-[#164A41]">
            Quick Actions
          </h3>
          <p className="mt-1 text-[14px] text-[#6B7280]">
            Manage your listings faster
          </p>

          <div className="mt-5 space-y-3">
            <button className="w-full rounded-[18px] bg-[#164A41] px-5 py-3.5 text-left text-[15px] font-semibold text-white transition hover:bg-[#123b34]">
              Add New Property
            </button>

            <button className="w-full rounded-[18px] border border-[#D9E4DA] bg-[#FFF4E4] px-5 py-3.5 text-left text-[15px] font-semibold text-[#164A41] transition hover:bg-[#fbeacc]">
              View My Properties
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SellerDashboard;