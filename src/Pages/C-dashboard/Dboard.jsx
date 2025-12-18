import { useEffect, useState } from "react";
import { Briefcase, CheckCircle, Star, ArrowRight, MapPin } from "lucide-react";
import { useNavigate } from "react-router";

function DashboardHome({ user }) {
  const [totalJobs, setTotalJobs] = useState(0);
  const [appliedCount, setAppliedCount] = useState(0);
  const [shortlistedCount, setShortlistedCount] = useState(0);
  const [recentApplications, setRecentApplications] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://69298b719d311cddf34a561f.mockapi.io/companyDetails")
      .then((res) => res.json())
      .then((data) => {
        const activeJobs = data.filter((job) => job.status === "active");

        setTotalJobs(activeJobs.length);
        setRecentPosts(activeJobs.slice(-3).reverse());
      });

    const applications = JSON.parse(localStorage.getItem("applications")) || [];

    const myApps = applications.filter((app) => app.appliedBy === user?.email);

    setAppliedCount(myApps.length);
    setRecentApplications(myApps.slice(-3).reverse());

    const shortlisted = myApps.filter((app) => app.status === "Selected");

    setShortlistedCount(shortlisted.length);
  }, [user]);

  return (
    <div className="w-full px-4 lg:w-[95%] lg:px-0 mx-auto transition-colors duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-5 gap-4 md:gap-0">
        <div>
          <h1 className="text-xl font-bold md:hidden dark:text-white">
            Welcome, {user?.name || "Candidate"}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Here’s your job activity summary
          </p>
        </div>

        <button
          onClick={() => navigate("/findjob")}
          className="w-full md:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 transition text-white font-medium rounded-xl flex items-center justify-center gap-2"
        >
          Find Jobs <ArrowRight size={18} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
        <Stat
          icon={<Briefcase />}
          label="Total Active Jobs"
          value={totalJobs}
        />
        <Stat
          icon={<CheckCircle />}
          label="Applied Jobs"
          value={appliedCount}
        />
        <Stat icon={<Star />} label="Shortlisted" value={shortlistedCount} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-10">
        {/* Recent Applied */}
        <Section title="Recent Applied Jobs">
          {recentApplications.length === 0 ? (
            <Empty text="No applications yet." />
          ) : (
            recentApplications.map((job, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                  {job.jobTitle}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Status: {job.status}
                </p>
              </div>
            ))
          )}
        </Section>

        {/* Recently Posted */}
        <Section title="Recently Posted Jobs">
          {recentPosts.length === 0 ? (
            <Empty text="No recent active jobs available." />
          ) : (
            recentPosts.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 cursor-pointer hover:border-blue-500 hover:shadow-sm dark:hover:bg-gray-800 transition-all"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {job.location}
                </p>
              </div>
            ))
          )}
        </Section>
      </div>

      {/* Job Detail*/}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 w-full max-w-[500px] rounded-2xl p-5 md:p-6 shadow-xl relative max-h-[90vh] overflow-y-auto transition-colors">
            <h2 className="text-xl md:text-2xl font-bold mb-2 dark:text-white">
              {selectedJob.title}
            </h2>

            <p className="flex items-center gap-1 text-gray-600 dark:text-gray-400 text-sm md:text-base">
              <MapPin size={16} /> {selectedJob.location}
            </p>

            <p className="mt-2 text-gray-700 dark:text-gray-300 text-sm md:text-base">
              <strong>Experience:</strong> {selectedJob.experience}
            </p>

            <p className="mt-1 text-gray-700 dark:text-gray-300 text-sm md:text-base">
              <strong>Salary:</strong> ₹{selectedJob.salaryMin} – ₹
              {selectedJob.salaryMax}
            </p>

            <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm md:text-base leading-relaxed">
              {selectedJob.description}
            </p>

            <div className="flex justify-between mt-6 gap-3">
              <button
                onClick={() => setSelectedJob(null)}
                className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-600 dark:text-gray-200 transition-colors"
              >
                Close
              </button>

              <button
                onClick={() => navigate(`/apply/${selectedJob.id}`)}
                className="flex-1 px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* Reusable Components */
const Stat = ({ icon, label, value }) => (
  <div className="bg-white dark:bg-gray-900 p-5 md:p-6 rounded-2xl shadow dark:shadow-none dark:border dark:border-gray-800 flex items-center gap-4 transition-colors">
    <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400">
      {icon}
    </div>
    <div>
      <h3 className="text-2xl md:text-3xl font-bold dark:text-white">
        {value}
      </h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base">
        {label}
      </p>
    </div>
  </div>
);

const Section = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-900 p-5 md:p-6 rounded-2xl shadow dark:shadow-none dark:border dark:border-gray-800 space-y-4 transition-colors">
    <h2 className="text-lg md:text-xl font-bold text-gray-800 dark:text-white">
      {title}
    </h2>
    <div className="space-y-3">{children}</div>
  </div>
);

const Empty = ({ text }) => (
  <p className="text-gray-500 dark:text-gray-500 text-sm italic">{text}</p>
);

export default DashboardHome;
