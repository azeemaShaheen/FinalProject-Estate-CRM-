const HelpCard = ({ item }) => {
  return (
    <div className="rounded-[20px] border border-[#D9E2DB] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(15,74,67,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(15,74,67,0.10)]">
      <div className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-[#D7E6DA] bg-[#EEF6F0]">
        <img
          src={item.icon}
          alt={item.title}
          className="h-5 w-5 object-contain"
        />
      </div>

      <h3 className="mt-5 text-[17px] font-semibold text-[#1B2B27]">
        {item.title}
      </h3>

      <p className="mt-3 text-[14px] leading-6 text-[#6B7A75]">
        {item.description}
      </p>
    </div>
  );
};

export default HelpCard;