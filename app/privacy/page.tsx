/* eslint-disable react/no-unescaped-entities */
"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Lock,
  Eye,
  FileText,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Globe,
  Camera,
  Smartphone,
  Database,
  Share2,
  Users,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const PrivacyPolicy = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const sections = [
    {
      icon: <Database className="w-5 h-5 text-[#55b353]" />,
      title: "1. Information We Collect",
      content: (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">
              Personal Information
            </h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number (if required)</li>
              <li>Profile information you voluntarily provide</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Camera Access</h4>
            <p className="text-gray-600">
              EasyWin requests access to your device's camera to enable features
              that require capturing photos or scanning content within the App.
              The camera is accessed only when you choose to use these features.
            </p>
            <p className="text-gray-600 mt-2">
              Photos or videos captured through the App are used solely for the
              intended functionality. We do not access your camera in the
              background.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">
              Device Information
            </h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
              <li>Device model</li>
              <li>Operating system version</li>
              <li>Device identifiers</li>
              <li>IP address</li>
              <li>Mobile network information</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">
              Usage Information
            </h4>
            <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
              <li>Features used</li>
              <li>App activity</li>
              <li>Crash reports</li>
              <li>Performance data</li>
              <li>Diagnostic information</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      icon: <Eye className="w-5 h-5 text-[#55b353]" />,
      title: "2. How We Use Your Information",
      content: (
        <ul className="list-disc list-inside text-gray-600 space-y-2 ml-4">
          <li>Provide and maintain the App</li>
          <li>Enable camera-based features</li>
          <li>Improve user experience</li>
          <li>Respond to customer support requests</li>
          <li>Send important service-related notifications</li>
          <li>Monitor performance and fix technical issues</li>
          <li>Prevent fraud, abuse, and unauthorized access</li>
          <li>Comply with legal obligations</li>
        </ul>
      ),
    },
    {
      icon: <Share2 className="w-5 h-5 text-[#55b353]" />,
      title: "3. Data Sharing",
      content: (
        <div className="space-y-3">
          <p className="text-gray-600 font-medium">
            We do not sell your personal information.
          </p>
          <p className="text-gray-600">We may share information only:</p>
          <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
            <li>With trusted service providers that help operate the App</li>
            <li>When required by law</li>
            <li>To protect our rights, users, or the security of the App</li>
            <li>As part of a business transfer, merger, or acquisition</li>
          </ul>
        </div>
      ),
    },
    {
      icon: <Globe className="w-5 h-5 text-[#55b353]" />,
      title: "4. Third-Party Services",
      content: (
        <p className="text-gray-600">
          EasyWin may use trusted third-party services such as cloud hosting,
          analytics, authentication, or push notification providers. These
          providers process data according to their own privacy policies.
        </p>
      ),
    },
    {
      icon: <Lock className="w-5 h-5 text-[#55b353]" />,
      title: "5. Data Security",
      content: (
        <p className="text-gray-600">
          We use reasonable administrative, technical, and physical safeguards
          to protect your information from unauthorized access, disclosure,
          alteration, or destruction. However, no method of electronic
          transmission or storage is completely secure.
        </p>
      ),
    },
    {
      icon: <Database className="w-5 h-5 text-[#55b353]" />,
      title: "6. Data Retention",
      content: (
        <p className="text-gray-600">
          We retain your information only for as long as necessary to provide
          the App, comply with legal obligations, resolve disputes, and enforce
          our agreements.
        </p>
      ),
    },
    {
      icon: <Users className="w-5 h-5 text-[#55b353]" />,
      title: "7. Your Rights",
      content: (
        <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
          <li>Access your personal information</li>
          <li>Correct inaccurate information</li>
          <li>Request deletion of your information</li>
          <li>Withdraw consent where applicable</li>
          <li>Request a copy of your personal data</li>
        </ul>
      ),
    },
    {
      icon: <Shield className="w-5 h-5 text-[#55b353]" />,
      title: "8. Children's Privacy",
      content: (
        <p className="text-gray-600">
          EasyWin is not intended for children under the age of 13. We do not
          knowingly collect personal information from children.
        </p>
      ),
    },
    {
      icon: <FileText className="w-5 h-5 text-[#55b353]" />,
      title: "9. Changes to This Privacy Policy",
      content: (
        <p className="text-gray-600">
          We may update this Privacy Policy from time to time. The updated
          version will be published within the App or on our website with a
          revised effective date.
        </p>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <Navbar />
      <div className="mt-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        <Link
          href="/"
          className="inline-flex items-center text-gray-600 hover:text-[#55b353] transition-colors"
        >
          <ChevronRight className="w-5 h-5 rotate-180" />
          <span>Back to Home</span>
        </Link>
        {/* Header Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center mb-12"
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center justify-center w-20 h-20 bg-[#55b353]/10 rounded-full mb-6"
          >
            <Shield className="w-10 h-10 text-[#55b353]" />
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Privacy Policy
          </motion.h1>

          <motion.p variants={fadeInUp} className="text-gray-600">
            Effective Date:{" "}
            <span className="font-semibold text-gray-800">August 6, 2026</span>
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="mt-6 p-4 bg-[#55b353]/5 rounded-lg border border-[#55b353]/20 max-w-2xl mx-auto"
          >
            <p className="text-gray-700 text-sm sm:text-base">
              Welcome to{" "}
              <span className="font-semibold text-[#55b353]">EasyWin</span>{" "}
              ("the App"). Your privacy is important to us. This Privacy Policy
              explains how EasyWin collects, uses, stores, and protects your
              information when you use our mobile application.
            </p>
            <p className="text-gray-700 text-sm sm:text-base mt-2">
              By using EasyWin, you agree to the practices described in this
              Privacy Policy.
            </p>
          </motion.div>
        </motion.div>

        {/* Content Sections */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="space-y-6 items-center"
        >
          {sections.map((section, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 overflow-hidden"
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-[#55b353]/10 rounded-lg flex items-center justify-center">
                    {section.icon}
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-gray-900 ">
                      {section.title}
                    </h2>
                    <div className="text-gray-600 mt-5">{section.content}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Contact Section */}
          <motion.div
            variants={fadeInUp}
            className="bg-gradient-to-r from-[#55b353]/10 to-[#55b353]/5 rounded-2xl p-6 sm:p-8 border border-[#55b353]/20"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <Mail className="w-6 h-6 text-[#55b353]" />
              10. Contact Us
            </h2>
            <p className="text-gray-600 mb-4">
              If you have any questions regarding this Privacy Policy, please
              contact us at:
            </p>
            <div className="bg-white rounded-xl p-4 sm:p-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#55b353]/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-4 h-4 text-[#55b353]" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <a
                    href="mailto:support@easywin.com"
                    className="text-[#55b353] font-medium hover:underline"
                  >
                    support@easywin.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            variants={fadeInUp}
            className="mt-12 pt-8 border-t border-gray-200 text-center"
          >
            <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
              <CheckCircle className="w-4 h-4 text-[#55b353]" />
              <span>Compliant with App Store Privacy Guidelines</span>
            </div>
            <p className="text-gray-500 text-sm mt-4">
              © 2026 EasyWin. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
