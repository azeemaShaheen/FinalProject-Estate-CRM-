import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { auth } from "../../config/firebase";

const SignUp = ({ switchToLogin, onSignupSuccess }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "Seller",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const normalizeRole = (role) => {
    const value = role?.toLowerCase()?.trim();
    if (value === "admin") return "admin";
    if (value === "seller") return "seller";
    return "applicant";
  };

  const getFirebaseErrorMessage = (code) => {
    switch (code) {
      case "auth/email-already-in-use":
        return "This email is already registered.";
      case "auth/invalid-email":
        return "Invalid email address.";
      case "auth/weak-password":
        return "Password should be at least 6 characters.";
      default:
        return "Something went wrong while creating the account.";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    const { name, email, password, confirmPassword, role, agree } = formData;

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agree) {
      setError("Please accept Terms & Conditions.");
      return;
    }

    try {
      setLoading(true);

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = userCredential.user;
      const finalRole = normalizeRole(role);

      await updateProfile(user, {
        displayName: name,
      });

      localStorage.setItem(
        `user_profile_${user.uid}`,
        JSON.stringify({
          uid: user.uid,
          name,
          email,
          role: finalRole,
        })
      );

      setSuccessMessage("Account created successfully!");

      setFormData({
        name: "",
        email: "",
        role: "Seller",
        password: "",
        confirmPassword: "",
        agree: false,
      });

      setLoading(false);

      setTimeout(() => {
        if (typeof onSignupSuccess === "function") {
          onSignupSuccess();
        } else if (typeof switchToLogin === "function") {
          switchToLogin();
        }
      }, 500);
    } catch (err) {
      console.log("Signup error:", err);
      setError(getFirebaseErrorMessage(err.code));
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[760px]">
      <div className="text-center">
        <p className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#6D8A6F]">
          Join Hammer Estate
        </p>

        <h2 className="mt-3 text-[38px] font-extrabold leading-tight text-[#1B2B27] md:text-[50px]">
          Create your account
        </h2>

        <p className="mt-4 text-[17px] text-[#67746F]">
          Start as a buyer, seller, or admin
        </p>
      </div>

      <form className="mt-10" onSubmit={handleSubmit}>
        <div className="mb-5">
          <label className="mb-2.5 block text-[15px] font-semibold text-[#42524C]">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            className="h-[62px] w-full rounded-[18px] border border-[#D7DFD9] bg-[#F7F9F7] px-5 text-[16px] text-[#1B2B27] outline-none transition placeholder:text-[#98A39E] focus:border-[#0F4A43] focus:bg-white focus:ring-4 focus:ring-[#D9EBDD]"
          />
        </div>

        <div className="mb-5">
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
            Register As
          </label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="h-[62px] w-full rounded-[18px] border border-[#D7DFD9] bg-[#F7F9F7] px-5 text-[16px] text-[#1B2B27] outline-none transition focus:border-[#0F4A43] focus:bg-white focus:ring-4 focus:ring-[#D9EBDD]"
          >
            <option>Seller</option>
            <option>Applicant</option>
            <option>Admin</option>
          </select>
        </div>

        <div className="mb-5">
          <label className="mb-2.5 block text-[15px] font-semibold text-[#42524C]">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Create a password"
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

        <div className="mb-5">
          <label className="mb-2.5 block text-[15px] font-semibold text-[#42524C]">
            Confirm Password
          </label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="h-[62px] w-full rounded-[18px] border border-[#D7DFD9] bg-[#F7F9F7] px-5 pr-24 text-[16px] text-[#1B2B27] outline-none transition placeholder:text-[#98A39E] focus:border-[#0F4A43] focus:bg-white focus:ring-4 focus:ring-[#D9EBDD]"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-[14px] font-semibold text-[#0F4A43] transition hover:text-[#F1B24A]"
            >
              {showConfirmPassword ? "Hide" : "Show"}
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

        <label className="mb-8 flex cursor-pointer items-start gap-3 text-[15px] leading-7 text-[#485650]">
          <input
            type="checkbox"
            name="agree"
            checked={formData.agree}
            onChange={handleChange}
            className="mt-1 h-5 w-5 accent-[#0F4A43]"
          />
          <span>
            By creating an account, you agree to our Terms & Conditions and
            Privacy Policy.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="flex h-[62px] w-full items-center justify-center rounded-[18px] bg-[#F1B24A] text-[17px] font-bold tracking-[0.04em] text-[#16332F] transition hover:bg-[#E3A53D] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={switchToLogin}
            className="text-[16px] font-semibold text-[#0F4A43] transition hover:text-[#164A41] hover:underline"
          >
            Already have an account? Login
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUp;