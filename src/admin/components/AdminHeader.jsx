const AdminHeader = () => {
  return (
    <header className="border-b border-[#1E5A50] bg-[#145247]">
      <div className="flex items-center justify-between px-8 py-5">
        {/* Left Side */}
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.22em] text-[#9DC88D]">
            Admin Panel
          </p>
          <h2 className="mt-1 text-[24px] font-bold text-white">
            Welcome back
          </h2>
        </div>

        {/* Right User Box */}
        <div className="flex items-center gap-3 rounded-[18px] border border-[#2B5C52] bg-[#1D564C] px-4 py-2 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F1B24A] text-[18px] font-bold text-[#17322D]">
            A
          </div>

          <div className="leading-tight">
            <p className="text-[16px] font-semibold text-white">Azeema</p>
            <p className="mt-1 text-[13px] text-[#CFE4D6]">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
