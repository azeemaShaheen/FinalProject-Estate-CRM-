import SectionCard from "./SectionCard";
import FormInput from "./FormInput";

const BudgetLocationSection = ({ formData, onChange }) => {
  return (
    <SectionCard
      title="Budget & Location"
      subtitle="Define budget range and preferred location details"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <FormInput
          label="Budget Min"
          name="budgetMin"
          type="number"
          value={formData.budgetMin}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Budget Max"
          name="budgetMax"
          type="number"
          value={formData.budgetMax}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Country"
          name="country"
          value={formData.country}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="County / Region"
          name="countyRegion"
          value={formData.countyRegion}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Preferred Address / Areas"
          name="preferredAddress"
          value={formData.preferredAddress}
          onChange={onChange}
          className="md:col-span-12"
        />

        <FormInput
          label="Postal Code"
          name="postalCode"
          value={formData.postalCode}
          onChange={onChange}
          className="md:col-span-4"
        />

        <FormInput
          label="Council Tax (if relevant)"
          name="councilTax"
          value={formData.councilTax}
          onChange={onChange}
          className="md:col-span-4"
        />

        <FormInput
          label="Map Location (lat,lon or URL)"
          name="mapLocation"
          value={formData.mapLocation}
          onChange={onChange}
          className="md:col-span-4"
        />
      </div>
    </SectionCard>
  );
};

export default BudgetLocationSection;