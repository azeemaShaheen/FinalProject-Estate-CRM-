import SectionCard from "./SectionCard";
import FormInput from "./FormInput";

const YourDetailsSection = ({ formData, onChange }) => {
  return (
    <SectionCard
      title="Your Details"
      subtitle="Provide your basic contact information"
      light
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <FormInput
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          onChange={onChange}
          required
        />

        <FormInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={onChange}
          required
        />

        <FormInput
          label="Contact Number"
          name="contactNumber"
          value={formData.contactNumber}
          onChange={onChange}
        />

        <FormInput
          label="Preferred City"
          name="preferredCity"
          value={formData.preferredCity}
          onChange={onChange}
        />
      </div>
    </SectionCard>
  );
};

export default YourDetailsSection;