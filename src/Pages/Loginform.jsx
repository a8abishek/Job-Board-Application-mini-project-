import { useState } from "react";
import { useForm } from "react-hook-form";
import { Check, Eye, EyeOff, X } from "lucide-react";
import { useNavigate, Link } from "react-router";
import { toast } from "react-hot-toast";
import Navbar from "./../component/Navbar";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [active, setActive] = useState("jobseeker");
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const adminUser = {
    email: "admin@jobportal.com",
    password: "admin123",
    account: "admin",
    name: "Admin User"
  };

  const onSubmit = async (data) => {
    try {
      // 1. Fetch users from MockAPI
      const response = await fetch("https://69298b719d311cddf34a561f.mockapi.io/user");
      let apiUsers = [];
      
      if (response.ok) {
        apiUsers = await response.json();
      }

      // 2. Combine API users, LocalStorage users, and Admin
      const localUsers = JSON.parse(localStorage.getItem("users")) || [];
      const allUsers = [...apiUsers, ...localUsers, adminUser];

      // 3. Find the user with matching email and password
      const storedUser = allUsers.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (!storedUser) {
        return toast.error("Invalid email or password!");
      }

      // 4. Check if account is blocked
      if (storedUser.account !== "admin" && storedUser.status === "blocked") {
        return toast.error("Your account has been blocked by admin");
      }

      // 5. Check if the login "Role" matches (Jobseeker vs Employer)
      // Note: Admin bypasses this check
      if (storedUser.account !== "admin" && active !== storedUser.account) {
        return toast.error(`This account is registered as a ${storedUser.account}. Please switch tabs.`);
      }

      toast.success("Login successful!");

      // 6. Save logged in user to session
      localStorage.setItem("user", JSON.stringify(storedUser));

      // 7. Navigation logic
      if (storedUser.account === "admin") {
        navigate("/admin-dashboard");
      } else if (storedUser.account === "jobseeker") {
        navigate("/candidate-dashboard");
      } else if (storedUser.account === "employer") {
        navigate("/employer-dashboard");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handlePasswordReset = async (e) => {
    e.preventDefault();
    // For MockAPI, password reset usually requires a PUT request to a specific ID.
    // Here we handle the logic to find the user first.
    try {
      const response = await fetch("https://69298b719d311cddf34a561f.mockapi.io/user");
      const users = await response.json();
      const targetUser = users.find((u) => u.email === resetEmail);

      if (!targetUser) {
        toast.error("Email not found in our records!");
        return;
      }

      // Update on API
      const updateRes = await fetch(`https://69298b719d311cddf34a561f.mockapi.io/user/${targetUser.id}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ password: newPassword })
      });

      if (updateRes.ok) {
        toast.success("Password updated successfully! Please login.");
        setShowForgotModal(false);
        setResetEmail("");
        setNewPassword("");
      } else {
        toast.error("Failed to update password on server.");
      }
    } catch (error) {
      toast.error("Reset failed. Try again later.");
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#f2f2f2] dark:bg-gray-950 relative transition-colors duration-300">
      <Navbar />
      <div className="flex flex-col lg:flex-row justify-center items-center my-10 lg:my-20 px-4 lg:px-0 gap-6 lg:gap-0">
        {/* Left Info Panel */}
        <div className="w-full lg:w-120 h-auto lg:h-100 shadow-sm rounded-tl-md rounded-bl-md rounded-tr-md lg:rounded-tr-none rounded-br-md lg:rounded-br-none bg-white dark:bg-gray-900 px-8 py-10 lg:py-20 transition-colors">
          <h1 className="font-medium text-2xl mb-4 dark:text-white">New to Jobpilot?</h1>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li className="flex items-center gap-2"><Check color="#4a90e2" size={18} /> One click apply using Jobpilot profile.</li>
            <li className="flex items-center gap-2"><Check color="#4a90e2" size={18} /> Get relevant job recommendations.</li>
            <li className="flex items-center gap-2"><Check color="#4a90e2" size={18} /> Showcase profile to top companies.</li>
            <li className="flex items-center gap-2"><Check color="#4a90e2" size={18} /> Know application status on applied jobs.</li>
          </ul>
          <Link to="/Register">
            <button className="border border-gray-300 px-6 py-1 text-[#0a65cc] font-medium rounded-sm my-4 w-[150px] dark:border-blue-500 dark:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
              Register
            </button>
          </Link>
        </div>

        {/* Right Login Form */}
        <div className="w-full lg:w-120 min-h-0 lg:min-h-120 shadow-md bg-white dark:bg-gray-900 px-6 py-8 lg:px-20 lg:py-10 rounded-md lg:rounded-none transition-colors">
          <form onSubmit={handleSubmit(onSubmit)}>
            <h1 className="text-2xl font-medium dark:text-white">Login</h1>
            <div className="flex my-5">
              <div className="flex border dark:border-gray-700 rounded-full overflow-hidden w-full lg:w-auto">
                <button
                  type="button"
                  onClick={() => setActive("jobseeker")}
                  className={`flex-1 lg:flex-none px-6 py-1 font-medium transition-colors ${active === "jobseeker" ? "bg-[#0a65cc] text-white" : "bg-white text-black dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-100"}`}
                >
                  Job Seeker
                </button>
                <button
                  type="button"
                  onClick={() => setActive("employer")}
                  className={`flex-1 lg:flex-none px-6 py-1 font-medium transition-colors ${active === "employer" ? "bg-[#0a65cc] text-white" : "bg-white text-black dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-100"}`}
                >
                  Employer
                </button>
              </div>
            </div>

            <div className="my-4">
              <label className="dark:text-gray-300">Email</label>
              <input
                type="email"
                {...register("email", { required: "Email is required!" })}
                placeholder="Enter your Email"
                className="w-full py-1 px-2 border border-gray-400 mt-1 outline-none bg-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white rounded-sm focus:border-blue-500"
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>

            <div className="my-4 relative">
              <label className="dark:text-gray-300">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", { required: "Password is required!" })}
                placeholder="Enter your Password"
                className="w-full py-1 pl-2 pr-9 border border-gray-400 mt-1 outline-none bg-transparent dark:bg-gray-800 dark:border-gray-600 dark:text-white rounded-sm focus:border-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-gray-500 dark:text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
              {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
              <p
                onClick={() => setShowForgotModal(true)}
                className="text-[#0a65cc] dark:text-blue-400 text-sm flex justify-end cursor-pointer mt-1 hover:underline"
              >
                Forgot password?
              </p>
            </div>

            <button className="bg-[#0a65cc] hover:bg-[#0856ae] text-white font-medium w-full py-1.5 cursor-pointer mt-2 rounded-sm transition-colors">
              Login
            </button>
          </form>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 px-4">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg w-full max-w-md relative transition-colors">
            <button onClick={() => setShowForgotModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-black dark:hover:text-white">
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold mb-4 text-[#0a65cc] dark:text-blue-400">Reset Password</h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">Enter your registered email and a new password.</p>
            <form onSubmit={handlePasswordReset}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1 dark:text-gray-200">Email Address</label>
                <input
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  className="w-full border p-2 rounded outline-none focus:border-[#0a65cc] dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  placeholder="name@example.com"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-1 dark:text-gray-200">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full border p-2 rounded outline-none focus:border-[#0a65cc] dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  placeholder="Enter new password"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowForgotModal(false)} className="w-1/2 border py-2 rounded text-gray-600 dark:text-gray-300 dark:border-gray-600">Cancel</button>
                <button type="submit" className="w-1/2 bg-[#0a65cc] text-white py-2 rounded hover:bg-[#084d9d]">Update Password</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;