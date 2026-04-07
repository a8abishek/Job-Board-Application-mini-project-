import { useState } from "react";
import { useNavigate } from "react-router";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  ChevronDown,
  ChevronUp,
  Headphones,
} from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "./../../component/Navbar";

function SupportPage() {
  const Navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }
    console.log("Support Ticket:", formData);
    toast.success("Message sent! We will contact you shortly.");
    Navigate("/");

    setFormData({
      name: "",
      email: "",
      subject: "General Inquiry",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans transition-colors duration-300">
      {/* NAVBAR & HERO SECTION */}
      <Navbar />
      <div className="bg-linear-to-r from-blue-700 to-blue-900 text-white py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
              <Headphones size={40} className="text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
            How can we help you?
          </h1>
          <p className="text-lg text-blue-100 max-w-2xl mx-auto">
            Have questions about finding a job or posting one? Our team is
            available 24/7 to assist you.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-10 relative z-10">
        {/* CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <ContactCard
            icon={<Phone size={24} />}
            title="Call Us"
            info="+91 98765 43210"
            sub="Mon-Fri from 8am to 5pm"
            color="text-blue-600 dark:text-blue-400"
          />
          <ContactCard
            icon={<Mail size={24} />}
            title="Email Us"
            info="support@jobportal.com"
            sub="We reply within 24 hours"
            color="text-purple-600 dark:text-purple-400"
          />
          <ContactCard
            icon={<MapPin size={24} />}
            title="Visit Office"
            info="Chennai, Tamil Nadu"
            sub="Main Tech Park, 2nd Floor"
            color="text-green-600 dark:text-green-400"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* CONTACT FORM */}
          <div>
            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800 transition-colors">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-1 flex items-center gap-2">
                <MessageCircle className="text-blue-600 dark:text-blue-500" />{" "}
                Send a Message
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6">
                Fill out the form below and our team will get back to you.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Name
                    </label>
                    <input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full border border-gray-300 dark:border-gray-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      Email
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full border border-gray-300 dark:border-gray-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Subject
                  </label>

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full border border-gray-300 dark:border-gray-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                  >
                    <option>General Inquiry</option>
                    <option>Technical Issue</option>
                    <option>Billing & Payments</option>
                    <option>Report a Job/User</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full border border-gray-300 dark:border-gray-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors"
                    placeholder="Describe your issue..."
                  ></textarea>
                </div>

                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-blue-500/30">
                  <Send size={18} /> Send Message
                </button>
              </form>
            </div>
          </div>
          {/* FAQ SECTION */}
          <div>
            <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 transition-colors">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              <FAQItem
                question="How do I post a job?"
                answer="To post a job, simply log in as an employer, go to your dashboard, and click the 'Post Job' button. Fill in the details and submit."
              />
              <FAQItem
                question="Is this service free for candidates?"
                answer="Yes! Searching for jobs and applying is completely free for all candidates."
              />
              <FAQItem
                question="How can I update my resume?"
                answer="Go to your Profile page, scroll down to the Resume section, and click the upload button to replace your current CV."
              />
              <FAQItem
                question="My payment failed, what should I do?"
                answer="If your payment failed, please check your bank details. If the issue persists, contact our support team using the form on the left."
              />
              <FAQItem
                question="Can I delete my account?"
                answer="Yes, you can request account deletion from your settings page. Note that this action is irreversible."
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Reusable Contact Card Component
function ContactCard({ icon, title, info, sub, color }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-md border border-gray-100 dark:border-gray-800 text-center hover:-translate-y-1 transition duration-300">
      <div
        className={`mx-auto w-12 h-12 rounded-full bg-gray-50 dark:bg-gray-800 flex items-center justify-center mb-4 ${color}`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
        {title}
      </h3>
      <p className="text-gray-900 dark:text-gray-200 font-semibold">{info}</p>
      <p className="text-sm text-gray-400 dark:text-gray-400 mt-1">{sub}</p>
    </div>
  );
}

// Reusable FAQ Accordion Component
function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm transition-colors">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition"
      >
        <span className="font-semibold text-gray-700 dark:text-gray-200">
          {question}
        </span>
        {isOpen ? (
          <ChevronUp size={20} className="text-gray-400" />
        ) : (
          <ChevronDown size={20} className="text-gray-400" />
        )}
      </button>

      {isOpen && (
        <div className="p-4 pt-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed border-t border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/50">
          {answer}
        </div>
      )}
    </div>
  );
}

export default SupportPage;
