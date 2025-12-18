import { useEffect, useState } from "react";
import {
  Check,
  X,
  Calendar,
  MapPin,
  Phone,
  Clock,
  Mail,
  FileText,
  Briefcase,
  User,
  ChevronRight,
} from "lucide-react";
import toast from "react-hot-toast";

function ApplyDetail() {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [interviewForm, setInterviewForm] = useState({
    date: "",
    time: "",
    address: "",
    contactPerson: "",
  });

  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = () => {
    const allApps = JSON.parse(localStorage.getItem("applications")) || [];
    const myApps = allApps.filter(
      (app) => app.employerEmail === currentUser?.email
    );
    setApplications(myApps);
  };

  const addNotification = (title, message, forEmail, type, details = null) => {
    const old = JSON.parse(localStorage.getItem("notifications")) || [];
    localStorage.setItem(
      "notifications",
      JSON.stringify([
        {
          title,
          message,
          forEmail,
          type,
          details,
          time: new Date().toLocaleString(),
        },
        ...old,
      ])
    );
  };

  const handleReject = (appId) => {
    if (!window.confirm("Are you sure you want to reject this candidate?"))
      return;

    const allApps = JSON.parse(localStorage.getItem("applications")) || [];
    const updated = allApps.map((app) =>
      app.id === appId ? { ...app, status: "Rejected" } : app
    );

    localStorage.setItem("applications", JSON.stringify(updated));
    loadApplications();
    toast.error("Candidate Rejected");
  };

  const openInterviewModal = (app) => {
    setSelectedApp(app);
    setInterviewForm({ date: "", time: "", address: "", contactPerson: "" });
  };

  const handleSelectSubmit = () => {
    if (!interviewForm.date || !interviewForm.time || !interviewForm.address) {
      toast.error("Please fill in all interview details.");
      return;
    }

    const allApps = JSON.parse(localStorage.getItem("applications")) || [];
    const updated = allApps.map((app) =>
      app.id === selectedApp.id
        ? { ...app, status: "Selected", interviewDetails: interviewForm }
        : app
    );

    localStorage.setItem("applications", JSON.stringify(updated));

    addNotification(
      "Interview Scheduled",
      `You have been selected for the ${selectedApp.jobTitle} position.`,
      selectedApp.appliedBy,
      "Selected",
      interviewForm
    );

    toast.success("Candidate Selected & Interview Scheduled");
    setSelectedApp(null);
    loadApplications();
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Selected":
        return "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800";
      case "Rejected":
        return "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800";
      default:
        return "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800";
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-3 font-sans transition-colors duration-300">
      <div>
        {applications.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 text-center transition-colors">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full mb-4">
              <Briefcase
                className="text-gray-400 dark:text-gray-500"
                size={40}
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
              No Applications Yet
            </h3>
            <p className="text-gray-500 dark:text-gray-500 max-w-sm mt-2">
              Wait for candidates to apply to your posted jobs. They will appear
              here.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app.id}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-md transition-all duration-200"
            >
              {/* Card Layout */}
              <div className="p-5 md:p-6 flex flex-col md:flex-row justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between md:justify-start gap-3 md:gap-4 mb-2">
                    <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">
                      {app.jobTitle}
                    </h2>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700 dark:text-gray-200 font-medium mb-4">
                    <User size={18} className="text-gray-400" />
                    {app.name}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-6 text-sm text-gray-600 dark:text-gray-400">
                    <div className="flex items-center gap-2">
                      <Mail
                        size={16}
                        className="text-blue-500 dark:text-blue-400 shrink-0"
                      />
                      <span className="break-all">{app.appliedBy}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone
                        size={16}
                        className="text-blue-500 dark:text-blue-400 shrink-0"
                      />
                      {app.contact}
                    </div>
                  </div>

                  {/* Resume */}
                  {app.resume && (
                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                      <a
                        href={app.resume.data}
                        download={app.resume.name}
                        className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-3 py-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors w-full md:w-auto justify-center md:justify-start"
                      >
                        <FileText size={16} />
                        <span className="truncate max-w-[200px]">
                          {app.resume.name}
                        </span>
                      </a>
                    </div>
                  )}

                  {app.status === "Selected" && app.interviewDetails && (
                    <div className="mt-4 bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                      <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wide mb-2">
                        Interview Scheduled
                      </h4>
                      <div className="flex flex-wrap gap-4 text-sm text-emerald-800 dark:text-emerald-300">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} /> {app.interviewDetails.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock size={14} /> {app.interviewDetails.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} /> {app.interviewDetails.address}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
                {/* Right Side */}
                <div
                  className="
                    grid grid-cols-2 gap-3 
                    md:flex md:flex-col md:items-end md:justify-start 
                    border-t md:border-t-0 md:border-l border-gray-100 dark:border-gray-800
                    pt-4 md:pt-0 md:pl-6 md:min-w-[140px]
                "
                >
                  {app.status === "Pending" ? (
                    <>
                      <button
                        onClick={() => openInterviewModal(app)}
                        className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm text-sm font-medium w-full"
                      >
                        <Check size={16} /> Accept
                      </button>
                      <button
                        onClick={() => handleReject(app.id)}
                        className="flex items-center justify-center gap-2 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-700 px-4 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-900 transition-colors text-sm font-medium w-full"
                      >
                        <X size={16} /> Reject
                      </button>
                    </>
                  ) : (
                    <div className="col-span-2 md:col-auto text-gray-400 dark:text-gray-600 text-sm italic text-center md:text-right">
                      No actions available
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* INTERVIEW MODAL */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-[95%] md:w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto transition-colors">
            <div className="bg-gray-50 dark:bg-gray-800 px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center sticky top-0 z-10">
              <div>
                <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                  Schedule Interview
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Candidate: {selectedApp.name}
                </p>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">
                    Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
                      onChange={(e) =>
                        setInterviewForm({
                          ...interviewForm,
                          date: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">
                    Time
                  </label>
                  <div className="relative">
                    <input
                      type="time"
                      className="w-full border border-gray-300 dark:border-gray-700 rounded-lg p-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
                      onChange={(e) =>
                        setInterviewForm({
                          ...interviewForm,
                          time: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">
                  Location / Link
                </label>
                <div className="relative">
                  <MapPin
                    size={16}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <input
                    placeholder="e.g. Office HQ, Room 304"
                    className="w-full border border-gray-300 dark:border-gray-700 rounded-lg pl-9 p-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
                    onChange={(e) =>
                      setInterviewForm({
                        ...interviewForm,
                        address: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">
                  Contact Person
                </label>
                <div className="relative">
                  <User
                    size={16}
                    className="absolute left-3 top-3 text-gray-400"
                  />
                  <input
                    placeholder="e.g. HR Manager"
                    className="w-full border border-gray-300 dark:border-gray-700 rounded-lg pl-9 p-2.5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
                    onChange={(e) =>
                      setInterviewForm({
                        ...interviewForm,
                        contactPerson: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 px-6 py-4 flex gap-3 justify-end sticky bottom-0 z-10 transition-colors">
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSelectSubmit}
                className="px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all"
              >
                Confirm Schedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplyDetail;
