import { Routes, Route } from "react-router-dom";

// Public Pages
import Home from "../pages/home/Home";
import Properties from "../pages/properties/Properties";
import ApplicantRequest from "../pages/applicantRequest/ApplicantRequest";
import AuthModal from "../components/auth/AuthModal/Authmodal";

// Admin Layout + Pages
import AdminLayout from "../admin/components/AdminLayout";
import Dashboard from "../admin/pages/Dashboard";
import AdminProperties from "../admin/pages/AdminProperties";
import PropertyDetails from "../admin/pages/PropertyDetails";
import EditProperty from "../admin/pages/EditProperty";
import Sellers from "../admin/pages/Sellers";
import SellerDetails from "../admin/pages/SellerDetails";
import EditSeller from "../admin/pages/EditSeller";
import AddSeller from "../admin/pages/AddSeller";
import ApplicantRequestsAdmin from "../admin/pages/ApplicantRequestsAdmin";
import ApplicantDetails from "../admin/pages/ApplicantDetails";
import EditApplicant from "../admin/pages/EditApplicant";
import ApplicantBroadcast from "../admin/pages/ApplicantBroadcast";
import Reports from "../admin/pages/Reports";
import DataTools from "../admin/pages/DataTools";
import UserActivity from "../admin/pages/UserActivity";
import UserRoles from "../admin/pages/UserRoles";
import Permissions from "../admin/pages/Permissions";

// Applicant Layout + Pages
import ApplicantLayout from "../Applicant/components/ApplicantLayout";
import ApplicantDashboard from "../Applicant/pages/Dashboard";
import ApplicantProfile from "../Applicant/pages/Profile";
import AddProperty from "../Applicant/pages/AddProperty";
import MyProperties from "../Applicant/pages/MyProperties";

// Seller Layout + Pages
import SellerLayout from "../seller/components/SellerLayout";
import SellerDashboard from "../seller/pages/SellerDashboard";

// Temporary pages
const SavedProperties = () => <div>Saved Properties</div>;

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/properties" element={<Properties />} />
      <Route path="/applicant-request" element={<ApplicantRequest />} />
      <Route path="/login" element={<AuthModal isOpen={true} onClose={() => {}} />} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />

        <Route path="properties" element={<AdminProperties />} />
        <Route path="properties/:id" element={<PropertyDetails />} />
        <Route path="edit-property/:id" element={<EditProperty />} />

        <Route path="sellers" element={<Sellers />} />
        <Route path="sellers/:id" element={<SellerDetails />} />
        <Route path="sellers/edit/:id" element={<EditSeller />} />
        <Route path="sellers/add" element={<AddSeller />} />

        <Route path="applicants" element={<ApplicantRequestsAdmin />} />
        <Route path="applicants/:id" element={<ApplicantDetails />} />
        <Route path="applicants/edit/:id" element={<EditApplicant />} />

        <Route path="applicant-broadcast" element={<ApplicantBroadcast />} />
        <Route path="reports" element={<Reports />} />
        <Route path="data-tools" element={<DataTools />} />
        <Route path="activity" element={<UserActivity />} />
        <Route path="user-roles" element={<UserRoles />} />
        <Route path="permissions" element={<Permissions />} />
      </Route>

      {/* Applicant Routes */}
      <Route path="/applicant" element={<ApplicantLayout />}>
        <Route index element={<ApplicantDashboard />} />
        <Route path="dashboard" element={<ApplicantDashboard />} />
        <Route path="profile" element={<ApplicantProfile />} />

        <Route path="properties" element={<AdminProperties />} />
        <Route path="sellers" element={<Sellers />} />
        <Route path="sellers/:id" element={<SellerDetails />} />
        <Route path="applications" element={<ApplicantRequestsAdmin />} />
        <Route path="reports" element={<Reports />} />
        <Route path="data-tools" element={<DataTools />} />

        <Route path="saved" element={<SavedProperties />} />
        <Route path="add-property" element={<AddProperty />} />
        <Route path="my-properties" element={<MyProperties />} />
      </Route>

      {/* Seller Routes */}
      <Route path="/seller" element={<SellerLayout />}>
        <Route index element={<SellerDashboard />} />
        <Route path="dashboard" element={<SellerDashboard />} />

        <Route path="profile" element={<ApplicantProfile />} />
        <Route path="properties" element={<MyProperties />} />
        <Route path="add-property" element={<AddProperty />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;