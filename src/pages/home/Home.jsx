import { useState } from "react";
import Navbar from "../../components/layout/Navbar";
import MainFooter from "../../components/layout/MainFooter";
import HeroSection from "../../components/home/HeroSection";
import ListingsSection from "../../components/home/ListingsSection";
import StripSection from "../../components/home/StripeSection";
import HowItWorksSection from "../../components/home/HowItWorksSection";
import AuthModal from "../../components/auth/AuthModal/Authmodal";

const Home = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7FAF7] text-[#1B2B27]">
      <Navbar onOpenAuth={() => setIsAuthOpen(true)} />

      <main>
        <HeroSection />
        <ListingsSection />
        <StripSection />
        <HowItWorksSection />
      </main>

      <MainFooter />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
};

export default Home;