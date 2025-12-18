import { useState, useEffect } from "react";
import { Pencil } from "lucide-react";

function EmployerProfile() {
  const [editMode, setEditMode] = useState(false);
  const [step, setStep] = useState(1);

  const [profile, setProfile] = useState({
    // Company Basic Details
    companyName: "",
    employerName: "",
    email: "",
    phone: "",
    location: "",
    about: "",

    // Business/Professional Details
    industry: "",
    companySize: "",
    website: "",
    foundedYear: "",
    description: "",
  });

  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("employerProfile"));
    const user = JSON.parse(localStorage.getItem("user"));
    let updated = { ...profile };

    if (savedProfile) updated = savedProfile;

    if (user) {
      updated.employerName = user.name || updated.employerName;
      updated.email = user.email || updated.email;
    }

    setProfile(updated);
  }, []);

  const handleSave = () => {
    localStorage.setItem("employerProfile", JSON.stringify(profile));
    setEditMode(false);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 relative transition-colors duration-300">
      {/* Edit Button */}
      {!editMode && (
        <button
          className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white rounded-full lg:rounded-md shadow-md shadow-blue-500/30 hover:bg-blue-700 
                      fixed bottom-6 right-6 z-50 lg:absolute lg:top-8 lg:right-8 lg:bottom-auto transition-colors"
          onClick={() => setEditMode(true)}
        >
          <Pencil size={18} />
          Edit
        </button>
      )}

      {/* Main */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 pt-4 lg:pt-0">
        <div className="w-full lg:w-1/3 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg text-center h-fit transition-colors">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Company Logo"
            className="w-32 h-32 mx-auto rounded-full border-4 border-blue-500"
          />
          <h2 className="text-xl font-bold mt-4 dark:text-white">
            {profile.companyName || "Company Name"}
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            {profile.industry || "Industry not added"}
          </p>
          <hr className="my-5 dark:border-gray-700" />

          <div className="text-gray-900 dark:text-gray-300 space-y-2 text-left">
            <p>
              <strong className="dark:text-white">CEO / Employer:</strong>{" "}
              {profile.employerName || "Not provided"}
            </p>
            <p className="break-all">
              <strong className="dark:text-white">Email:</strong>{" "}
              {profile.email || "Not provided"}
            </p>
            <p>
              <strong className="dark:text-white">Phone:</strong>{" "}
              {profile.phone || "Not provided"}
            </p>
            <p>
              <strong className="dark:text-white">Location:</strong>{" "}
              {profile.location || "Not provided"}
            </p>
          </div>
          <hr className="my-5 dark:border-gray-700" />

          <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap wrap-break-word text-left">
            {profile.about || "No about section added yet."}
          </p>
        </div>

        <div className="w-full lg:w-2/3 bg-white dark:bg-gray-900 p-6 lg:p-8 rounded-2xl shadow-lg pb-24 lg:pb-8 transition-colors">
          <h2 className="text-xl lg:text-2xl font-bold mb-6 dark:text-white">
            {step === 1 ? "Company Information" : "Business Details"}
          </h2>

          {/* STEP 1 – Company Info */}
          {step === 1 && (
            <div>
              {[
                { label: "Company Name", key: "companyName" },
                { label: "Employer / HR Name", key: "employerName" },
                { label: "Email", key: "email" },
                { label: "Phone", key: "phone" },
                { label: "Location", key: "location" },
              ].map((field, id) => (
                <div key={id} className="mb-5">
                  <label className="font-semibold dark:text-gray-200">
                    {field.label}
                  </label>
                  {editMode ? (
                    <input
                      name={field.key}
                      className="w-full p-3 border dark:border-gray-700 rounded-md mt-1 bg-gray-50 dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      value={profile[field.key]}
                      onChange={handleChange}
                    />
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400 mt-1 wrap-break-word">
                      {profile[field.key] || "Not provided"}
                    </p>
                  )}
                </div>
              ))}
              {/* About Company */}
              <div className="mb-5">
                <label className="font-semibold dark:text-gray-200">
                  About Company
                </label>
                {editMode ? (
                  <textarea
                    name="about"
                    rows="4"
                    className="w-full p-3 border dark:border-gray-700 rounded-md mt-1 bg-gray-50 dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    value={profile.about}
                    onChange={handleChange}
                  ></textarea>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400 mt-1 whitespace-pre-wrap wrap-break-word">
                    {profile.about || "Not provided"}
                  </p>
                )}
              </div>
            </div>
          )}
          {/* STEP 2 – Business Details */}
          {step === 2 && (
            <div>
              {[
                { label: "Industry", key: "industry" },
                {
                  label: "Company Size (e.g. 10–50 employees)",
                  key: "companySize",
                },
                { label: "Website", key: "website" },
                { label: "Founded Year", key: "foundedYear" },
              ].map((field, id) => (
                <div key={id} className="mb-5">
                  <label className="font-semibold dark:text-gray-200">
                    {field.label}
                  </label>
                  {editMode ? (
                    <input
                      name={field.key}
                      className="w-full p-3 border dark:border-gray-700 rounded-md mt-1 bg-gray-50 dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                      value={profile[field.key]}
                      onChange={handleChange}
                    />
                  ) : (
                    <p className="text-gray-600 dark:text-gray-400 mt-1 wrap-break-word">
                      {profile[field.key] || "Not provided"}
                    </p>
                  )}
                </div>
              ))}
              {/* Company Description */}
              <div className="mb-5">
                <label className="font-semibold dark:text-gray-200">
                  Detailed Description
                </label>
                {editMode ? (
                  <textarea
                    name="description"
                    rows="4"
                    className="w-full p-3 border dark:border-gray-700 rounded-md mt-1 bg-gray-50 dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    value={profile.description}
                    onChange={handleChange}
                  ></textarea>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400 mt-1 whitespace-pre-wrap wrap-break-word">
                    {profile.description || "Not provided"}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Navigation btn */}
          <div className="flex justify-between mt-8">
            {step > 1 && (
              <button
                className="px-6 py-2 bg-gray-400 text-white rounded-md hover:bg-gray-500 dark:bg-gray-700 dark:hover:bg-gray-600 transition"
                onClick={() => setStep(step - 1)}
              >
                Back
              </button>
            )}
            {step < 2 && (
              <button
                className="ml-auto px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                onClick={() => setStep(step + 1)}
              >
                Next
              </button>
            )}
          </div>

          {/* Save btn */}
          {editMode && step === 2 && (
            <div className="flex justify-end mt-6">
              <button
                className="w-full lg:w-auto px-6 py-2 bg-green-600 text-white rounded-md shadow-md hover:bg-green-700 transition"
                onClick={handleSave}
              >
                Save All Changes
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default EmployerProfile;
