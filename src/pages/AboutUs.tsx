import React from "react";
import { useLanguage } from "../contexts/LanguageContext";

const AboutUs: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        {t("aboutUs")}
      </h1>

      {/* Intro Section */}
      <p className="text-lg text-gray-600 text-center mb-10 leading-relaxed">
        {t("platformDescription")}
      </p>

      {/* Why Choose Us Section */}
      <section className="grid md:grid-cols-2 gap-10 mb-12">
        <div className="p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-xl font-semibold mb-3">
            {t("easyDiscovery")}
          </h2>
          <p className="text-gray-600">{t("easyDiscoveryDesc")}</p>
        </div>

        <div className="p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-xl font-semibold mb-3">
            {t("secureBooking")}
          </h2>
          <p className="text-gray-600">{t("secureBookingDesc")}</p>
        </div>

        <div className="p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-xl font-semibold mb-3">
            {t("support247")}
          </h2>
          <p className="text-gray-600">{t("support247Desc")}</p>
        </div>

        <div className="p-6 rounded-2xl shadow-md bg-white">
          <h2 className="text-xl font-semibold mb-3">
            {t("verifiedReviews")}
          </h2>
          <p className="text-gray-600">{t("verifiedReviewsDesc")}</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-2xl font-bold text-blue-600">500+</p>
          <p className="text-gray-600">{t("verifiedHalls")}</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-2xl font-bold text-blue-600">10k+</p>
          <p className="text-gray-600">{t("happyCustomers")}</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-2xl font-bold text-blue-600">25+</p>
          <p className="text-gray-600">{t("citiesCovered")}</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg">
          <p className="text-2xl font-bold text-blue-600">4.8★</p>
          <p className="text-gray-600">{t("averageRating")}</p>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
