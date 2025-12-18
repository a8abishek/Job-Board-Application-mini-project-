import { useState, useEffect } from "react";
import { Trash2, MapPin, Calendar, Clock, Phone } from "lucide-react";

function Notifications() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = () => {
    const allNotifs = JSON.parse(localStorage.getItem("notifications")) || [];

    const myNotifs = allNotifs.filter((n) => n.forEmail === user?.email);

    setNotifications(myNotifs);
  };

  const deleteNotification = (id) => {
    const allNotifs = JSON.parse(localStorage.getItem("notifications")) || [];
    const updatedAll = allNotifs.filter((n) => n.id !== id);

    localStorage.setItem("notifications", JSON.stringify(updatedAll));

    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="transition-colors duration-300">
      {notifications.length === 0 && (
        <div className="flex flex-col items-center justify-center h-64">
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            No new notifications.
          </p>
        </div>
      )}

      <div className="space-y-4">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`relative p-4 lg:p-5 rounded-xl border shadow-sm transition-all hover:shadow-md ${
              n.type === "Selected"
                ? "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800"
                : n.type === "Rejected"
                ? "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800"
                : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700"
            }`}
          >
            {/* DELETE btn */}
            <button
              onClick={() => deleteNotification(n.id)}
              className="absolute right-4 top-4 text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
            >
              <Trash2 size={18} />
            </button>
            <h3
              className={`font-bold text-base lg:text-lg pr-8 lg:pr-0 ${
                n.type === "Selected"
                  ? "text-green-800 dark:text-green-400"
                  : n.type === "Rejected"
                  ? "text-red-800 dark:text-red-400"
                  : "text-gray-800 dark:text-white"
              }`}
            >
              {n.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mt-1 text-sm">
              {n.message}
            </p>

            {/* INTERVIEW DETAILS */}
            {n.type === "Selected" && n.details && (
              <div className="mt-4 bg-white/60 dark:bg-green-900/30 p-3 lg:p-4 rounded-lg border border-green-200 dark:border-green-800">
                <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2 text-sm lg:text-base">
                  Interview Details
                </h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-sm text-gray-800 dark:text-green-100">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="shrink-0" />
                    <strong>{n.details.date}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock size={16} className="shrink-0" />
                    <strong>{n.details.time}</strong>
                  </div>

                  <div className="flex items-center gap-2 col-span-1 lg:col-span-2">
                    <MapPin size={16} className="shrink-0" />
                    <strong className="wrap-break-word">
                      {n.details.address}
                    </strong>
                  </div>

                  {n.details.contactPerson && (
                    <div className="flex items-center gap-2 col-span-1 lg:col-span-2">
                      <Phone size={16} className="shrink-0" />
                      <strong>{n.details.contactPerson}</strong>
                    </div>
                  )}
                </div>
              </div>
            )}

            <p className="text-xs text-gray-400 dark:text-gray-500 mt-3 text-right">
              Received: {n.time}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notifications;
