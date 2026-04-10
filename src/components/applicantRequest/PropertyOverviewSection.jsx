import SectionCard from "./SectionCard";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import FormTextarea from "./FormTextarea";
import {
  lookingForOptions,
  propertyTypeOptions,
  currencyOptions,
  epcRatingOptions,
} from "../../data/applicantRequestData";

const PropertyOverviewSection = ({ formData, onChange }) => {
  return (
    <SectionCard
      title="Property Overview"
      subtitle="Add the main property requirements and preferences"
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        <FormInput
          label="Short Title"
          name="shortTitle"
          value={formData.shortTitle}
          onChange={onChange}
          placeholder="e.g. 3 bed family home with garden"
          className="md:col-span-6"
        />

        <FormSelect
          label="Looking For"
          name="lookingFor"
          value={formData.lookingFor}
          onChange={onChange}
          options={lookingForOptions}
          className="md:col-span-3"
        />

        <FormSelect
          label="Property Type"
          name="propertyType"
          value={formData.propertyType}
          onChange={onChange}
          options={propertyTypeOptions}
          required
          className="md:col-span-3"
        />

        <FormSelect
          label="Currency"
          name="currency"
          value={formData.currency}
          onChange={onChange}
          options={currencyOptions}
          required
          className="md:col-span-3"
        />

        <FormInput
          label="Bedrooms (min)"
          name="bedrooms"
          type="number"
          value={formData.bedrooms}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Bathrooms (min)"
          name="bathrooms"
          type="number"
          value={formData.bathrooms}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Kitchens"
          name="kitchens"
          type="number"
          value={formData.kitchens}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Garages"
          name="garages"
          type="number"
          value={formData.garages}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Garage Size"
          name="garageSize"
          value={formData.garageSize}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Floors"
          name="floors"
          type="number"
          value={formData.floors}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Min. Size (sqft)"
          name="minSize"
          type="number"
          value={formData.minSize}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormInput
          label="Minimum Year Built"
          name="minimumYearBuilt"
          type="number"
          value={formData.minimumYearBuilt}
          onChange={onChange}
          className="md:col-span-3"
        />

        <FormSelect
          label="EPC Rating"
          name="epcRating"
          value={formData.epcRating}
          onChange={onChange}
          options={epcRatingOptions}
          required
          className="md:col-span-3"
        />

        <FormTextarea
          label="Additional Description"
          name="additionalDescription"
          value={formData.additionalDescription}
          onChange={onChange}
          placeholder="Anything else that’s important to you (schools, views, street, etc.)"
          className="md:col-span-12"
        />
      </div>
    </SectionCard>
  );
};

export default PropertyOverviewSection;