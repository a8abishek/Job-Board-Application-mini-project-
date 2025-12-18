import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { useNavigate } from "react-router";

function HeroPage() {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleFindJob = () => {
    const params = new URLSearchParams();
    if (title) params.append("search", title);
    if (location) params.append("location", location);
    //Navigate to "/findjob"
    navigate(`/findjob?${params.toString()}`);
  };

  return (
    <div className="flex flex-col lg:flex-row w-full px-4 lg:w-[75%] lg:px-0 mx-auto pt-10 lg:pt-20 gap-10 lg:gap-0 lg:space-x-30 transition-colors duration-300">
      {/* content */}
      <div className="flex flex-col py-0 lg:py-10 w-full lg:w-auto">
        <h1 className="text-3xl lg:text-4xl font-medium mb-2 text-center lg:text-left dark:text-white transition-colors">
          Find a job that Suits <br className="hidden lg:block" />
          Your interest & skills.
        </h1>
        <p className="text-gray-500 dark:text-gray-400 font-medium mb-3.5 text-center lg:text-left transition-colors">
          Aliquam vitae in diam convallis finibus in at risus. Nullam{" "}
          <br className="hidden lg:block" />
          in scelrisque leo,eget sollicitudin velit bestibulum.
        </p>
        {/* searchbar + location + find btn */}
        <div className="shadow rounded-md flex flex-col lg:flex-row items-center px-2 py-2 bg-white dark:bg-gray-800 w-full lg:w-fit gap-3 lg:gap-0 transition-colors">
          {/* searchbar */}
          <div className="flex space-x-2 items-center border-b lg:border-b-0 lg:border-r border-gray-400 dark:border-gray-600 w-full lg:w-auto pb-2 lg:pb-0">
            <Search color="#5e9eff" size={20} />
            <input
              type="text"
              className="outline-none w-full lg:w-auto bg-transparent text-gray-900 placeholder-gray-500 dark:text-white dark:placeholder-gray-400"
              placeholder="Job title ,Keyword..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          {/* locations */}
          <div className="flex items-center lg:ml-1 space-x-2 w-full lg:w-auto border-b lg:border-b-0 border-gray-400 dark:border-gray-600 lg:border-none pb-2 lg:pb-0">
            <MapPin color="#5e9eff" />
            <input
              type="text"
              className="outline-none w-full lg:w-[150px] bg-transparent text-gray-900 placeholder-gray-500 dark:text-white dark:placeholder-gray-400"
              placeholder="Your Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
          {/* find btn */}
          <button
            onClick={handleFindJob}
            className="w-full lg:w-auto px-4 py-1.5 bg-[#0a65cc] text-white font-medium rounded-sm cursor-pointer"
          >
            Find Job
          </button>
        </div>
        <p className="my-3 text-sm text-gray-500 dark:text-gray-400 text-center lg:text-left transition-colors">
          Suggestion:{" "}
          <span className="text-black dark:text-gray-200">
            Designer,Programing,
          </span>
          <span className="text-[#0a65cc] dark:text-blue-400">
            Digital Marketing,
          </span>
          <span className="text-black dark:text-gray-200">Video</span>
        </p>
      </div>
      {/* Image */}
      <div className="w-full lg:w-auto flex justify-center lg:block">
        <img
          src="https://hireqq.vercel.app/_next/static/media/hero.ebad9289.svg"
          alt="image"
          className="w-full max-w-[400px] lg:max-w-none"
        />
      </div>
    </div>
  );
}

export default HeroPage;
