const ApplicantHeader = () => {
  return (
    <header className="flex items-center justify-between border-b border-[#245248] bg-[#164A41] px-6 py-4 md:px-8">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9DC88D]">
          Applicant Panel
        </p>
        <h1 className="mt-1 text-[20px] font-bold text-white md:text-[24px]">
          Welcome back
        </h1>
      </div>

      <div className="flex items-center gap-3 rounded-[18px] border border-[#2B5C52] bg-[#1D564C] px-3 py-2 shadow-sm">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F1B24A] text-[18px] font-bold text-[#17322D]">
          K
        </div>

        <div className="leading-tight">
          <p className="text-[15px] font-semibold text-white">Kashaf</p>
          <p className="text-[13px] text-[#CFE2D0]">Applicant</p>
        </div>
      </div>
    </header>
  );
};

export default ApplicantHeader;