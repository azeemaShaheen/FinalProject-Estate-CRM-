const AdminHeader = () => {
  return (
    // ===== Header =====
    <header className="sticky top-0 z-20 border-b border-[#DCE5DD] bg-white/90 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-4 xl:px-8">

        {/* ===== Title Section ===== */}
        <div>
          <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[#4D774E]">
            Admin Panel
          </p>
          <h2 className="mt-1 text-[24px] font-semibold text-[#1F2937]">
            Welcome back
          </h2>
        </div>

        {/* ===== User Box ===== */}
        <div className="flex items-center gap-3 rounded-2xl bg-[#164A41] px-4 py-2 shadow-md">

          {/* Avatar */}
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F1B24A] text-[18px] font-semibold text-[#164A41]">
            A
          </div>

          {/* User Info */}
          <div>
            <p className="text-[15px] font-semibold text-white leading-none">
              Azeema
            </p>
            <p className="mt-1 text-[13px] text-[#D1E5D3]">
              Administrator
            </p>
          </div>

        </div>
      </div>
    </header>
  );
};

export default AdminHeader;