import { useState } from "react";
import { useForm } from "react-hook-form";
import { Eye, EyeOff, LogIn, Check } from "lucide-react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
// import
import Navbar from "./../component/Navbar";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showPassword2, setShowPassword2] = useState(false);
  const [accountType, setAccountType] = useState("jobseeker");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const passwordValue = watch("password", "");

  const onSubmit = async (data) => {
    try {
      // 1. Fetch existing users to check for duplicates
      const checkRes = await fetch("https://69298b719d311cddf34a561f.mockapi.io/user");
      if (checkRes.ok) {
        const existingUsers = await checkRes.json();
        
        // Check if user exists with same email AND account type
        const isDuplicate = existingUsers.find(
          (user) => user.email === data.email && user.account === accountType
        );

        if (isDuplicate) {
          toast.error("Account already exists with this email! Please Login.");
          navigate("/login");
          return;
        }
      }

      // 2. Proceed with registration if no duplicate found
      const finalData = {
        name: data.name,
        email: data.email,
        password: data.password,
        account: accountType,
        status: "active",
      };

      const res = await fetch(
        "https://69298b719d311cddf34a561f.mockapi.io/user",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(finalData),
        }
      );

      if (!res.ok) {
        toast.error("Failed to register!");
        return;
      }
      
      await res.json();

      const users = JSON.parse(localStorage.getItem("users")) || [];
      users.push(finalData);
      localStorage.setItem("users", JSON.stringify(users));

      toast.success("Account created successfully!");
      navigate("/login");
    } catch (error) {
      toast.error("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f2f2f2] dark:bg-gray-950 pb-10 transition-colors duration-300">
      <Navbar />
      {/* Main Container */}
      <div className="w-full px-4 lg:w-[80%] lg:px-0 mx-auto flex flex-col lg:flex-row lg:space-x-16 mt-10">
        {/* Left Card */}
        <div className="bg-white dark:bg-gray-900 w-full lg:w-[300px] h-fit p-6 lg:p-8 flex flex-col justify-center rounded-2xl border border-gray-300 dark:border-gray-700 static lg:sticky lg:top-10 mb-6 lg:mb-0 transition-colors">
          <div className="flex flex-col justify-center items-center">
            <img
              src="https://static.naukimg.com/s/7/109/assets/images/cp-register.be877ebb.png"
              alt="logo"
              className="w-35"
            />
            <b className="text-xl mt-3 text-center dark:text-white">
              On registering, you can
            </b>
          </div>

          <ul className="mt-4 text-gray-700 dark:text-gray-300 space-y-2">
            <li className="flex gap-2 my-2">
              <Check color="green" strokeWidth={3} />
              Build your profile and let recruiters find you
            </li>
            <li className="flex gap-2 my-2">
              <Check color="green" strokeWidth={3} />
              Get job postings delivered to your email
            </li>
            <li className="flex gap-2 my-2">
              <Check color="green" strokeWidth={3} size={20} />
              Find a job and grow your career
            </li>
          </ul>
        </div>

        {/* Right : register form */}
        <div className="min-h-[500px] w-full lg:w-[650px] border border-gray-200 dark:border-gray-700 p-6 lg:p-12 bg-white dark:bg-gray-900 rounded-2xl transition-colors">
          <form onSubmit={handleSubmit(onSubmit)}>
            <h1 className="font-bold text-xl dark:text-white">
              Create your Jobpilot profile
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium mb-5">
              Search & apply to jobs from India's No.1 Job Site
            </p>
            {/* Account type */}
            <h1 className="font-medium mb-2 dark:text-gray-200">
              Choose Your Account
            </h1>
            <div className="flex gap-2 mb-6">
              <button
                type="button"
                onClick={() => setAccountType("jobseeker")}
                className={`flex-1 lg:flex-none px-4 py-2 rounded-lg border text-center transition-colors ${
                  accountType === "jobseeker"
                    ? "bg-[#0a65cc] text-white border-[#0a65cc]"
                    : "bg-white text-gray-600 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                Job Seeker
              </button>

              <button
                type="button"
                onClick={() => setAccountType("employer")}
                className={`flex-1 lg:flex-none px-4 py-2 rounded-lg border text-center transition-colors ${
                  accountType === "employer"
                    ? "bg-[#0a65cc] text-white border-[#0a65cc]"
                    : "bg-white text-gray-600 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700"
                }`}
              >
                Employer
              </button>
            </div>

            {/* Name */}
            <div className="mb-4">
              <label className="font-medium dark:text-gray-200">
                Full Name
              </label>
              <input
                type="text"
                {...register("name", {
                  required: "Please enter your name",
                })}
                placeholder="Enter your full name"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl mt-1 outline-none focus:border-[#0a65cc] transition-colors"
              />
              {/*error message*/}
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="font-medium dark:text-gray-200">Email Id</label>
              <input
                type="email"
                {...register("email", { required: "Email is required!" })}
                placeholder="Enter your email"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl mt-1 outline-none focus:border-[#0a65cc] transition-colors"
              />
              {/*error message*/}
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="mb-4 relative">
              <label className="font-medium dark:text-gray-200">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required!",
                  minLength: {
                    value: 8,
                    message: "Minimum 8 characters required",
                  },
                })}
                placeholder="Enter your password"
                className="w-full pl-3 pr-10 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl mt-1 outline-none focus:border-[#0a65cc] transition-colors"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-10 text-gray-500 dark:text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {/*error message */}
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div className="mb-6 relative">
              <label className="font-medium dark:text-gray-200">
                Confirm Password
              </label>
              <input
                type={showPassword2 ? "text" : "password"}
                {...register("confirmPassword", {
                  required: "Confirm password is required!",
                  validate: (value) =>
                    value === passwordValue || "Passwords do not match",
                })}
                placeholder="Re-enter your password"
                className="w-full pl-3 pr-10 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl mt-1 outline-none focus:border-[#0a65cc] transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword2(!showPassword2)}
                className="absolute right-4 top-10 text-gray-500 dark:text-gray-400"
              >
                {showPassword2 ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {/*error message */}
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
            {/* Submit btn */}
            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 bg-[#0a65cc] text-white py-3 rounded-lg font-bold hover:bg-blue-600 transition-colors"
            >
              <LogIn size={20} />
              Create Account
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;