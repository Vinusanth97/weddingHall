import React, { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

const Contact: React.FC = () => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert(t("formSubmitted"));
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        {t("contactUs")}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-2xl p-8 space-y-6"
      >
        <div>
          <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
            {t("name")}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder={t("enterName")}
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
            {t("email")}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder={t("enterEmail")}
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
            {t("message")}
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder={t("enterMessage")}
            value={formData.message}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring focus:ring-blue-300"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
        >
          {t("sendMessage")}
        </button>
      </form>
    </div>
  );
};

export default Contact;
