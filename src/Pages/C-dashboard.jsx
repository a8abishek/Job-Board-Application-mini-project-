import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Menu, X, Sun, Moon } from "lucide-react";
import Profile from "./C-dashboard/Profile";
import MyApplications from "./C-dashboard/Myapplication";
import Notifications from "./C-dashboard/Nofi";
import DashboardHome from "./C-dashboard/Dboard";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [active, setActive] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const Navigate = useNavigate();

  // Dashboard Status
  const [totalJobs, setTotalJobs] = useState(0);
  const [appliedCount, setAppliedCount] = useState(0);
  const [shortlistedCount, setShortlistedCount] = useState(0);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  // fetch the data(job detail)
  useEffect(() => {
    fetch("https://69298b719d311cddf34a561f.mockapi.io/companyDetails")
      .then((res) => res.json())
      .then((data) => setTotalJobs(data.length))
      .catch(() => console.log("Failed to fetch data"));

    const applications = JSON.parse(localStorage.getItem("applications")) || [];
    const myApplications = applications.filter(
      (app) => app.appliedBy === user?.email
    );
    setAppliedCount(myApplications.length);

    const shortlisted = JSON.parse(localStorage.getItem("shortlisted")) || [];
    setShortlistedCount(shortlisted.length);
  }, [active, user?.email]);

  const menuItems = [
    { name: "Dashboard" },
    { name: "My Profile" },
    { name: "My Applications" },
    { name: "Notifications" },
    { name: "Logout", isLogout: true },
  ];

  //logout
  const handleMenuClick = (itemName) => {
    if (itemName === "Logout") {
      localStorage.removeItem("user");
      localStorage.removeItem("profile");
      Navigate("/login");
    } else {
      setActive(itemName);
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row bg-[#f2f2f2] dark:bg-gray-950 min-h-screen h-screen overflow-hidden transition-colors duration-300">
      <div className="lg:hidden bg-white dark:bg-gray-900 p-4 shadow-sm flex justify-between items-center z-40 relative transition-colors">
        <div className="flex items-center gap-2">
          <img
            src="https://www.pngkey.com/png/full/262-2627815_find-best-jobs-in-our-portal-job-logo.png"
            alt="logo"
            className="w-8 h-8 dark:bg-white dark:rounded-full dark:p-1 transition-all"
          />
          <span className="font-extrabold text-xl text-[#3c5b4b] dark:text-white">
            Jobpilot
          </span>
        </div>

        <div className="flex items-center gap-4">
          {/* Mobile Theme */}
          <button
            onClick={toggleTheme}
            className="text-gray-700 dark:text-white"
          >
            {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
          </button>
          <button onClick={() => setIsSidebarOpen(true)}>
            <Menu size={28} className="text-gray-700 dark:text-white" />
          </button>
        </div>
      </div>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
      {/* sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-900 flex flex-col justify-between p-5 shadow-lg transform transition-all duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:flex
      `}
      >
        <div>
          <div className="hidden lg:flex items-center gap-3 mb-10 px-2">
            <img
              src="https://www.pngkey.com/png/full/262-2627815_find-best-jobs-in-our-portal-job-logo.png"
              alt="logo"
              className="w-8 h-8 dark:bg-white dark:rounded-full dark:p-1 transition-all"
            />
            <span className="font-extrabold text-2xl text-[#3c5b4b] dark:text-white">
              Jobpilot
            </span>
          </div>
          {/* Close Button */}
          <div className="lg:hidden flex justify-end mb-4">
            <button onClick={() => setIsSidebarOpen(false)}>
              <X size={24} className="text-gray-500 dark:text-gray-400" />
            </button>
          </div>
          {/* profile box */}
          <div className="flex flex-col items-center text-center mb-10 bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
              alt="profile"
              className="w-16 h-16 rounded-full mb-3"
            />
            <h3 className="font-bold text-gray-800 dark:text-white">
              {user?.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-xs">
              {user?.account}
            </p>
          </div>

          <ul className="space-y-2">
            {menuItems
              .filter((item) => !item.isLogout)
              .map((item) => (
                <li
                  key={item.name}
                  onClick={() => handleMenuClick(item.name)}
                  className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                    active === item.name
                      ? "bg-[#3c5b4b] text-white"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                  }`}
                >
                  {item.name}
                </li>
              ))}
          </ul>
        </div>

        <div>
          {menuItems
            .filter((item) => item.isLogout)
            .map((item) => (
              <li
                key={item.name}
                onClick={() => handleMenuClick(item.name)}
                className="px-4 py-3 rounded-lg cursor-pointer text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 list-none transition-colors"
              >
                {item.name}
              </li>
            ))}
        </div>
      </aside>
      {/* MAIN CONTENT */}
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto h-[calc(100vh-64px)] lg:h-screen">
        <header className="flex justify-between items-center mb-5">
          <h1 className="hidden lg:block text-3xl font-bold text-gray-800 dark:text-white transition-colors">
            {active === "Dashboard" ? `Welcome back,` : active}
          </h1>
          {/* Desktop Theme  */}
          <button
            onClick={toggleTheme}
            className="hidden lg:flex items-center justify-center p-2 rounded-full bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
          >
            {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </header>
        {active === "Dashboard" && <DashboardHome user={user} />}
        {active === "My Profile" && <Profile />}
        {active === "My Applications" && <MyApplications />}
        {active === "Notifications" && <Notifications />}
      </main>
    </div>
  );
}

export default Dashboard;
