const AdminToolCard = ({ icon, title, description }) => {
  return (
    // ===== Card =====
    <div className="group cursor-pointer rounded-2xl border border-[#E4EFE7] bg-white p-6 hover:shadow-lg">

      {/* Icon */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F3EC] text-[#164A41] group-hover:bg-[#F1B24A]">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-[16px] font-semibold text-[#1F2937]">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-2 text-[13px] text-[#6B7280]">
        {description}
      </p>

    </div>
  );
};

export default AdminToolCard;