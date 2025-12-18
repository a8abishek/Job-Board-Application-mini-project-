import { useEffect, useState } from "react";
import { Briefcase, Users, CheckCircle, Trash2 } from "lucide-react";
import PostJob from "./E-postjob";

const API_URL = "https://69298b719d311cddf34a561f.mockapi.io/companyDetails";

function EdashboardHome() {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({
    totalJobs: 0,
    totalApplications: 0,
    shortlisted: 0,
  });

  const user = JSON.parse(localStorage.getItem("user"));
  const employerEmail = user?.email;

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setJobs(data);

      const applications =
        JSON.parse(localStorage.getItem("applications")) || [];

      const myJobs = data.filter(
        (job) =>
          job.postedBy &&
          employerEmail &&
          job.postedBy.toLowerCase() === employerEmail.toLowerCase()
      );
      const myApplications = applications.filter(
        (app) =>
          app.employerEmail &&
          employerEmail &&
          app.employerEmail.toLowerCase() === employerEmail.toLowerCase()
      );

      const shortlistedCount = myApplications.filter(
        (app) => app.status === "Selected"
      ).length;

      setStats({
        totalJobs: data.length,
        totalApplications: myApplications.length,
        shortlisted: shortlistedCount,
      });
    } catch (error) {
      console.error("Error loading dashboard data", error);
    }
  };

  const myJobs = jobs.filter(
    (job) =>
      job.postedBy &&
      employerEmail &&
      job.postedBy.toLowerCase() === employerEmail.toLowerCase()
  );

  const recentJobs = [...jobs].slice(-5).reverse();

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    loadJobs();
  };

  return (
    <div className="transition-colors duration-300">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-5 gap-4 md:gap-0">
        <p className="text-md text-gray-500 dark:text-gray-400">
          Your dashboard summary appears below.
        </p>
        <div className="w-full md:w-auto">
          <PostJob onJobPosted={loadJobs} />
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8">
        <div className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl shadow dark:shadow-none dark:border dark:border-gray-800 flex gap-4 items-center transition-colors">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-full">
            <Briefcase size={32} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Total Jobs
            </p>
            <h2 className="font-bold text-xl md:text-2xl dark:text-white">
              {stats.totalJobs}
            </h2>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl shadow dark:shadow-none dark:border dark:border-gray-800 flex gap-4 items-center transition-colors">
          <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-full">
            <Users size={32} className="text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Applications
            </p>
            <h2 className="font-bold text-xl md:text-2xl dark:text-white">
              {stats.totalApplications}
            </h2>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl shadow dark:shadow-none dark:border dark:border-gray-800 flex gap-4 items-center transition-colors">
          <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-full">
            <CheckCircle
              size={32}
              className="text-green-600 dark:text-green-400"
            />
          </div>
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Shortlisted
            </p>
            <h2 className="font-bold text-xl md:text-2xl dark:text-white">
              {stats.shortlisted}
            </h2>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl shadow dark:shadow-none dark:border dark:border-gray-800 transition-colors">
          <h2 className="text-lg md:text-xl font-semibold mb-4 dark:text-white">
            My Posted Jobs
          </h2>

          {myJobs.length === 0 ? (
            <div className="text-center py-10 text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
              <p>No jobs posted by you</p>
            </div>
          ) : (
            myJobs.map((job) => (
              <div
                key={job.id}
                className="border dark:border-gray-700 p-4 rounded-lg flex justify-between items-center mb-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                    {job.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {job.location}
                  </p>
                </div>

                <button
                  onClick={() => deleteJob(job.id)}
                  className="p-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl shadow dark:shadow-none dark:border dark:border-gray-800 transition-colors">
          <h2 className="text-lg md:text-xl font-semibold mb-4 dark:text-white">
            Recently Posted Jobs
          </h2>

          {recentJobs.length === 0 ? (
            <div className="text-center py-10 text-gray-400 dark:text-gray-500 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
              <p>No activity yet</p>
            </div>
          ) : (
            recentJobs.map((job) => (
              <div
                key={job.id}
                className="border dark:border-gray-700 p-4 rounded-lg mb-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                  {job.location} •{" "}
                  <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded">
                    {job.jobtype}
                  </span>
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default EdashboardHome;
