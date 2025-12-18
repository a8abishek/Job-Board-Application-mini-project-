import { useState } from "react";
import toast from "react-hot-toast";
import { Pencil, Trash2, Eye, MapPin, Briefcase } from "lucide-react";

function MyApplications() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [applications, setApplications] = useState(
    JSON.parse(localStorage.getItem("applications")) || []
  );

  const [editData, setEditData] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const myJobs = applications.filter((app) => app.appliedBy === user.email);

  const handleDelete = (jobId) => {
    const updated = applications.filter((app) => app.jobId !== jobId);
    localStorage.setItem("applications", JSON.stringify(updated));
    setApplications(updated);
    toast.success("Application deleted!");
  };

  const handleSaveEdit = () => {
    if (!editData.name || !editData.contact) {
      toast.error("Please fill all fields!");
      return;
    }

    const updated = applications.map((app) =>
      app.jobId === editData.jobId ? editData : app
    );

    localStorage.setItem("applications", JSON.stringify(updated));
    setApplications(updated);
    toast.success("Application updated!");
    setEditData(null);
  };

  const fetchJobDetails = async (jobId) => {
    try {
      const res = await fetch(
        `https://69298b719d311cddf34a561f.mockapi.io/companyDetails/${jobId}`
      );

      if (!res.ok) throw new Error("Failed to fetch");

      const data = await res.json();
      setSelectedJob(data);

      const appIndex = applications.findIndex((app) => app.jobId === jobId);

      if (appIndex !== -1 && !applications[appIndex].location) {
        const updatedApps = [...applications];

        updatedApps[appIndex] = {
          ...updatedApps[appIndex],
          location: data.location,
          jobtype: data.jobtype,
          salaryMin: data.salaryMin,
          salaryMax: data.salaryMax,
        };
        setApplications(updatedApps);
        localStorage.setItem("applications", JSON.stringify(updatedApps));
      }
    } catch (error) {
      console.error("Error fetching job details:", error);
      toast.error("Unable to load job details");
    }
  };

  return (
    <div className="min-h-screen p-4 transition-colors duration-300">
      {myJobs.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-gray-500 dark:text-gray-400">
          <p>No applications found.</p>
        </div>
      ) : (
        <div>
          <div className="hidden md:block bg-white dark:bg-gray-900 rounded-xl shadow-lg p-4 overflow-x-auto transition-colors">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-blue-600 text-white text-left">
                  <th className="px-3 py-2 rounded-tl-lg">Job Title</th>
                  <th className="px-3 py-2">Location</th>
                  <th className="px-3 py-2">Applied Date</th>
                  <th className="px-3 py-2 text-center">Edit</th>
                  <th className="px-3 py-2 text-center rounded-tr-lg">
                    Delete
                  </th>
                </tr>
              </thead>
              <tbody>
                {myJobs.map((app) => (
                  <tr
                    key={app.jobId}
                    onClick={() => fetchJobDetails(app.jobId)}
                    className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer"
                  >
                    <td className="p-3 font-medium text-gray-800 dark:text-white">
                      {app.jobTitle}
                    </td>
                    <td className="p-3 text-gray-600 dark:text-gray-300">
                      {app.location ? (
                        app.location
                      ) : (
                        <span className="text-orange-400 text-xs">
                          (Click to sync)
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-gray-600 dark:text-gray-300">
                      {new Date(app.appliedAt).toLocaleDateString()}
                    </td>

                    {/* Edit Btn */}
                    <td className="p-3 text-center">
                      <button
                        className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 p-2 rounded hover:bg-green-200 dark:hover:bg-green-900/50 transition"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditData(app);
                        }}
                      >
                        <Pencil size={18} />
                      </button>
                    </td>

                    {/* Delete Btn */}
                    <td className="p-3 text-center">
                      <button
                        className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 p-2 rounded hover:bg-red-200 dark:hover:bg-red-900/50 transition"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(app.jobId);
                        }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 🔵 MOBILE CARDS */}
          <div className="md:hidden space-y-4">
            {myJobs.map((app) => (
              <div
                key={app.jobId}
                className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow border border-gray-200 dark:border-gray-800"
                onClick={() => fetchJobDetails(app.jobId)}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 dark:text-white">
                      {app.jobTitle}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-1">
                      <MapPin size={14} />
                      {app.location || "Click to sync"}
                    </p>
                  </div>
                  <span className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 px-2 py-1 rounded font-medium">
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <button
                    className="text-sm text-blue-600 dark:text-blue-400 font-medium flex items-center gap-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      fetchJobDetails(app.jobId);
                    }}
                  >
                    <Eye size={16} /> View Details
                  </button>

                  <div className="flex gap-2">
                    <button
                      className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 p-2 rounded-lg hover:bg-green-200 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditData(app);
                      }}
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      className="bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 p-2 rounded-lg hover:bg-red-200 transition"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(app.jobId);
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDIT*/}
      {editData && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 p-6 rounded-xl w-full max-w-sm md:w-96 shadow-2xl border dark:border-gray-800 animate-in fade-in zoom-in duration-200 transition-colors">
            <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
              <Pencil size={20} className="text-blue-600 dark:text-blue-400" />{" "}
              Edit Application
            </h2>

            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Name
            </label>
            <input
              className="border border-gray-300 dark:border-gray-700 w-full p-2.5 rounded-lg mb-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={editData.name}
              onChange={(e) =>
                setEditData({ ...editData, name: e.target.value })
              }
            />

            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Contact Number
            </label>
            <input
              className="border border-gray-300 dark:border-gray-700 w-full p-2.5 rounded-lg mb-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              value={editData.contact}
              onChange={(e) =>
                setEditData({ ...editData, contact: e.target.value })
              }
            />

            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Update Resume
            </label>
            <input
              type="file"
              className="border border-gray-300 dark:border-gray-700 w-full p-2 rounded-lg mb-4 text-sm text-gray-500 dark:text-gray-400"
              onChange={(e) =>
                setEditData({
                  ...editData,
                  resume: e.target.files[0]?.name,
                })
              }
            />

            <div className="flex gap-3">
              <button
                className="flex-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition font-medium"
                onClick={() => setEditData(null)}
              >
                Cancel
              </button>
              <button
                className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition font-medium shadow-md shadow-blue-200 dark:shadow-none"
                onClick={handleSaveEdit}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/*JOB DETAILS ) */}
      {selectedJob && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-2xl w-full max-w-2xl shadow-2xl border dark:border-gray-800 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200 transition-colors">
            <div className="flex justify-between items-start mb-6 border-b dark:border-gray-800 pb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedJob.title}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                  Posted on:{" "}
                  {new Date(selectedJob.postedDate).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white bg-gray-100 dark:bg-gray-800 p-2 rounded-full transition-colors"
              >
                <span className="sr-only">Close</span>✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                <MapPin className="text-blue-600 dark:text-blue-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
                    Location
                  </p>
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    {selectedJob.location}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                <Briefcase className="text-purple-600 dark:text-purple-400" />
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
                    Job Type
                  </p>
                  <p className="font-medium text-gray-800 dark:text-gray-200">
                    {selectedJob.jobtype}
                  </p>
                </div>
              </div>

              <div className="p-3 border dark:border-gray-700 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
                  Salary
                </p>
                <p className="font-medium text-green-600 dark:text-green-400">
                  ₹{selectedJob.salaryMin} - ₹{selectedJob.salaryMax}
                </p>
              </div>

              <div className="p-3 border dark:border-gray-700 rounded-lg">
                <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
                  Experience
                </p>
                <p className="font-medium text-gray-800 dark:text-gray-200">
                  {selectedJob.experience}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Description
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {selectedJob.description}
              </p>
            </div>

            {/* Responsibilities */}
            <div className="mb-4">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Responsibilities
              </h3>
              <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300 text-sm space-y-1">
                {selectedJob.responsibilities?.map((res, index) => (
                  <li key={index}>{res}</li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="mb-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                Requirements
              </h3>
              <ul className="list-disc pl-5 text-gray-600 dark:text-gray-300 text-sm space-y-1">
                {selectedJob.requirements?.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </div>

            {/* Close btn */}
            <div className="flex justify-end pt-4 border-t dark:border-gray-800">
              <button
                className="bg-gray-800 text-white px-6 py-2.5 rounded-lg hover:bg-black dark:bg-gray-800 dark:hover:bg-gray-700 transition font-medium"
                onClick={() => setSelectedJob(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyApplications;
