import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { useNotification } from "../context/NotificationContext";

const Contact = () => {
  const { showNotification } = useNotification();

  const form = useRef();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    if (!formData.fullName.trim()) {
      showNotification("Full name is required.", "error");
      return false;
    }

    if (!formData.email.trim()) {
      showNotification("Email address is required.", "error");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      showNotification("Please enter a valid email address.", "error");
      return false;
    }

    if (!formData.subject.trim()) {
      showNotification("Subject is required.", "error");
      return false;
    }

    if (!formData.message.trim()) {
      showNotification("Message is required.", "error");
      return false;
    }

    return true;
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setLoading(true);

      await emailjs.sendForm(
        "service_m3pwkld",
        "template_732tls9",
        form.current,
        "9gsC5Ub9BImq-blxc",
      );

      showNotification("Message sent successfully!", "success");

      setFormData({
        fullName: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error(error);

      showNotification("Unable to send message.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section
        className="relative py-32 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Contact Us
          </h1>

          <p className="mt-6 text-lg text-gray-200 max-w-3xl mx-auto">
            We'd love to hear from you. Whether you have a question, need
            support, or want to partner with us, feel free to reach out.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-800">Get In Touch</h2>

            <p className="mt-4 text-gray-600 leading-8">
              Our team is available to answer your questions and provide
              assistance regarding event booking, payments, ticketing, and
              organizer support.
            </p>

            <div className="mt-10 space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-blue-100 text-blue-700 p-4 rounded-full">
                  <FaPhoneAlt size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-lg">Phone</h3>

                  <p className="text-gray-600 mt-2">08106448731</p>

                  <p className="text-gray-600">08133581622</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-blue-100 text-blue-700 p-4 rounded-full">
                  <FaEnvelope size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-lg">Email</h3>

                  <p className="text-gray-600 mt-2 break-all">
                    ademola.idrisakinola1110@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-blue-100 text-blue-700 p-4 rounded-full">
                  <FaMapMarkerAlt size={22} />
                </div>

                <div>
                  <h3 className="font-bold text-lg">Address</h3>

                  <p className="text-gray-600 mt-2">Nigeria</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-xl shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Send Us a Message
            </h2>

            <form ref={form} onSubmit={sendEmail} className="mt-8 space-y-6">
              <div>
                <label className="block font-medium mb-2">Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Subject</label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter subject"
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block font-medium mb-2">Message</label>

                <textarea
                  rows="6"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-700 hover:bg-blue-800 disabled:bg-gray-400 disabled:cursor-not-allowed text-white py-3 rounded-lg transition"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold">Need Help?</h2>

          <p className="mt-6 text-gray-600 leading-8">
            Whether you're booking an event, organizing one, making a payment,
            or downloading your ticket, we're here to help make your experience
            as smooth as possible.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Contact;
