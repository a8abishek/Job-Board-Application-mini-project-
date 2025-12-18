import { useEffect, useState } from "react";
import {
  Trash2,
  Pencil,
  X,
  MapPin,
  Briefcase,
  IndianRupee,
  Layers,
  Clock,
  Plus,
  Minus,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = "https://69298b719d311cddf34a561f.mockapi.io/companyDetails";

function Viewjobpast() {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [editJob, setEditJob] = useState(null);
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
    } catch (error) {
      console.error("Error fetching jobs:", error);
    }
  };

  const myJobs = jobs.filter((job) => {
    if (!job.postedBy || !employerEmail) return false;
    return job.postedBy.toLowerCase() === employerEmail.toLowerCase();
  });

  const deleteJob = async (id, e) => {
    e?.stopPropagation();
    if (
      !window.confirm("Are you sure you want to permanently delete this job?")
    )
      return;
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (response.ok) {
        setSelectedJob(null);
        setEditJob(null);
        loadJobs();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const repostJob = async (job) => {
    if (
      !window.confirm(
        "Do you want to repost this job? It will be active again."
      )
    )
      return;

    const updatedJob = {
      ...job,
      status: "active",
      rejectionReason: "",
      postedDate: new Date().toISOString().split("T")[0],
    };

    try {
      await fetch(`${API_URL}/${job.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedJob),
      });
      alert("Job Reposted Successfully!");
      setSelectedJob(null);
      loadJobs();
    } catch (error) {
      console.error(error);
    }
  };

  const updateJob = async () => {
    try {
      const response = await fetch(`${API_URL}/${editJob.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editJob),
      });
      if (response.ok) {
        setEditJob(null);
        loadJobs();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleArrayChange = (field, index, value) => {
    const newArray = [...editJob[field]];
    newArray[index] = value;
    setEditJob({ ...editJob, [field]: newArray });
  };

  const addArrayItem = (field) => {
    const newArray = editJob[field] ? [...editJob[field], ""] : [""];
    setEditJob({ ...editJob, [field]: newArray });
  };

  const removeArrayItem = (field, index) => {
    const newArray = editJob[field].filter((_, i) => i !== index);
    setEditJob({ ...editJob, [field]: newArray });
  };

  return (
    <div className="min-h-screen p-4 md:p-0 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myJobs.length === 0 ? (
            <div className="col-span-full flex flex-col text-gray-400 dark:text-gray-500 items-center justify-center py-10">
              <Briefcase size={48} className="mb-4 opacity-50" />
              <p className="text-lg">No jobs posted yet.</p>
            </div>
          ) : (
            myJobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className={`group bg-white dark:bg-gray-900 rounded-2xl border p-6 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden ${
                  job.status === "rejected"
                    ? "border-red-300 ring-1 ring-red-50 dark:border-red-900 dark:ring-red-900/30"
                    : "border-gray-200 dark:border-gray-800"
                }`}
              >
                <div className="absolute top-4 right-4">
                  <span
                    className={`text-xs font-bold px-2 py-1 rounded uppercase ${
                      job.status === "active"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : job.status === "rejected"
                        ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    }`}
                  >
                    {job.status || "Active"}
                  </span>
                </div>

                <div className="pl-0 md:pl-3 pt-6 md:pt-0">
                  <h3 className="font-bold text-xl text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                    {job.title}
                  </h3>

                  <div className="flex flex-wrap gap-2 mb-4 mt-2">
                    <Badge
                      icon={<Briefcase size={12} />}
                      text={job.jobtype}
                      color="blue"
                    />
                    <Badge
                      icon={<MapPin size={12} />}
                      text={job.location}
                      color="purple"
                    />
                    <Badge
                      icon={<Layers size={12} />}
                      text={job.category}
                      color="green"
                    />
                  </div>

                  <div className="space-y-1 mb-6">
                    <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
                      <IndianRupee size={14} className="text-gray-400" />
                      <span className="font-medium">
                        {job.salaryMin} - {job.salaryMax}
                      </span>
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                      <Clock size={14} className="text-gray-400" />
                      Experience: {job.experience}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                    <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                      Click to view
                    </span>
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditJob(job);
                        }}
                        className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil size={18} />
                      </button>
                      <button
                        onClick={(e) => deleteJob(job.id, e)}
                        className="p-2 bg-gray-100 dark:bg-gray-800 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* VIEW */}
      {selectedJob && (
        <Modal onClose={() => setSelectedJob(null)} title="Job Details">
          <div className="space-y-6">
            {selectedJob.status === "rejected" && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-xl p-4 flex flex-col md:flex-row gap-3 items-start">
                <AlertCircle
                  className="text-red-600 dark:text-red-400 mt-1 shrink-0"
                  size={20}
                />
                <div className="w-full">
                  <h4 className="font-bold text-red-700 dark:text-red-400">
                    Application Rejected
                  </h4>
                  <p className="text-red-600 dark:text-red-300 text-sm mt-1 mb-3">
                    {selectedJob.rejectionReason ||
                      "No specific reason provided."}
                  </p>
                  <button
                    onClick={() => repostJob(selectedJob)}
                    className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 text-sm font-medium w-full md:w-auto justify-center"
                  >
                    <RefreshCw size={16} /> Repost Job (Fix & Activate)
                  </button>
                </div>
              </div>
            )}
            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {selectedJob.title}
              </h2>
              <div className="flex flex-wrap gap-3 text-sm text-gray-600 dark:text-gray-400 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin size={14} /> {selectedJob.location}
                </span>
                <span className="text-gray-300 dark:text-gray-600 hidden md:inline">
                  |
                </span>
                <span className="flex items-center gap-1">
                  <Briefcase size={14} /> {selectedJob.jobtype}
                </span>
                <span className="text-gray-300 dark:text-gray-600 hidden md:inline">
                  |
                </span>
                <span className="flex items-center gap-1 font-semibold text-green-700 dark:text-green-400">
                  ₹{selectedJob.salaryMin} - ₹{selectedJob.salaryMax}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Description
                </h4>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-wrap bg-white dark:bg-gray-800 p-3 rounded-lg border dark:border-gray-700">
                  {selectedJob.description}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Section
                  title="Skills"
                  items={selectedJob.skills}
                  color="blue"
                />
                <Section
                  title="Requirements"
                  items={selectedJob.requirements}
                  color="red"
                />
              </div>
              <Section
                title="Responsibilities"
                items={selectedJob.responsibilities}
                color="indigo"
              />
            </div>
          </div>
        </Modal>
      )}

      {/* EDIT */}
      {editJob && (
        <Modal onClose={() => setEditJob(null)} title="Edit Job Posting">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Job Title"
                value={editJob.title}
                onChange={(e) =>
                  setEditJob({ ...editJob, title: e.target.value })
                }
              />
              <Input
                label="Location"
                value={editJob.location}
                onChange={(e) =>
                  setEditJob({ ...editJob, location: e.target.value })
                }
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Category"
                value={editJob.category}
                onChange={(e) =>
                  setEditJob({ ...editJob, category: e.target.value })
                }
              />
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Job Type
                </label>
                {/* Added dark mode classes for select */}
                <select
                  className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  value={editJob.jobtype}
                  onChange={(e) =>
                    setEditJob({ ...editJob, jobtype: e.target.value })
                  }
                >
                  <option value="Full Time">Full Time</option>
                  <option value="Part Time">Part Time</option>
                  <option value="Contract">Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Min Salary"
                type="number"
                value={editJob.salaryMin}
                onChange={(e) =>
                  setEditJob({ ...editJob, salaryMin: e.target.value })
                }
              />
              <Input
                label="Max Salary"
                type="number"
                value={editJob.salaryMax}
                onChange={(e) =>
                  setEditJob({ ...editJob, salaryMax: e.target.value })
                }
              />
              <Input
                label="Experience"
                value={editJob.experience}
                onChange={(e) =>
                  setEditJob({ ...editJob, experience: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                rows="4"
                value={editJob.description}
                onChange={(e) =>
                  setEditJob({ ...editJob, description: e.target.value })
                }
              />
            </div>
            <DynamicListEdit
              title="Skills"
              items={editJob.skills}
              onChange={(id, val) => handleArrayChange("skills", id, val)}
              onAdd={() => addArrayItem("skills")}
              onRemove={(id) => removeArrayItem("skills", id)}
            />
            <DynamicListEdit
              title="Requirements"
              items={editJob.requirements}
              onChange={(id, val) => handleArrayChange("requirements", id, val)}
              onAdd={() => addArrayItem("requirements")}
              onRemove={(id) => removeArrayItem("requirements", id)}
            />
            <DynamicListEdit
              title="Responsibilities"
              items={editJob.responsibilities}
              onChange={(id, val) =>
                handleArrayChange("responsibilities", id, val)
              }
              onAdd={() => addArrayItem("responsibilities")}
              onRemove={(id) => removeArrayItem("responsibilities", id)}
            />

            <div className="pt-4 flex flex-col md:flex-row justify-end gap-3 border-t dark:border-gray-700 mt-4">
              <button
                onClick={() => setEditJob(null)}
                className="px-5 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg w-full md:w-auto"
              >
                Cancel
              </button>
              <button
                onClick={updateJob}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium shadow-md w-full md:w-auto"
              >
                Save Changes
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

// Reusable Input Components
const Input = ({ label, type = "text", value, onChange }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
      {label}
    </label>
    <input
      type={type}
      className="w-full border border-gray-300 dark:border-gray-600 p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
      value={value}
      onChange={onChange}
    />
  </div>
);
function DynamicListEdit({ title, items = [], onChange, onAdd, onRemove }) {
  return (
    <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-2">
        <label className="block text-sm font-bold text-gray-700 dark:text-gray-200">
          {title}
        </label>
        <button
          onClick={onAdd}
          className="text-xs flex items-center gap-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded hover:bg-blue-200"
        >
          <Plus size={12} /> Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex gap-2">
            <input
              value={item}
              onChange={(e) => onChange(index, e.target.value)}
              className="flex-1 border dark:border-gray-600 p-1.5 text-sm rounded outline-none focus:border-blue-400 bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
              placeholder={`Add ${title}...`}
            />
            <button
              onClick={() => onRemove(index)}
              className="text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 p-1 rounded"
            >
              <Minus size={16} />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-xs text-gray-400 italic">No items added yet.</p>
        )}
      </div>
    </div>
  );
}

function Badge({ icon, text, color }) {
  const colors = {
    blue: "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border-blue-100 dark:border-blue-800",
    purple:
      "bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-100 dark:border-purple-800",
    green:
      "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-100 dark:border-green-800",
    red: "bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-100 dark:border-red-800",
  };
  return (
    <span
      className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
        colors[color] || colors.blue
      }`}
    >
      {icon} {text}
    </span>
  );
}

function Modal({ children, onClose, title }) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[90vh]">
        <div className="flex justify-between items-center p-5 border-b dark:border-gray-800 sticky top-0 bg-white dark:bg-gray-900 z-10 rounded-t-2xl">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-black dark:hover:text-white p-2 rounded-full"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}

function Section({ title, items = [], color = "blue" }) {
  if (!items || items.length === 0) return null;
  const colors = {
    blue: "bg-blue-50 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200",
    red: "bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-200",
    indigo:
      "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-200",
  };
  return (
    <div className="mt-2">
      <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 uppercase tracking-wide">
        {title}
      </h5>
      <ul className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <li
            key={i}
            className={`${colors[color]} px-3 py-1 rounded-md text-sm font-medium`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Viewjobpast;
