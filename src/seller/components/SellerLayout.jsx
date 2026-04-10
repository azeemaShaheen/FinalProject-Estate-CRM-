import { Outlet } from "react-router-dom";
import SellerSidebar from "./SellerSidebar";
import SellerHeader from "./SellerHeader";

const SellerLayout = () => {
  return (
    <div className="flex h-screen overflow-hidden bg-[#F3F6F2]">
      <SellerSidebar />

      <main className="flex flex-1 flex-col overflow-hidden">
        <SellerHeader />

        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1240px] px-6 py-6">
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default SellerLayout;