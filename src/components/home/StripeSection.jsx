const StripSection = () => {
  return (
    <section className="relative h-[150px] overflow-hidden bg-[#F7FAF7]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#F7FAF7] via-[#EEF3EE] to-[#E3ECE5]" />

      <div className="absolute left-0 top-0 h-full w-[22%] bg-[#DCE9DF]" />
      <div className="absolute right-0 top-0 h-full w-[22%] bg-[#DCE9DF]" />

      <div className="absolute inset-x-0 top-1/2 mx-auto h-[1px] w-[82%] -translate-y-1/2 bg-[#C9D8CD]" />

      <div className="absolute left-1/2 top-1/2 flex h-[54px] w-[54px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8E3DA] bg-white shadow-[0_8px_20px_rgba(15,74,67,0.08)]">
        <div className="h-[12px] w-[12px] rounded-full bg-[#F1B24A]" />
      </div>
    </section>
  );
};

export default StripSection;