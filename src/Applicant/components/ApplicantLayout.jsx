import { Outlet } from "react-router-dom";
import ApplicantSidebar from "./ApplicantSidebar";
import ApplicantHeader from "./ApplicantHeader";

const ApplicantLayout = () => {
  return (
    <div className="bg-[#164A41]">
      <div className="flex min-h-screen">
        <ApplicantSidebar />

        <div className="min-w-0 flex min-h-screen flex-1 flex-col bg-[#F5F7F3]">
          <ApplicantHeader />

          <main className="flex-1 px-8 py-6 md:px-10 md:py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default ApplicantLayout;