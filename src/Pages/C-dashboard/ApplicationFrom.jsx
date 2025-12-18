import { useParams, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import {
  MapPin,
  BriefcaseBusiness,
  IndianRupee,
  Clock,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Layers,
  Upload,
  X,
} from "lucide-react";
import toast from "react-hot-toast";

function ApplicationForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [resume, setResume] = useState(null);

  const loggedInUser = JSON.parse(localStorage.getItem("user"));

  const addNotification = (title, message, userEmail) => {
    const old = JSON.parse(localStorage.getItem("notifications")) || [];
    localStorage.setItem(
      "notifications",
      JSON.stringify([
        {
          title,
          message,
          forEmail: userEmail,
          time: new Date().toLocaleString(),
        },
        ...old,
      ])
    );
  };

  const formatSalary = (min, max) => {
    return `₹${min?.toLocaleString()} - ₹${max?.toLocaleString()}`;
  };

  useEffect(() => {
    fetch(`https://69298b719d311cddf34a561f.mockapi.io/companyDetails/${id}`)
      .then((res) => res.json())
      .then((data) => setJob(data))
      .catch(() => console.log("Error loading job"));
  }, [id]);

  const handleSubmit = () => {
    if (!name || !email || !contact || !resume) {
      toast.error("Please fill all fields!");
      return;
    }

    if (!loggedInUser) {
      toast.error("Please login to apply!");
      navigate("/login");
      return;
    }

    if (email !== loggedInUser.email) {
      toast.error("Email must match logged-in email!");
      return;
    }

    const applications = JSON.parse(localStorage.getItem("applications")) || [];

    const alreadyApplied = applications.some(
      (app) => app.jobId === job.id && app.appliedBy === email
    );

    if (alreadyApplied) {
      toast.error("You already applied for this job!");
      return;
    }

    applications.push({
      id: Date.now(),
      jobId: job.id,
      jobTitle: job.title,
      employerEmail: job.postedBy,
      appliedBy: email,
      name,
      contact,
      resume,
      status: "Pending",
      appliedAt: new Date().toISOString(),
    });

    localStorage.setItem("applications", JSON.stringify(applications));

    addNotification(
      "Application Submitted",
      `You applied for ${job.title} successfully`,
      email
    );

    toast.success("Application submitted!");
    navigate("/candidate-dashboard");
  };

  if (!job)
    return (
      <div className="flex justify-center items-center h-screen text-gray-500 bg-gray-50 dark:bg-gray-950 dark:text-gray-400">
        Loading Job Details...
      </div>
    );

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen pb-10 md:pb-20 transition-colors duration-300">
      <div className="max-w-4xl mx-auto pt-6 md:pt-10 px-4">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors">
          {/* Header */}
          <div className="bg-slate-50 dark:bg-gray-800 p-5 md:p-8 border-b border-gray-100 dark:border-gray-700 transition-colors">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    {job.jobtype}
                  </span>
                  <span className="bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide flex items-center gap-1">
                    <Layers size={12} /> {job.category}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
                  {job.title}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-2 flex items-center gap-2 font-medium text-sm md:text-base">
                  <MapPin size={18} className="text-gray-400" /> {job.location}
                </p>
              </div>

              <div className="flex flex-col items-start md:items-end text-left md:text-right w-full md:w-auto mt-2 md:mt-0">
                <span className="text-xs text-gray-400 font-semibold uppercase">
                  Posted on
                </span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-1">
                  <Calendar size={14} /> {job.postedDate || "Recently"}
                </span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 divide-x divide-gray-100 dark:divide-gray-800 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors">
            <div className="p-4 md:p-5 flex flex-col items-center justify-center text-center">
              <span className="text-gray-400 mb-1">
                <IndianRupee size={20} />
              </span>
              <span className="font-bold text-gray-800 dark:text-white text-base md:text-lg">
                {formatSalary(job.salaryMin, job.salaryMax)}
              </span>
              <span className="text-xs text-gray-500 uppercase font-semibold">
                Salary
              </span>
            </div>
            <div className="p-4 md:p-5 flex flex-col items-center justify-center text-center">
              <span className="text-gray-400 mb-1">
                <BriefcaseBusiness size={20} />
              </span>
              <span className="font-bold text-gray-800 dark:text-white text-base md:text-lg">
                {job.experience}
              </span>
              <span className="text-xs text-gray-500 uppercase font-semibold">
                Experience
              </span>
            </div>
            <div className="col-span-2 md:col-span-1 p-4 md:p-5 flex flex-col items-center justify-center text-center border-t md:border-t-0 border-gray-100 dark:border-gray-800">
              <span className="text-gray-400 mb-1">
                <Clock size={20} />
              </span>
              <span className="font-bold text-gray-800 dark:text-white text-base md:text-lg">
                {job.jobtype}
              </span>
              <span className="text-xs text-gray-500 uppercase font-semibold">
                Type
              </span>
            </div>
          </div>

          <div className="p-5 md:p-8 space-y-6 md:space-y-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3 border-l-4 border-blue-600 pl-3">
                About the Role
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base whitespace-pre-line">
                {job.description}
              </p>
            </div>

            {/* Responsibilities */}
            {job.responsibilities?.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-blue-600 pl-3">
                  Key Responsibilities
                </h3>
                <ul className="space-y-3">
                  {job.responsibilities.map((res, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-gray-700 dark:text-gray-300 text-sm md:text-base"
                    >
                      <CheckCircle2
                        size={20}
                        className="text-green-500 mt-0.5 shrink-0"
                      />
                      <span className="leading-relaxed">{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Requirements */}
            {job.requirements?.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-blue-600 pl-3">
                  Requirements
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {job.requirements.map((req, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg border border-gray-100 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></div>
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Skills */}
            {job.skills?.length > 0 && (
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 border-l-4 border-blue-600 pl-3">
                  Skills Required
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-semibold border border-indigo-100 dark:border-indigo-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer Action */}
          <div className="p-5 md:p-6 bg-gray-50 dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 flex flex-col md:flex-row justify-between items-center gap-4 transition-colors">
            <div className="text-center md:text-left">
              <p className="font-semibold text-gray-900 dark:text-white">
                Interested in this role?
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Apply now to start your journey.
              </p>
            </div>
            <button
              onClick={() => setOpenForm(true)}
              className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-blue-500/30 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              Apply Now <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      {openForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
          {/* Container */}
          <div className="bg-white dark:bg-gray-900 p-5 md:p-8 rounded-2xl w-full max-w-lg shadow-2xl relative max-h-[90vh] overflow-y-auto transition-colors">
            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
                Application Form
              </h2>
              <button
                onClick={() => setOpenForm(false)}
                className="text-gray-400 hover:text-gray-600 dark:text-gray-400 dark:hover:text-white p-1 bg-gray-100 dark:bg-gray-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Doe"
                  className="w-full border border-gray-300 dark:border-gray-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. john@example.com"
                  className="w-full border border-gray-300 dark:border-gray-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  className="w-full border border-gray-300 dark:border-gray-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Upload Resume (PDF)
                </label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition cursor-pointer relative">
                  <input
                    type="file"
                    accept="application/pdf"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (!file) return;
                      if (file.type !== "application/pdf") {
                        toast.error("Only PDF allowed");
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = () => {
                        setResume({
                          name: file.name,
                          data: reader.result,
                        });
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                  <Upload size={32} className="text-gray-400 mb-2" />
                  {resume ? (
                    <p className="text-sm font-semibold text-green-600 break-all">
                      {resume.name}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Click to upload or drag and drop
                    </p>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setOpenForm(false)}
                className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-medium rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-500/30 transition"
              >
                Submit Application
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ApplicationForm;
