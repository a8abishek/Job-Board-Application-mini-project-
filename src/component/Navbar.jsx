import { useState, useEffect } from "react";
import { Search, Menu, X, Sun, Moon } from "lucide-react";
import { Link } from "react-router";

function Navbar({ search, setSearch }) {
  const [isOpen, setIsOpen] = useState(false);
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

  return (
    <div className="shadow bg-white dark:bg-gray-900 shadow-white dark:border-gray-800 transition-colors duration-300">
      <nav className="flex flex-wrap lg:flex-nowrap px-4 lg:px-30 py-2.5 justify-between items-center">
        <div className="flex justify-between items-center w-full lg:w-auto">
          {/*Logo + brand*/}
          <div className="flex items-center space-x-2">
            <img
              src="https://www.pngkey.com/png/full/262-2627815_find-best-jobs-in-our-portal-job-logo.png"
              alt="logo"
              className="w-10 dark:bg-white dark:rounded-full dark:p-1 transition-all"
            />
            <span className="font-bold text-xl text-gray-900 dark:text-white">
              Jobpilot
            </span>
          </div>
          <div className="flex items-center gap-4 lg:hidden">
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="text-gray-600 dark:text-gray-300"
            >
              {theme === "light" ? <Moon size={24} /> : <Sun size={24} />}
            </button>
            <button
              className="text-gray-600 dark:text-gray-300 focus:outline-none"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <div
          className={`${
            isOpen ? "flex" : "hidden"
          } lg:flex flex-col lg:flex-row items-center w-full lg:w-auto mt-4 lg:mt-0 lg:space-x-10`}
        >
          {/* Search Bar Container */}
          <div className="shadow rounded-md flex space-x-2 items-center py-1.5 px-2.5 w-full lg:w-[400px] mb-4 lg:mb-0 dark:bg-gray-800 dark:text-gray-200 transition-colors">
            <select
              name="country"
              className="outline-none bg-transparent text-gray-700 dark:text-gray-200 cursor-pointer"
            >
              <option className="dark:bg-gray-800" value="India">
                India
              </option>
              <option className="dark:bg-gray-800" value="Spain">
                Spain
              </option>
              <option className="dark:bg-gray-800" value="Poland">
                Poland
              </option>
            </select>

            <div className="flex items-center space-x-2 border-l border-gray-300 dark:border-gray-600 px-2 w-full">
              <Search className="text-[#5e9eff]" size={20} />

              <input
                type="text"
                className="outline-none w-full mx-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                placeholder="Job title, Keyword, Company"
                value={search}
                onChange={(item) => setSearch(item.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-8 w-full lg:w-auto">
            <ul className="flex flex-col lg:flex-row items-center space-y-2 lg:space-y-0 lg:space-x-10 text-center text-gray-600 dark:text-gray-300">
              <li className="hover:text-sky-500 transition-colors">
                <Link to={"/"}>Home</Link>
              </li>
              <li className="hover:text-sky-500 transition-colors">
                <Link to={"/findjob"}>Find Job</Link>
              </li>
              <li className="hover:text-sky-500 cursor-pointer transition-colors">
                <Link to={"/CustomerSupport"}>Customer Support</Link>
              </li>
            </ul>

            <div className="flex space-x-3 items-center">
              {/* Desktop Theme */}
              <button
                onClick={toggleTheme}
                className="hidden lg:block p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
              >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              {/*login btn */}
              <button className="px-4 py-1.5 border text-[#0a65cc] dark:text-sky-400 dark:border-sky-400 font-medium rounded-md cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors">
                <Link to={"/login"}>Login</Link>
              </button>
              {/*Register btn */}
              <button className="px-4 py-1.5 bg-[#0a65cc] text-white font-medium rounded-md cursor-pointer hover:bg-[#0852a6] transition-colors">
                <Link to={"/Register"}>Register</Link>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
