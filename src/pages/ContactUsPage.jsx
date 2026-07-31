import { useState } from "react";
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend, FiMessageSquare } from "react-icons/fi";
import toast from "react-hot-toast";
import SEO from "../components/common/SEO";
import Breadcrumb from "../components/ui/Breadcrumb";
import Button from "../components/ui/Button";

import api from "../services/api";

const ContactUsPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return toast.error("Please fill in all required fields.");
    }
    setIsSubmitting(true);
    try {
      await api.post("/contact", formData);
      toast.success("Message sent! Notification & copy sent to email via Brevo. 📧");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Failed to send message.";
      toast.error(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container-app py-8 space-y-10 max-w-5xl mx-auto">
      <SEO title="Contact Us — MONOLITH" description="Get in touch with Monolith customer support team." />
      <Breadcrumb items={[{ label: "Support" }, { label: "Contact Us" }]} />

      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-5xl font-bold font-display">Contact Customer Support</h1>
        <p className="text-muted max-w-xl mx-auto text-sm sm:text-base">
          Have questions about your order, shipping, or returns? We are here to help 24/7.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Cards */}
        <div className="space-y-4 lg:col-span-1">
          <div className="bg-paper border border-line p-5 rounded-xl space-y-3 hover:border-ink/40 transition-colors">
            <div className="h-10 w-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
              <FiMail size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Email Support</h3>
              <p className="text-xs text-muted">Direct email assistance</p>
              <p className="text-xs font-mono font-semibold text-accent mt-1">support@monolith.com</p>
            </div>
          </div>

          <div className="bg-paper border border-line p-5 rounded-xl space-y-3 hover:border-ink/40 transition-colors">
            <div className="h-10 w-10 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center">
              <FiPhone size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Phone Helpline</h3>
              <p className="text-xs text-muted">Mon–Sat, 9:00 AM – 8:00 PM IST</p>
              <p className="text-xs font-mono font-semibold text-ink mt-1">+91 98765 43210</p>
            </div>
          </div>

          <div className="bg-paper border border-line p-5 rounded-xl space-y-3 hover:border-ink/40 transition-colors">
            <div className="h-10 w-10 bg-purple-500/10 text-purple-600 rounded-lg flex items-center justify-center">
              <FiMapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Corporate Headquarters</h3>
              <p className="text-xs text-muted leading-relaxed">
                Monolith Tower, Bandra Kurla Complex, Mumbai, Maharashtra 400051
              </p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-paper border border-line p-6 sm:p-8 rounded-xl space-y-6">
          <div className="flex items-center gap-2">
            <FiMessageSquare className="text-accent" size={22} />
            <h2 className="text-xl font-bold font-display">Send Us a Message</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Rohit Singh"
                  className="input-field text-sm"
                />
              </div>

              <div>
                <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="rohit@example.com"
                  className="input-field text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                Subject
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Order Inquiry / Product Assistance"
                className="input-field text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-muted tracking-wider block mb-1">
                Message *
              </label>
              <textarea
                rows={5}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can we help you today?"
                className="input-field text-sm resize-none"
              />
            </div>

            <Button type="submit" isLoading={isSubmitting} className="w-full sm:w-auto">
              <FiSend className="mr-2" /> Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
