import { useEffect, useState } from "react";
import { CheckCircle, XCircle, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const JOB_API = "https://69298b719d311cddf34a561f.mockapi.io/companyDetails";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [search, setSearch] = useState("");
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [jobToReject, setJobToReject] = useState(null);
  const [rejectReason, setRejectReason] = useState("");

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    const res = await fetch(JOB_API);
    const data = await res.json();
    setJobs(data.reverse());
  };

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.location} ${job.jobtype} ${job.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const approveJob = async (e, job) => {
    e.stopPropagation();
    await fetch(`${JOB_API}/${job.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...job,
        status: "active",
        rejectionReason: "",
      }),
    });
    toast.success("Job approved");
    loadJobs();
  };

  const handleRejectClick = (e, job) => {
    e.stopPropagation();
    setJobToReject(job);
    setRejectReason("");
    setIsRejectModalOpen(true);
  };

  const confirmReject = async () => {
    if (!rejectReason.trim()) {
      toast.error("Please enter a reason");
      return;
    }

    await fetch(`${JOB_API}/${jobToReject.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...jobToReject,
        status: "rejected",
        rejectionReason: rejectReason,
      }),
    });

    toast.success("Job rejected");
    setIsRejectModalOpen(false);
    setJobToReject(null);
    loadJobs();
  };

  const deleteJob = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Delete this job?")) return;

    await fetch(`${JOB_API}/${id}`, { method: "DELETE" });
    toast.success("Job deleted");
    loadJobs();
  };

  return (
    <div className="w-[95%] mx-auto transition-colors duration-300">
      {/* SEARCH INPUT */}
      <input
        type="text"
        placeholder="Search by title, location, job type or status..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-6 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-colors"
      />
      {/* Job list */}
      {filteredJobs.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center">
          No matching jobs found
        </p>
      ) : (
        filteredJobs.map((job) => (
          <div
            key={job.id}
            onClick={() => setSelectedJob(job)}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-4 rounded-xl mb-4 shadow flex justify-between items-center cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            {/* LEFT */}
            <div>
              <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
                {job.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {job.location} • {job.jobtype}
              </p>
              <p className="text-sm mt-1 text-gray-600 dark:text-gray-300">
                Status:{" "}
                <span
                  className={`font-semibold uppercase text-xs px-2 py-0.5 rounded ${
                    job.status === "active"
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : job.status === "rejected"
                      ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                  }`}
                >
                  {job.status || "Pending"}
                </span>
              </p>
            </div>

            <div className="flex gap-3">
              {job.status !== "active" && (
                <button
                  onClick={(e) => approveJob(e, job)}
                  className="text-green-600 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20 p-2 rounded-full transition-colors"
                  title="Approve"
                >
                  <CheckCircle />
                </button>
              )}

              {job.status !== "rejected" && (
                <button
                  onClick={(e) => handleRejectClick(e, job)}
                  className="text-orange-600 hover:bg-orange-50 dark:text-orange-400 dark:hover:bg-orange-900/20 p-2 rounded-full transition-colors"
                  title="Reject"
                >
                  <XCircle />
                </button>
              )}

              <button
                onClick={(e) => deleteJob(e, job.id)}
                className="text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 p-2 rounded-full transition-colors"
                title="Delete"
              >
                <Trash2 />
              </button>
            </div>
          </div>
        ))
      )}

      {/* JOB DETAIL */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 w-[650px] max-h-[90vh] overflow-y-auto rounded-2xl p-6 shadow-xl transition-colors">
            <h2 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
              {selectedJob.title}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {selectedJob.location} • {selectedJob.jobtype}
            </p>
            {selectedJob.status === "rejected" && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-400 p-3 rounded-lg mb-4 text-sm">
                <strong>Rejection Reason:</strong> {selectedJob.rejectionReason}
              </div>
            )}

            <div className="space-y-3 text-gray-700 dark:text-gray-300">
              <p>
                <strong>Salary:</strong> ₹{selectedJob.salaryMin} – ₹
                {selectedJob.salaryMax}
              </p>
              <p>
                <strong>Experience:</strong> {selectedJob.experience}
              </p>
              <p>
                <strong>Category:</strong> {selectedJob.category}
              </p>

              <div>
                <strong>Description:</strong>
                <p className="text-gray-600 dark:text-gray-400 mt-1 whitespace-pre-line">
                  {selectedJob.description}
                </p>
              </div>

              <div>
                <strong>Skills:</strong>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedJob.skills?.map((s, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 rounded-full text-sm"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedJob(null)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* REJECT MODAL */}
      {isRejectModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl w-96 shadow-xl transition-colors">
            <h3 className="text-lg font-bold mb-2 text-gray-800 dark:text-white">
              Reject Job
            </h3>
            <textarea
              className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded h-24 mb-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
              placeholder="Enter reason..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsRejectModalOpen(false)}
                className="px-3 py-1 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmReject}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageJobs;
