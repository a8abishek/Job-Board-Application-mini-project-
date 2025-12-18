import { useEffect, useState } from "react";
import { Users, Briefcase, UserCheck, ClipboardList } from "lucide-react";

const JOB_API = "https://69298b719d311cddf34a561f.mockapi.io/companyDetails";

function AdminDashboardHome() {
  const [stats, setStats] = useState({
    totalUsers: 100,
    candidates: 50,
    employers: 50,
    jobs: 0,
    applications: 0,
  });

  const [recentUsers, setRecentUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  const toggleUserStatus = (email) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const updatedUsers = users.map((u) =>
      u.email === email
        ? {
            ...u,
            status: u.status === "blocked" ? "active" : "blocked",
          }
        : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    setRecentUsers(updatedUsers.slice(-3).reverse());
  };

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const candidates = users.filter((u) => u.account === "jobseeker");
    const employers = users.filter((u) => u.account === "employer");

    const applications = JSON.parse(localStorage.getItem("applications")) || [];

    fetch(JOB_API)
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);

        setStats({
          totalUsers: 100 + users.length,
          candidates: 50 + candidates.length,
          employers: 50 + employers.length,
          jobs: data.length,
          applications: applications.length,
        });
      });

    setRecentUsers(users.slice(-3).reverse());
    setRecentApplications(applications.slice(-3).reverse());
  }, []);

  return (
    <div className="w-[95%] mx-auto transition-colors duration-300">
      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-6 mb-10">
        <Stat icon={<Users />} label="Total Users" value={stats.totalUsers} />
        <Stat
          icon={<UserCheck />}
          label="Candidates"
          value={stats.candidates}
        />
        <Stat icon={<Users />} label="Employers" value={stats.employers} />
        <Stat icon={<Briefcase />} label="Total Jobs" value={stats.jobs} />
        <Stat
          icon={<ClipboardList />}
          label="Applications"
          value={stats.applications}
        />
      </div>

      {/* CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Section title="Recent Registrations">
          {recentUsers.length === 0 ? (
            <Empty text="No new users" />
          ) : (
            recentUsers.map((u, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 p-4 rounded-xl flex justify-between items-center transition-colors"
              >
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    {u.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {u.account}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-sm font-medium ${
                      u.status === "blocked"
                        ? "text-red-500 dark:text-red-400"
                        : "text-green-600 dark:text-green-400"
                    }`}
                  >
                    {u.status || "active"}
                  </span>

                  <button
                    onClick={() => toggleUserStatus(u.email)}
                    className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                      u.status === "blocked"
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "bg-red-600 hover:bg-red-700 text-white"
                    }`}
                  >
                    {u.status === "blocked" ? "Unblock" : "Block"}
                  </button>
                </div>
              </div>
            ))
          )}
        </Section>
        {/* JOB LIST */}
        <Section title="Recently Posted Jobs">
          {jobs
            .slice(-5)
            .reverse()
            .map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="border border-gray-200 dark:border-gray-700 p-4 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <h3 className="font-semibold text-gray-800 dark:text-white">
                  {job.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {job.location}
                </p>
              </div>
            ))}
        </Section>
        {/* APPLICATIONS */}
        <Section title="Recent Applications">
          {recentApplications.length === 0 ? (
            <Empty text="No applications" />
          ) : (
            recentApplications.map((app, i) => (
              <div
                key={i}
                className="border border-gray-200 dark:border-gray-700 p-4 rounded-xl transition-colors"
              >
                <h3 className="font-semibold text-gray-800 dark:text-white">
                  {app.jobTitle}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {app.appliedBy} • {app.status}
                </p>
              </div>
            ))
          )}
        </Section>
      </div>

      {/* job detail */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-900 w-[600px] max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-2xl transition-colors">
            <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
              {selectedJob.title}
            </h2>
            <p>📍 {selectedJob.location}</p>
            <p>💼 {selectedJob.jobtype}</p>
            <p className="text-green-600 dark:text-green-400 font-medium">
              💰 ₹{selectedJob.salaryMin} – ₹{selectedJob.salaryMax}
            </p>
            <p>Experience: {selectedJob.experience}</p>

            <div className="mt-4">
              <h3 className="font-semibold text-gray-800 dark:text-white">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mt-1">
                {selectedJob.description}
              </p>
            </div>

            <div className="flex justify-end mt-6">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600 text-gray-800 dark:text-white rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* REUSABLE COMPONENTS UPDATED FOR DARK MODE */
const Stat = ({ icon, label, value }) => (
  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow dark:shadow-none dark:border dark:border-gray-800 flex items-center gap-4 transition-colors">
    <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl text-blue-600 dark:text-blue-400">
      {icon}
    </div>
    <div>
      <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
        {value}
      </h3>
      <p className="text-gray-500 dark:text-gray-400">{label}</p>
    </div>
  </div>
);

const Section = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow dark:shadow-none dark:border dark:border-gray-800 space-y-4 transition-colors">
    <h2 className="text-xl font-bold text-gray-800 dark:text-white">{title}</h2>
    {children}
  </div>
);

const Empty = ({ text }) => (
  <p className="text-gray-500 dark:text-gray-500 text-sm italic">{text}</p>
);

export default AdminDashboardHome;
