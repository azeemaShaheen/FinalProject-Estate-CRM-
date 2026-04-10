const RecentActivityItem = ({ initial, name, role, roleBg, text, time }) => {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-[#E4EFE7] bg-white p-4 hover:shadow-sm">
      
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E8F3EC] text-[16px] font-semibold text-[#164A41]">
        {initial}
      </div>

      <div className="min-w-0">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <h5 className="text-[16px] font-semibold leading-none text-[#1F2937]">
            {name}
          </h5>

          <span
            className="rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-white"
            style={{ backgroundColor: roleBg }}
          >
            {role}
          </span>
        </div>

        <p className="text-[14px] leading-6 text-[#6B7280]">{text}</p>
        <p className="mt-2 text-[12px] font-medium text-[#9CA3AF]">{time}</p>
      </div>
    </div>
  );
};

export default RecentActivityItem;