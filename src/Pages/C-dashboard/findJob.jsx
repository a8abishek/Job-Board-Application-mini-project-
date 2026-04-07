import { useState, useEffect } from "react";
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  IndianRupee,
  Filter,
  X,
  RotateCcw,
  BriefcaseBusiness
} from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";
// import
import Navbar from "../../component/Navbar";

function FindJob() {
  const [jobs, setJobs] = useState([]);
  const [filterJobs, setFilterJobs] = useState([]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [jobType, setJobType] = useState([]);
  const [experience, setExperience] = useState([]);
  const [salary, setSalary] = useState([]);
  const [location, setLocation] = useState("All");

  // Logic to clear all filters
  const clearAllFilters = () => {
    setSearch("");
    setCategory("All");
    setJobType([]);
    setExperience([]);
    setSalary([]);
    setLocation("All");
  };

  // Fetch jobs
  useEffect(() => {
    fetch("https://69298b719d311cddf34a561f.mockapi.io/companyDetails")
      .then((res) => res.json())
      .then((data) => {
        const activeJobs = data.filter((job) => job.status === "active");
        const reversed = [...activeJobs].reverse();
        setJobs(reversed);
        setFilterJobs(reversed);
      })
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  useEffect(() => {
    const querySearch = searchParams.get("search");
    const queryLoc = searchParams.get("location");

    if (querySearch) setSearch(querySearch);
    if (queryLoc) setLocation(queryLoc);
  }, [searchParams]);

  useEffect(() => {
    let jobData = [...jobs];

    if (search.trim()) {
      jobData = jobData.filter((j) =>
        j.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (category !== "All") {
      jobData = jobData.filter((j) => j.category === category);
    }

    if (jobType.length > 0) {
      jobData = jobData.filter((j) => jobType.includes(j.jobtype));
    }

    if (experience.length > 0) {
      jobData = jobData.filter((j) => experience.includes(j.experience));
    }

    if (location !== "All") {
      jobData = jobData.filter((j) =>
        j.location.toLowerCase().includes(location.toLowerCase()),
      );
    }

    if (salary.length > 0) {
      jobData = jobData.filter((j) =>
        salary.some((range) => {
          const [min, max] = range.split("-");
          return j.salaryMin >= Number(min) && j.salaryMax <= Number(max);
        }),
      );
    }

    setFilterJobs(jobData);
  }, [search, category, jobType, experience, salary, location, jobs]);

  return (
    <div>
      <Navbar search={search} setSearch={setSearch} />
      <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 dark:bg-gray-950 text-slate-800 dark:text-gray-100 relative transition-colors duration-300">
        {/* MOBILE HEADER */}
        <div className="md:hidden bg-white dark:bg-gray-900 border-b dark:border-gray-800 sticky top-0 z-40 shadow-sm transition-colors">
          <div className="flex justify-between items-center p-4 pb-2">
            <span className="font-bold text-lg dark:text-white">Find Jobs</span>
            <div className="flex items-center gap-2">
              {/* Mobile Clear All Button */}
              <button
                onClick={clearAllFilters}
                className="text-xs font-semibold text-red-500 flex items-center gap-1 p-2"
              >
                <RotateCcw size={14} /> Clear
              </button>
              <button
                onClick={() => setShowMobileFilters(true)}
                className="flex items-center gap-2 px-3 py-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 rounded-lg text-sm font-medium"
              >
                <Filter size={18} /> Filters
              </button>
            </div>
          </div>

          <div className="px-4 pb-4">
            <div className="flex items-center bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 border border-transparent focus-within:border-indigo-300 focus-within:bg-white dark:focus-within:bg-gray-800 transition">
              <Search
                size={18}
                className="text-gray-500 dark:text-gray-400 mr-2"
              />
              <input
                type="text"
                placeholder="Search by job title..."
                className="bg-transparent outline-none w-full text-sm text-gray-700 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* FILTER SIDEBAR */}
        <aside
          className={`
            bg-white dark:bg-gray-900 border-r dark:border-gray-800 p-6 overflow-y-auto 
            md:block md:w-[300px] md:sticky md:top-0 md:h-screen md:z-auto
            ${
              showMobileFilters
                ? "fixed inset-0 z-50 w-full h-full block"
                : "hidden"
            }
            transition-colors duration-300
        `}
        >
          <div className="flex justify-between items-center mb-6 text-indigo-600 dark:text-indigo-400">
            <div className="flex items-center gap-2">
              <Filter size={20} />
              <h2 className="text-xl font-bold">Filters</h2>
            </div>
            <div className="flex items-center gap-4">
              {/* Desktop Clear All Button */}
              <button
                onClick={clearAllFilters}
                className="text-xs font-semibold text-red-500 hover:text-red-600 dark:text-red-400 flex items-center gap-1 transition"
              >
                <RotateCcw size={14} /> Clear All
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="md:hidden"
              >
                <X size={24} className="text-gray-500 dark:text-gray-400" />
              </button>
            </div>
          </div>

          <div className="mb-6">
            <label className="block font-semibold mb-2 dark:text-gray-200">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2 border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 dark:text-white outline-none focus:border-indigo-500"
            >
              <option value="All">All</option>
              <option value="Engineering & Software">
                Engineering & Software
              </option>
              <option value="Frontend/Web">Frontend/Web</option>
              <option value="Mobile">Mobile</option>
              <option value="DevOps/Cloud">DevOps/Cloud</option>
              <option value="Data/ML/Analytics">Data/ML/Analytics</option>
              <option value="Product/Design">Product/Design</option>
              <option value="Marketing/Growth">Marketing/Growth</option>
            </select>
          </div>

          <FilterBlock
            title="Job Type"
            options={["Full-Time", "Part-Time", "Contract", "Internship"]}
            state={jobType}
            setState={setJobType}
          />

          <FilterBlock
            title="Experience"
            options={[
              "0-2 years",
              "1-3 years",
              "2-4 years",
              "3-5 years",
              "4-7 years",
              "6+ years",
            ]}
            state={experience}
            setState={setExperience}
          />

          <FilterBlock
            title="Salary Range"
            options={[
              "0-30000",
              "30000-50000",
              "50000-80000",
              "80000-120000",
              "120000-200000",
            ]}
            state={salary}
            setState={setSalary}
            isSalary
          />

          <div className="mt-6 mb-20 md:mb-0">
            <label className="block font-semibold mb-2 dark:text-gray-200">
              Location
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full p-2 border dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 dark:text-white outline-none focus:border-indigo-500"
            >
              <option value="All">All</option>
              {[...new Set(jobs.map((j) => j.location))].map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setShowMobileFilters(false)}
            className="md:hidden w-full bg-indigo-600 text-white py-3 rounded-lg font-bold mt-4 sticky bottom-0"
          >
            Apply Filters
          </button>
        </aside>

        {/* JOB LIST */}
        <main className="flex-1 p-4 md:p-8">
          {/* Active Filter Indicators (Visible on both mobile/desktop) */}
          <div className="flex flex-wrap gap-2 mb-4">
            {category !== "All" && (
              <FilterChip label={category} onClear={() => setCategory("All")} />
            )}
            {location !== "All" && (
              <FilterChip label={location} onClear={() => setLocation("All")} />
            )}
            {jobType.map((t) => (
              <FilterChip
                key={t}
                label={t}
                onClear={() =>
                  setJobType((prev) => prev.filter((i) => i !== t))
                }
              />
            ))}
            {experience.map((e) => (
              <FilterChip
                key={e}
                label={e}
                onClear={() =>
                  setExperience((prev) => prev.filter((i) => i !== e))
                }
              />
            ))}
            {salary.map((s) => (
              <FilterChip
                key={s}
                label={`₹${s}`}
                onClear={() => setSalary((prev) => prev.filter((i) => i !== s))}
              />
            ))}
          </div>

          <div className="flex flex-col md:flex-row justify-between mb-6 gap-2 md:gap-0">
            <h1 className="text-xl md:text-2xl font-bold dark:text-white">
              Recommended Jobs
            </h1>
            <span className="text-gray-500 dark:text-gray-400 text-sm md:text-base">
              Showing {filterJobs.length} results
            </span>
          </div>

          {filterJobs.length === 0 ? (
            <div className="text-center py-20">
              <Search
                size={40}
                className="mx-auto text-gray-300 dark:text-gray-600"
              />
              <p className="font-semibold mt-3 dark:text-gray-400">
                No jobs found
              </p>
              <button
                onClick={clearAllFilters}
                className="mt-4 text-indigo-600 dark:text-indigo-400 underline font-medium"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid gap-4">
              {filterJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl border dark:border-gray-800 shadow-sm flex flex-col md:flex-row justify-between hover:shadow-md transition gap-4 md:gap-0"
                >
                  <div>
                    <h3 className="text-lg md:text-xl font-bold dark:text-white">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-600 dark:text-gray-400 mt-2">
                      <span className="flex items-center gap-1">
                        <MapPin size={16} /> {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <BriefcaseBusiness size={16} /> {job.experience}
                      </span>
                      <span className="flex items-center gap-1">
                        <IndianRupee size={16} />
                        {job.salaryMin} - {job.salaryMax}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                        {job.jobtype}
                      </span>
                      <span className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 text-xs rounded-full">
                        {job.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-start md:items-end gap-3 md:gap-2 mt-2 md:mt-0 border-t md:border-t-0 pt-3 md:pt-0 border-gray-100 dark:border-gray-800">
                    <button
                      onClick={() => navigate(`/apply/${job.id}`)}
                      className="w-full md:w-auto px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-center"
                    >
                      Apply Now
                    </button>
                    <span className="text-xs text-gray-400 dark:text-gray-500 flex items-center gap-1 self-center md:self-end">
                      <Clock size={12} /> Posted recently
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Active Filter Chip Component
const FilterChip = ({ label, onClear }) => (
  <span className="flex items-center gap-1 px-3 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-xs rounded-md font-medium border border-indigo-200 dark:border-indigo-800">
    {label}
    <X
      size={14}
      className="cursor-pointer hover:text-red-500"
      onClick={onClear}
    />
  </span>
);

// Update FilterBlock
const FilterBlock = ({ title, options, state, setState, isSalary }) => (
  <div className="mb-6">
    <h3 className="font-semibold mb-3 dark:text-gray-200">{title}</h3>
    {options.map((opt) => (
      <label key={opt} className="flex items-center gap-3 mb-1 cursor-pointer">
        <input
          type="checkbox"
          checked={state.includes(opt)}
          onChange={() =>
            setState((prev) =>
              prev.includes(opt)
                ? prev.filter((i) => i !== opt)
                : [...prev, opt],
            )
          }
          className="rounded border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-indigo-600 focus:ring-indigo-500"
        />
        <span className="text-sm text-gray-700 dark:text-gray-400">
          {isSalary ? `₹${opt.replace("-", " - ₹")}` : opt}
        </span>
      </label>
    ))}
  </div>
);

export default FindJob;
