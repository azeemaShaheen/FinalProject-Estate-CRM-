import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../../config/firebase";

const Login = ({ switchToSignup, onClose }) => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    keepLoggedIn: false,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const getFirebaseErrorMessage = (code) => {
    switch (code) {
      case "auth/invalid-email":
        return "Invalid email address.";
      case "auth/user-not-found":
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "Invalid email or password.";
      default:
        return "Something went wrong. Please try again.";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    const { email, password } = formData;

    if (!email || !password) {
      setError("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;
      let role = "";

      const localProfile = localStorage.getItem(`user_profile_${user.uid}`);
      if (localProfile) {
        const parsed = JSON.parse(localProfile);
        role = parsed.role?.toLowerCase()?.trim() || "";
      }

      setSuccessMessage("Login successful.");
      setLoading(false);

      if (onClose) onClose();

      setTimeout(() => {
        if (role === "admin") {
          navigate("/admin/dashboard");
        } else if (role === "seller") {
          navigate("/seller/dashboard");
        } else if (role === "applicant") {
          navigate("/applicant/dashboard");
        } else {
          navigate("/");
        }
      }, 500);
    } catch (err) {
      console.log("Login error:", err);
      setError(getFirebaseErrorMessage(err.code));
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[760px]">
      <div className="text-center">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6D8A6F]">
          Welcome Back
        </p>

        <h2 className="mt-3 text-[38px] font-extrabold leading-tight text-[#1B2B27] md:text-[50px]">
          Login to your account
        </h2>

        <p className="mt-4 text-[17px] text-[#67746F]">
          Don’t have an account?{" "}
          <button
            type="button"
            onClick={switchToSignup}
            className="font-semibold text-[#0F4A43] transition hover:text-[#164A41] hover:underline"
          >
            Create one
          </button>
        </p>
      </div>

      <form className="mt-10" onSubmit={handleSubmit}>
        <div className="mb-6">
          <label className="mb-2.5 block text-[15px] font-semibold text-[#42524C]">
            Email Address
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="h-[62px] w-full rounded-[18px] border border-[#D7DFD9] bg-[#F7F9F7] px-5 text-[16px] text-[#1B2B27] outline-none transition placeholder:text-[#98A39E] focus:border-[#0F4A43] focus:bg-white focus:ring-4 focus:ring-[#D9EBDD]"
          />
        </div>

        <div className="mb-5">
          <label className="mb-2.5 block text-[15px] font-semibold text-[#42524C]">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="h-[62px] w-full rounded-[18px] border border-[#D7DFD9] bg-[#F7F9F7] px-5 pr-24 text-[16px] text-[#1B2B27] outline-none transition placeholder:text-[#98A39E] focus:border-[#0F4A43] focus:bg-white focus:ring-4 focus:ring-[#D9EBDD]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-[14px] font-semibold text-[#0F4A43] transition hover:text-[#F1B24A]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {error && (
          <p className="mb-5 rounded-[16px] border border-red-200 bg-red-50 px-4 py-3 text-[15px] text-red-700">
            {error}
          </p>
        )}

        {successMessage && (
          <p className="mb-5 rounded-[16px] border border-green-200 bg-green-50 px-4 py-3 text-[15px] text-green-700">
            {successMessage}
          </p>
        )}

        <div className="mb-8 flex items-center justify-between gap-4">
          <label className="flex cursor-pointer items-center gap-3 text-[15px] text-[#485650]">
            <input
              type="checkbox"
              name="keepLoggedIn"
              checked={formData.keepLoggedIn}
              onChange={handleChange}
              className="h-4.5 w-4.5 accent-[#0F4A43]"
            />
            Keep me logged in
          </label>

          <button
            type="button"
            className="text-[15px] font-semibold text-[#6D8A6F] transition hover:text-[#0F4A43]"
          >
            Forgot password?
          </button>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-[62px] w-full items-center justify-center rounded-[18px] bg-[#0F4A43] text-[17px] font-bold tracking-[0.04em] text-white transition hover:bg-[#164A41] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;