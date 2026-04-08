"use client";

import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic here
    alert("Thank you! We'll be in touch shortly.");
  };

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      style={{ background: "#0B1120" }}
    >
      {/* Background Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-red-600/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-yellow-400/5 blur-3xl" />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left — Info */}
          <div>
            <span className="inline-flex items-center gap-2 text-yellow-400 text-xs font-body font-600 uppercase tracking-[0.2em] mb-4">
              <span className="w-8 h-[2px] bg-yellow-400 rounded-full" />
              Get in Touch
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-800 text-white mb-6">
              READY TO{" "}
              <span className="text-red-500">PLAY?</span>
            </h2>
            <p className="text-gray-400 font-body text-lg leading-relaxed mb-10 max-w-md">
              Join our community of passionate tennis players. Whether you want
              to book a court, inquire about membership, or start training —
              we&apos;re here to help.
            </p>

            {/* Contact Info Items */}
            <div className="space-y-6">
              {[
                {
                  icon: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z",
                  label: "Visit Us",
                  value: "123 Championship Drive, Sports Valley, CA 90210",
                },
                {
                  icon: "M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z",
                  label: "Call Us",
                  value: "+1 (555) 234-5678",
                },
                {
                  icon: "M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75",
                  label: "Email Us",
                  value: "hello@acetennisclub.com",
                },
                {
                  icon: "M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z",
                  label: "Hours",
                  value: "Mon–Sat: 6:00 AM – 10:00 PM | Sun: 7:00 AM – 8:00 PM",
                },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-red-600/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-5 h-5 text-red-500"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d={item.icon}
                      />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-gray-500 font-body font-500 uppercase tracking-wider">
                      {item.label}
                    </span>
                    <p className="text-white font-body text-sm mt-0.5">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8">
            <h3 className="font-heading text-xl font-700 text-white uppercase mb-6">
              Send Us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs text-gray-400 font-body font-500 uppercase tracking-wider mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-body text-sm placeholder:text-gray-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs text-gray-400 font-body font-500 uppercase tracking-wider mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-body text-sm placeholder:text-gray-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs text-gray-400 font-body font-500 uppercase tracking-wider mb-2"
                  >
                    Phone
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-body text-sm placeholder:text-gray-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-colors duration-200"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs text-gray-400 font-body font-500 uppercase tracking-wider mb-2"
                  >
                    I&apos;m Interested In
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-body text-sm focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-colors duration-200 cursor-pointer appearance-none"
                  >
                    <option value="" className="bg-gray-900">
                      Select an option
                    </option>
                    <option value="membership" className="bg-gray-900">
                      Membership
                    </option>
                    <option value="court-booking" className="bg-gray-900">
                      Court Booking
                    </option>
                    <option value="coaching" className="bg-gray-900">
                      Private Coaching
                    </option>
                    <option value="programs" className="bg-gray-900">
                      Training Programs
                    </option>
                    <option value="events" className="bg-gray-900">
                      Events & Tournaments
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs text-gray-400 font-body font-500 uppercase tracking-wider mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Tell us about your goals..."
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-body text-sm placeholder:text-gray-600 focus:outline-none focus:border-red-500/50 focus:ring-1 focus:ring-red-500/20 transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-red-600 text-white font-heading font-600 text-lg uppercase tracking-wide rounded-xl cursor-pointer transition-all duration-200 hover:bg-red-700 hover:shadow-xl hover:shadow-red-600/20 flex items-center justify-center gap-2"
              >
                Send Message
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
