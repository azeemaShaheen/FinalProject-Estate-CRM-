import { useState } from "react";
import Login from "../Login/Login";
import SignUp from "../SignUp/SignUp";

const AuthModal = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState("login");

  if (!isOpen) return null;

  const handleSignupSuccess = () => {
    setActiveTab("login");
  };

  return (
    <div className="fixed inset-0 z-[999] overflow-y-auto bg-[#0B1F1A]/55 px-4 py-6 backdrop-blur-sm">
      <div className="flex min-h-full items-start justify-center md:items-center">
        <div className="relative my-4 w-full max-w-[1120px] overflow-hidden rounded-[32px] border border-[#D9E2DB] bg-[#F5F7F4] shadow-[0_24px_70px_rgba(7,20,17,0.28)]">
          <button
            onClick={onClose}
            className="absolute right-5 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D7DED8] bg-white text-[30px] leading-none text-[#5F6B66] transition hover:border-[#0F4A43] hover:text-[#0F4A43]"
          >
            ×
          </button>

          <div className="grid lg:grid-cols-[420px_1fr]">
            <div className="relative hidden overflow-hidden bg-[#0F4A43] px-10 py-12 lg:flex lg:flex-col lg:justify-between">
              <div>
                <div className="inline-flex items-center rounded-full border border-[#2D6A60] bg-[#164A41] px-4 py-2 text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F1B24A]">
                  Hammer Estate
                </div>

                <h2 className="mt-8 max-w-[280px] text-[46px] font-extrabold leading-[1.05] text-white">
                  Find property with confidence.
                </h2>

                <p className="mt-5 max-w-[320px] text-[17px] leading-8 text-[#D8E6DE]">
                  A clean real estate experience for buyers, sellers, and admins.
                  Simple flows, strong structure, and a premium visual feel.
                </p>
              </div>

              <div className="space-y-4">
                <div className="rounded-[22px] border border-[#2B6259] bg-[#164A41]/90 p-5">
                  <p className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#9DC88D]">
                    Why this works
                  </p>
                  <ul className="mt-4 space-y-3 text-[15px] text-[#ECF4EF]">
                    <li>• Clean login and signup flow</li>
                    <li>• Consistent with your admin dashboard theme</li>
                    <li>• Strong contrast and better visual hierarchy</li>
                  </ul>
                </div>

                <div className="flex gap-3">
                  <div className="h-3 w-3 rounded-full bg-[#F1B24A]" />
                  <div className="h-3 w-3 rounded-full bg-[#9DC88D]" />
                  <div className="h-3 w-3 rounded-full bg-white/80" />
                </div>
              </div>
            </div>

            <div className="px-5 py-8 sm:px-8 md:px-10 lg:px-14">
              <div className="mx-auto w-full max-w-[760px]">
                <div className="mb-8 flex w-full rounded-full border border-[#D8E1DA] bg-[#EAF0EB] p-1.5 shadow-sm">
                  <button
                    onClick={() => setActiveTab("login")}
                    className={`w-1/2 rounded-full px-5 py-4 text-[17px] font-semibold transition ${
                      activeTab === "login"
                        ? "bg-[#0F4A43] text-white shadow-[0_8px_18px_rgba(15,74,67,0.22)]"
                        : "text-[#4E5B56] hover:text-[#0F4A43]"
                    }`}
                  >
                    Login
                  </button>

                  <button
                    onClick={() => setActiveTab("signup")}
                    className={`w-1/2 rounded-full px-5 py-4 text-[17px] font-semibold transition ${
                      activeTab === "signup"
                        ? "bg-[#F1B24A] text-[#16332F] shadow-[0_8px_18px_rgba(241,178,74,0.28)]"
                        : "text-[#4E5B56] hover:text-[#0F4A43]"
                    }`}
                  >
                    Signup
                  </button>
                </div>

                <div className="rounded-[28px] border border-[#DCE4DE] bg-white px-6 py-8 shadow-[0_14px_40px_rgba(16,24,20,0.08)] sm:px-8 md:px-10">
                  {activeTab === "login" ? (
                    <Login
                      switchToSignup={() => setActiveTab("signup")}
                      onClose={onClose}
                    />
                  ) : (
                    <SignUp
                      switchToLogin={() => setActiveTab("login")}
                      onSignupSuccess={handleSignupSuccess}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
};

export default AuthModal;