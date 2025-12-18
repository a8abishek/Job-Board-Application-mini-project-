import { useState } from "react";
import axios from "axios";

function PostJob({ onJobPosted }) {
  const [open, setOpen] = useState(false);
  const user = JSON.parse(localStorage.getItem("user"));
  const employerEmail = user?.email;

  const [form, setForm] = useState({
    title: "",
    location: "",
    jobtype: "",
    salaryMin: "",
    salaryMax: "",
    experience: "",
    skills: "",
    description: "",
    responsibilities: "",
    requirements: "",
    postedDate: "",
    category: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!employerEmail) {
      alert("User not logged in");
      return;
    }

    const payload = {
      title: form.title,
      location: form.location,
      jobtype: form.jobtype,
      salaryMin: Number(form.salaryMin),
      salaryMax: Number(form.salaryMax),
      experience: form.experience,
      skills: form.skills ? form.skills.split(",").map((x) => x.trim()) : [],
      description: form.description,
      responsibilities: form.responsibilities
        ? form.responsibilities.split(",").map((x) => x.trim())
        : [],
      requirements: form.requirements
        ? form.requirements.split(",").map((x) => x.trim())
        : [],
      postedDate: form.postedDate,
      category: form.category,
      postedBy: employerEmail,
      status: "active",
      rejectionReason: "",
    };

    try {
      await axios.post(
        "https://69298b719d311cddf34a561f.mockapi.io/companyDetails",
        payload
      );

      alert("Job posted successfully!");

      setOpen(false);

      setForm({
        title: "",
        location: "",
        jobtype: "",
        salaryMin: "",
        salaryMax: "",
        experience: "",
        skills: "",
        description: "",
        responsibilities: "",
        requirements: "",
        postedDate: "",
        category: "",
      });

      onJobPosted && onJobPosted();
    } catch (err) {
      alert("Error posting job!");
      console.log(err);
    }
  };

  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-sm transition-colors"
      >
        + Post Job
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-900 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-xl shadow-lg p-6 transition-colors">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold text-gray-700 dark:text-white">
                Post a Job
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Job Title"
                name="title"
                value={form.title}
                onChange={handleChange}
              />
              <Input
                label="Location"
                name="location"
                value={form.location}
                onChange={handleChange}
              />
              <Select
                label="Job Type"
                name="jobtype"
                value={form.jobtype}
                onChange={handleChange}
                options={["Full-Time", "Part-Time", "Contract", "Internship"]}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Minimum Salary"
                  name="salaryMin"
                  value={form.salaryMin}
                  onChange={handleChange}
                />
                <Input
                  label="Maximum Salary"
                  name="salaryMax"
                  value={form.salaryMax}
                  onChange={handleChange}
                />
              </div>
              <Select
                label="Experience Required"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                options={[
                  "0-2 years",
                  "1-3 years",
                  "2-4 years",
                  "3-5 years",
                  "4-7 years",
                  "6+ years",
                ]}
              />
              <Select
                label="Category"
                name="category"
                value={form.category}
                onChange={handleChange}
                options={[
                  "Engineering & Software",
                  "Frontend/Web",
                  "Mobile",
                  "DevOps/Cloud",
                  "Data/ML/Analytics",
                  "Product/Design",
                  "Marketing/Growth",
                ]}
              />
              <Input
                label="Skills (comma separated)"
                name="skills"
                value={form.skills}
                onChange={handleChange}
              />
              <Input
                label="Responsibilities (comma separated)"
                name="responsibilities"
                value={form.responsibilities}
                onChange={handleChange}
              />
              <Input
                label="Requirements (comma separated)"
                name="requirements"
                value={form.requirements}
                onChange={handleChange}
              />

              <div>
                <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
                  Job Description
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                />
              </div>

              <Input
                type="date"
                label="Posted Date"
                name="postedDate"
                value={form.postedDate}
                onChange={handleChange}
              />

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 py-2 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Submit Job
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// Reusable Components
const Input = ({ label, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
      {label}
    </label>
    <input
      {...props}
      className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
    />
  </div>
);

const Select = ({ label, options, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
      {label}
    </label>
    <select
      {...props}
      className="w-full border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
    >
      <option value="">Select {label}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

export default PostJob;
