const StatCard = ({ title, value, icon, iconBg }) => {
  return (
    <div className="rounded-2xl border border-[#E4EFE7] bg-white px-5 py-5 shadow-sm hover:shadow-md">

      <div className="flex items-center justify-between">
        
        {/* Text */}
        <div>
          <p className="text-[14px] font-medium text-[#6B7280]">{title}</p>
          <h3 className="mt-2 text-[36px] font-bold text-[#1F2937]">
            {value}
          </h3>
        </div>

        {/* Icon */}
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl text-white"
          style={{ backgroundColor: iconBg }}
        >
          {icon}
        </div>

      </div>
    </div>
  );
};

export default StatCard;