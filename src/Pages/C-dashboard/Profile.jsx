import { useState, useEffect } from "react";
import { Pencil } from "lucide-react";

function MyProfile() {
  const [editMode, setEditMode] = useState(false);
  const [step, setStep] = useState(1);

  const [profile, setProfile] = useState({
    // Personal details
    name: "",
    email: "",
    phone: "",
    gender: "",
    dob: "",
    location: "",
    about: "",
    // Professional details
    degree: "",
    skills: "",
    experience: "",
    projects: "",
  });

  useEffect(() => {
    const savedProfile = JSON.parse(localStorage.getItem("profile"));
    const user = JSON.parse(localStorage.getItem("user"));
    let updated = { ...profile };

    if (savedProfile) updated = savedProfile;

    if (user) {
      updated.name = user.name || updated.name;
      updated.email = user.email || updated.email;
    }

    setProfile(updated);
  }, []);

  const handleSave = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    setEditMode(false);
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-950 relative transition-colors duration-300">
      {/* Edit btn */}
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

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 pt-4 lg:pt-0">
        <div className="w-full lg:w-1/3 bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg text-center h-fit transition-colors">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Profile"
            className="w-32 h-32 mx-auto rounded-full border-4 border-blue-500"
          />
          <h2 className="text-xl font-bold mt-4 dark:text-white">
            {profile.name || "Your Name"}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 break-all">
            {profile.email}
          </p>
          <hr className="my-5 dark:border-gray-700" />

          <div className="text-gray-900 dark:text-gray-300 space-y-2">
            <p>
              <strong className="dark:text-white">Phone:</strong>{" "}
              {profile.phone || "Not provided"}
            </p>
            <p>
              <strong className="dark:text-white">Location:</strong>{" "}
              {profile.location || "Not provided"}
            </p>
            <p>
              <strong className="dark:text-white">Gender:</strong>{" "}
              {profile.gender || "Not provided"}
            </p>
          </div>

          <hr className="my-5 dark:border-gray-700" />

          <p className="text-gray-700 dark:text-gray-300 text-sm whitespace-pre-wrap wrap-break-word text-left">
            {profile.about || "No about section added yet."}
          </p>
        </div>

        <div className="w-full lg:w-2/3 bg-white dark:bg-gray-900 p-6 lg:p-8 rounded-2xl shadow-lg pb-24 lg:pb-8 transition-colors">
          <h2 className="text-xl lg:text-2xl font-bold mb-6 dark:text-white">
            {step === 1 ? "Personal Details" : "Professional Details"}
          </h2>

          {/* PERSONAL DETAIL */}
          {step === 1 && (
            <div>
              {[
                { label: "Full Name", key: "name" },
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

              {/* Gender */}
              <div className="mb-5">
                <label className="font-semibold dark:text-gray-200">
                  Gender
                </label>
                {editMode ? (
                  <select
                    name="gender"
                    className="w-full p-3 border dark:border-gray-700 rounded-md mt-1 bg-gray-50 dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    value={profile.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    {profile.gender || "Not provided"}
                  </p>
                )}
              </div>

              {/* DOB */}
              <div className="mb-5">
                <label className="font-semibold dark:text-gray-200">
                  Date of Birth
                </label>
                {editMode ? (
                  <input
                    type="date"
                    name="dob"
                    className="w-full p-3 border dark:border-gray-700 rounded-md mt-1 bg-gray-50 dark:bg-gray-800 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                    value={profile.dob}
                    onChange={handleChange}
                  />
                ) : (
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    {profile.dob || "Not provided"}
                  </p>
                )}
              </div>

              {/* About You */}
              <div className="mb-5">
                <label className="font-semibold dark:text-gray-200">
                  About You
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

          {/* PROFESSIONAL DETAILS */}
          {step === 2 && (
            <div>
              {[
                { label: "Degree", key: "degree" },
                { label: "Skills (comma separated)", key: "skills" },
                { label: "Experience", key: "experience" },
                { label: "Projects", key: "projects" },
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

export default MyProfile;
