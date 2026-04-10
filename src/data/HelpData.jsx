import applicationIcon from "../assets/Application-icon.svg";
import sellerIcon from "../assets/seller-icon.svg";
import adminIcon from "../assets/admin-icon.svg";

export const helpSteps = [
  {
    id: 1,
    title: "Applicants submit their requirements",
    description:
      "Applicants fill out a simple form with budget, preferred area, property type, and key needs so the team can understand exactly what they are looking for.",
    icon: applicationIcon,
  },
  {
    id: 2,
    title: "Sellers add their property listings",
    description:
      "Sellers create property records through the dashboard with images, amenities, pricing details, and important listing information for review and matching.",
    icon: sellerIcon,
  },
  {
    id: 3,
    title: "Admin team reviews and matches",
    description:
      "The admin or agent team reviews both sides in the CRM, identifies suitable matches, follows up with the right people, and manages the process efficiently.",
    icon: adminIcon,
  },
];