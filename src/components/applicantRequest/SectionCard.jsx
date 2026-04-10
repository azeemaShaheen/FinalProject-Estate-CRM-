const SectionCard = ({
  title,
  subtitle = "",
  children,
  light = false,
}) => {
  return (
    <div
      className={`rounded-2xl p-5 md:p-6 ${
        light
          ? "bg-[#F7FBF8]"
          : "border border-[#D9E6DC] bg-white shadow-sm"
      }`}
    >
      <div>
        <h2 className="text-[18px] font-semibold text-[#1F2937]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-[14px] text-[#6B7280]">
            {subtitle}
          </p>
        )}
      </div>

      <div className="mt-5">{children}</div>
    </div>
  );
};

export default SectionCard;