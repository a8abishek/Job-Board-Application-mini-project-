import { useEffect, useState } from "react";
import { Users, Briefcase, UserCheck, ClipboardList, Loader2, ShieldAlert } from "lucide-react";
import { toast } from "react-hot-toast";

const JOB_API = "https://69298b719d311cddf34a561f.mockapi.io/companyDetails";
const USER_API = "https://69298b719d311cddf34a561f.mockapi.io/user";

function AdminDashboardHome() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    candidates: 0,
    employers: 0,
    jobs: 0,
    applications: 0,
  });

  const [recentUsers, setRecentUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [recentApplications, setRecentApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // Function to fetch all data from APIs
  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Users from API
      const userRes = await fetch(USER_API);
      const allUsers = await userRes.json();

      // 2. Fetch Jobs from API
      const jobRes = await fetch(JOB_API);
      const allJobs = await jobRes.json();

      // 3. Get Applications from LocalStorage (since they aren't on API yet)
      const allApps = JSON.parse(localStorage.getItem("applications")) || [];

      // Filter Logic
      const candidates = allUsers.filter((u) => u.account === "jobseeker");
      const employers = allUsers.filter((u) => u.account === "employer");

      // Update States
      setStats({
        totalUsers: allUsers.length,
        candidates: candidates.length,
        employers: employers.length,
        jobs: allJobs.length,
        applications: allApps.length,
      });

      setJobs(allJobs);
      setRecentUsers(allUsers.slice(-5).reverse());
      setRecentApplications(allApps.slice(-3).reverse());

    } catch (error) {
      console.error("Dashboard Fetch Error:", error);
      toast.error("Failed to sync data with server");
    } finally {
      setLoading(false);
    }
  };

  // Toggle User Status on API
  const toggleUserStatus = async (user) => {
    const newStatus = user.status === "blocked" ? "active" : "blocked";
    
    try {
      const res = await fetch(`${USER_API}/${user.id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        toast.success(`User ${newStatus === 'active' ? 'unblocked' : 'blocked'} successfully`);
        fetchDashboardData(); // Refresh data
      }
    } catch (error) {
      toast.error("Failed to update user status");
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600 mb-2" size={40} />
        <p className="text-gray-500 font-medium">Syncing with Jobpilot Server...</p>
      </div>
    );
  }

  return (
    <div className="w-[95%] mx-auto py-6 transition-colors duration-300">
      {/* STATS SECTION */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10">
        <Stat icon={<Users />} label="Total Users" value={stats.totalUsers} />
        <Stat icon={<UserCheck />} label="Candidates" value={stats.candidates} />
        <Stat icon={<Users />} label="Employers" value={stats.employers} />
        <Stat icon={<Briefcase />} label="Live Jobs" value={stats.jobs} />
        <Stat icon={<ClipboardList />} label="Applications" value={stats.applications} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* RECENT USERS FROM API */}
        <Section title="Recent Registrations (Live)">
          <div className="space-y-3">
            {recentUsers.length === 0 ? (
              <Empty text="No users found on API" />
            ) : (
              recentUsers.map((u) => (
                <div
                  key={u.id}
                  className="border border-gray-100 dark:border-gray-800 p-4 rounded-xl flex justify-between items-center bg-white dark:bg-gray-900 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-gray-800 flex items-center justify-center font-bold text-blue-600">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 dark:text-white capitalize text-sm">
                        {u.name}
                      </h3>
                      <p className="text-[10px] text-gray-500 dark:text-gray-400">
                        {u.email} • <span className="font-bold">{u.account}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleUserStatus(u)}
                      className={`px-3 py-1 rounded-md text-[10px] font-bold transition-all ${
                        u.status === "blocked"
                          ? "bg-green-600 text-white"
                          : "bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white"
                      }`}
                    >
                      {u.status === "blocked" ? "UNBLOCK" : "BLOCK"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </Section>

        {/* JOB FEED */}
        <Section title="Recently Posted Jobs">
          <div className="space-y-3">
            {jobs.slice(-5).reverse().map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="border border-gray-100 dark:border-gray-800 p-4 rounded-xl cursor-pointer hover:border-blue-500 bg-white dark:bg-gray-900 transition-all shadow-sm group"
              >
                <div className="flex justify-between items-start">
                  <h3 className="font-semibold text-gray-800 dark:text-white group-hover:text-blue-600 text-sm">
                    {job.title}
                  </h3>
                  <span className="text-[10px] text-gray-400">{job.location}</span>
                </div>
                <p className="text-[11px] text-gray-500 mt-1 uppercase tracking-wider font-bold">
                  {job.jobtype}
                </p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      {/* DETAIL MODAL */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-gray-900 w-full max-w-lg rounded-2xl p-6 shadow-2xl transition-colors border dark:border-gray-800">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                Job Overview
                </h2>
                <button onClick={() => setSelectedJob(null)} className="text-gray-400 hover:text-red-500">
                    <X size={20} />
                </button>
            </div>
            
            <div className="space-y-3 text-sm">
                <p className="dark:text-gray-300"><span className="font-bold text-blue-600">Title:</span> {selectedJob.title}</p>
                <p className="dark:text-gray-300"><span className="font-bold text-blue-600">Salary:</span> ₹{selectedJob.salaryMin} - ₹{selectedJob.salaryMax}</p>
                <p className="dark:text-gray-300 font-medium italic bg-gray-50 dark:bg-gray-800 p-3 rounded">
                    {selectedJob.description}
                </p>
            </div>

            <button
                onClick={() => setSelectedJob(null)}
                className="w-full mt-6 py-2 bg-gray-800 dark:bg-gray-700 text-white rounded-lg font-bold"
            >
                Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const Stat = ({ icon, label, value }) => (
  <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col items-center text-center">
    <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-blue-600 dark:text-blue-400 mb-2">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 dark:text-white">
      {value}
    </h3>
    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{label}</p>
  </div>
);

const Section = ({ title, children }) => (
  <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-100 dark:border-gray-800">
    <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-6 border-l-4 border-blue-600 pl-3">{title}</h2>
    {children}
  </div>
);

const Empty = ({ text }) => (
  <p className="text-gray-400 text-sm italic py-10 text-center">{text}</p>
);

const X = ({size}) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;

export default AdminDashboardHome;