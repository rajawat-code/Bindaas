"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/shared/Container";
import {
  User,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  AlertCircle,
  Building,
  MapPin,
  Clock,
  HeartHandshake,
  FileText,
  ExternalLink,
  Edit3,
  Coffee,
  Compass,
  Activity,
  Palette,
  Info,
  Lock,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Step Definitions
const STEPS = [
  { id: 1, name: "Personal Background", nameHi: "व्यक्तिगत पहचान" },
  { id: 2, name: "Skills & Availability", nameHi: "रुचियाँ व उपलब्धता" },
  { id: 3, name: "Situational Maturity", nameHi: "स्थितिजन्य समझ" },
  { id: 4, name: "Safety Declarations", nameHi: "सुरक्षा शपथ" },
  { id: 5, name: "Application Review", nameHi: "आवेदन समीक्षा" },
];

// Activity Choices (Strict 2-3 selection)
const ACTIVITIES = [
  {
    id: "cafe",
    name: "Cafe Visits & General Conversation",
    nameHi: "कैफे विजिट व सामान्य संवाद",
    desc: "Friendly social dialogue, intellectual discussions, and cafe hopping in safe public hubs.",
    icon: Coffee,
  },
  {
    id: "heritage",
    name: "Heritage Walk & Street Food Tour",
    nameHi: "हेरिटेज वॉक व स्ट्रीट फूड टूर",
    desc: "Exploring historic walled city architecture, bazars, and authentic culinary stops.",
    icon: Compass,
  },
  {
    id: "fitness",
    name: "Fitness & Sports Partner",
    nameHi: "फिटनेस व स्पोर्ट्स पार्टनर",
    desc: "Jogging in Central Park, badminton, morning walks, and active recreational companionship.",
    icon: Activity,
  },
  {
    id: "art",
    name: "Art & Exhibition Companion (JKK)",
    nameHi: "आर्ट व एग्जिबिशन साथी (JKK)",
    desc: "Attending art galleries, theater plays at Jawahar Kala Kendra, and cultural exhibits.",
    icon: Palette,
  },
];

export default function BecomeBuddyPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Form State (Kept in React component memory only - never persisted)
  const [formData, setFormData] = useState({
    // Step 1: Personal Background
    fullName: "",
    age: "",
    gender: "female",
    address: "",
    phone: "",
    profession: "",
    socialLink: "",
    idDocuments: [] as string[],

    // Step 2: Skills & Availability
    languages: ["Hindi", "English"],
    availability: ["Weekends (Saturday / Sunday)"],
    activities: ["cafe", "heritage"],
    venue1: "",
    venue2: "",
    venue3: "",

    // Step 3: Situational Maturity
    q1PersonalQuestions: "",
    q2CarDropOffer: "",
    q3WhyJoinBuddy: "",

    // Step 4: Safety Declarations
    decPlatonic: false,
    decPublicVenue: false,
    decLocationSharing: false,
    decAgreementReviewed: false,
    signDate: new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }),
    signPlace: "Jaipur, Rajasthan",
    signName: "",
  });

  // Handle Input Changes
  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for field
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  // Toggle Checkbox arrays
  const toggleArrayItem = (field: "idDocuments" | "languages" | "availability", item: string) => {
    setFormData((prev) => {
      const exists = prev[field].includes(item);
      const updated = exists ? prev[field].filter((i) => i !== item) : [...prev[field], item];
      return { ...prev, [field]: updated };
    });
  };

  // Toggle Activity (Strict 2 to 3 constraint)
  const toggleActivity = (actId: string) => {
    setFormData((prev) => {
      const exists = prev.activities.includes(actId);
      if (exists) {
        // Can only remove if remaining >= 2
        return { ...prev, activities: prev.activities.filter((a) => a !== actId) };
      } else {
        // Can only add if current < 3
        if (prev.activities.length < 3) {
          return { ...prev, activities: [...prev.activities, actId] };
        }
        return prev;
      }
    });

    if (errors.activities) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.activities;
        return next;
      });
    }
  };

  // Validation Logic per step
  const validateStep = (stepNumber: number): boolean => {
    const errs: Record<string, string> = {};

    if (stepNumber === 1) {
      if (!formData.fullName.trim()) {
        errs.fullName = "Please enter your full legal name (as per Aadhaar card)";
      }
      const ageNum = parseInt(formData.age, 10);
      if (!formData.age || isNaN(ageNum)) {
        errs.age = "Please enter your valid age";
      } else if (ageNum < 21) {
        errs.age = "Minimum age 21 required";
      }
      if (!formData.address.trim()) {
        errs.address = "Please enter your current residential address in Jaipur";
      }
      const cleanPhone = formData.phone.replace(/[\s\-\+]/g, "");
      if (!cleanPhone || cleanPhone.length < 10) {
        errs.phone = "Please enter a valid 10-digit Indian mobile number";
      }
      if (formData.socialLink.trim()) {
        if (!formData.socialLink.startsWith("http://") && !formData.socialLink.startsWith("https://")) {
          errs.socialLink = "Please enter a valid URL (e.g. https://instagram.com/username)";
        }
      }
    }

    if (stepNumber === 2) {
      if (formData.languages.length === 0) {
        errs.languages = "Please select at least one conversation language";
      }
      if (formData.availability.length === 0) {
        errs.availability = "Please select at least one availability window";
      }
      if (formData.activities.length < 2 || formData.activities.length > 3) {
        errs.activities = "Select 2 to 3 activities";
      }
      if (!formData.venue1.trim()) {
        errs.venue1 = "Please enter at least 1 preferred public venue / cafe";
      }
    }

    if (stepNumber === 3) {
      if (!formData.q1PersonalQuestions.trim() || formData.q1PersonalQuestions.trim().length < 15) {
        errs.q1PersonalQuestions = "Please answer situational question 1 thoughtfully (minimum 15 characters)";
      }
      if (!formData.q2CarDropOffer.trim() || formData.q2CarDropOffer.trim().length < 15) {
        errs.q2CarDropOffer = "Please answer situational question 2 thoughtfully (minimum 15 characters)";
      }
      if (!formData.q3WhyJoinBuddy.trim() || formData.q3WhyJoinBuddy.trim().length < 15) {
        errs.q3WhyJoinBuddy = "Please answer situational question 3 thoughtfully (minimum 15 characters)";
      }
    }

    if (stepNumber === 4) {
      if (!formData.decPlatonic) {
        errs.decPlatonic = "Accepting the platonic service and zero-tolerance declaration is mandatory";
      }
      if (!formData.decPublicVenue) {
        errs.decPublicVenue = "Accepting the public venue commitment is mandatory";
      }
      if (!formData.decLocationSharing) {
        errs.decLocationSharing = "Accepting the live location and OTP safety protocol is mandatory";
      }
      if (!formData.decAgreementReviewed) {
        errs.decAgreementReviewed = "Agreeing to the Code of Conduct and Payout Agreement terms is mandatory";
      }
      if (!formData.signName.trim()) {
        errs.signName = "Please enter your name as your signature";
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      window.scrollTo({ top: 120, behavior: "smooth" });
      setCurrentStep((prev) => Math.min(prev + 1, 5));
    }
  };

  const handleBack = () => {
    window.scrollTo({ top: 120, behavior: "smooth" });
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const jumpToStep = (stepNumber: number) => {
    window.scrollTo({ top: 120, behavior: "smooth" });
    setCurrentStep(stepNumber);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5] text-gray-900 selection:bg-orange-100 selection:text-orange-900">
      <Navbar />

      <main className="flex-1 pb-20">
        {/* Header Hero Section */}
        <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#FAF8F5] border-b border-orange-100/70 pt-8 pb-10 sm:pt-12 sm:pb-12">
          <Container size="wide">
            
            {/* Breadcrumb Navigation */}
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-gray-500">
              <Link href="/" className="hover:text-orange-600 transition-colors font-medium">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-900 font-semibold">Become a Buddy</span>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-orange-600 font-semibold">Confidential Application</span>
            </nav>

            <div className="max-w-3xl">
              
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200/80 text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  Jaipur Pilot Onboarding
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/70 text-xs font-semibold">
                  <Building className="w-3.5 h-3.5 text-amber-700" />
                  Confidential Screening
                </span>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-xs font-semibold">
                  <HeartHandshake className="w-3.5 h-3.5 text-emerald-600" />
                  100% Platonic Companionship
                </span>
              </div>

              {/* Titles */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight leading-tight">
                BindaasBuddy &mdash; Buddy Confidential Application
              </h1>

              <p className="mt-2 text-sm sm:text-base font-semibold text-orange-600">
                Your City &amp; Activity Partner &bull; Jaipur Pilot Onboarding &bull;{" "}
                <span lang="hi" className="font-bold text-gray-800">
                  बडी गोपनीय आवेदन पत्र
                </span>
              </p>

              {/* Introductory Description */}
              <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                &ldquo;Join the BindaasBuddy Companion Buddy network and become part of a community built around platonic companionship, local exploration and safe social experiences in Jaipur.&rdquo;
              </p>

              {/* Introductory Safety Statement */}
              <div className="mt-4 p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-950 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  <strong>Mandatory Safety Rule:</strong> BindaasBuddy is exclusively a platform for non-physical, social and platonic companionship. Sessions take place only at pre-approved public venues such as cafes and activity hubs.
                </p>
              </div>

            </div>

          </Container>
        </section>

        {/* Prototype Visible Disclosure Banner */}
        <div className="bg-orange-500 text-white text-xs py-2.5 px-4 shadow-inner">
          <Container size="wide" className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 flex-shrink-0" />
              <span>
                <strong>Application Preview:</strong> यह वर्तमान में एक प्रोटोटाइप आवेदन फॉर्म है। कृपया वास्तविक व्यक्तिगत या पहचान संबंधी जानकारी दर्ज न करें।
              </span>
            </div>
            <Link
              href="/buddy-code-of-conduct"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold hover:text-orange-100 flex items-center gap-1 text-[11px]"
            >
              <span>Read Buddy Code of Conduct &amp; Payout Agreement</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </Container>
        </div>

        {/* Multi-Step Container */}
        <Container size="wide" className="pt-8 sm:pt-10">
          <div className="max-w-4xl mx-auto">
            
            {/* Step Progress Tracker */}
            <div className="mb-8 sm:mb-10 bg-white p-4 sm:p-5 rounded-3xl border border-orange-100 shadow-sm">
              <div className="flex items-center justify-between">
                {STEPS.map((step) => {
                  const isCurrent = currentStep === step.id;
                  const isCompleted = currentStep > step.id;

                  return (
                    <div
                      key={step.id}
                      className={cn(
                        "flex items-center gap-2",
                        step.id < STEPS.length && "flex-1"
                      )}
                    >
                      <div className="flex flex-col items-center">
                        <button
                          type="button"
                          onClick={() => {
                            if (currentStep > step.id) {
                              jumpToStep(step.id);
                            }
                          }}
                          disabled={currentStep < step.id}
                          className={cn(
                            "w-8 h-8 sm:w-10 sm:h-10 rounded-2xl flex items-center justify-center text-xs font-bold transition-all",
                            isCompleted
                              ? "bg-emerald-500 text-white cursor-pointer hover:bg-emerald-600 shadow-sm"
                              : isCurrent
                              ? "bg-orange-500 text-white ring-4 ring-orange-100 shadow-sm"
                              : "bg-gray-100 text-gray-400 cursor-not-allowed"
                          )}
                        >
                          {isCompleted ? <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" /> : step.id}
                        </button>
                        <span className="hidden md:block text-[11px] font-bold mt-1.5 text-center text-gray-800">
                          {step.name}
                        </span>
                        <span lang="hi" className="hidden md:block text-[10px] text-gray-500 text-center">
                          {step.nameHi}
                        </span>
                      </div>

                      {step.id < STEPS.length && (
                        <div
                          className={cn(
                            "flex-1 h-1 mx-2 sm:mx-4 rounded-full transition-colors hidden xs:block",
                            currentStep > step.id ? "bg-emerald-500" : "bg-gray-200"
                          )}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mobile Active Step Label */}
              <div className="md:hidden mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-800">
                <span>Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1].name}</span>
                <span lang="hi" className="text-gray-500 font-normal">{STEPS[currentStep - 1].nameHi}</span>
              </div>
            </div>

            {/* Form Card Container */}
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-sm">
              
              {/* ========================================================
                  STEP 01: PERSONAL BACKGROUND
                  ======================================================== */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-gray-100 pb-4">
                    <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-widest block">
                      STEP 01
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-950 mt-1">
                      Personal Background
                    </h2>
                    <p lang="hi" className="text-xs text-gray-500 mt-0.5">
                      व्यक्तिगत पहचान व पृष्ठभूमि
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Please enter your legal identity and verified residential details in Jaipur.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Full Legal Name as on ID (पूरा कानूनी नाम) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder="e.g. Rahul Sharma / Priya Verma"
                        className={cn(
                          "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 transition-all",
                          errors.fullName
                            ? "border-red-300 focus:ring-red-200 bg-red-50/30"
                            : "border-gray-200 focus:border-orange-500 focus:ring-orange-100 bg-[#FAF9F6]"
                        )}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Age */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Age &bull; Minimum 21 Years (आयु) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="21"
                        max="85"
                        value={formData.age}
                        onChange={(e) => handleInputChange("age", e.target.value)}
                        placeholder="e.g. 23"
                        className={cn(
                          "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 transition-all",
                          errors.age
                            ? "border-red-300 focus:ring-red-200 bg-red-50/30"
                            : "border-gray-200 focus:border-orange-500 focus:ring-orange-100 bg-[#FAF9F6]"
                        )}
                      />
                      <p className="text-[11px] text-gray-500 mt-1">
                        Applicants must be at least 21 years of age.
                      </p>
                      {errors.age && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.age}</span>
                        </p>
                      )}
                    </div>

                    {/* Gender */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Gender (लिंग) <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.gender}
                        onChange={(e) => handleInputChange("gender", e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-[#FAF9F6] text-sm font-medium focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 cursor-pointer"
                      >
                        <option value="female">Female (महिला)</option>
                        <option value="male">Male (पुरुष)</option>
                        <option value="non-binary">Non-Binary</option>
                        <option value="prefer-not">Prefer not to say</option>
                      </select>
                    </div>

                    {/* Phone Number */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Contact Phone Number (संपर्क फोन नंबर) <span className="text-red-500">*</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-4 rounded-l-2xl border border-r-0 border-gray-200 bg-gray-100 text-xs font-bold text-gray-600">
                          +91 (IND)
                        </span>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="9876543210"
                          className={cn(
                            "w-full px-4 py-3 rounded-r-2xl border text-sm font-medium focus:outline-none focus:ring-2 transition-all",
                            errors.phone
                              ? "border-red-300 focus:ring-red-200 bg-red-50/30"
                              : "border-gray-200 focus:border-orange-500 focus:ring-orange-100 bg-[#FAF9F6]"
                          )}
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Residential Address */}
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Current Jaipur Address / Locality (वर्तमान निवास का पता) <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows={2}
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        placeholder="e.g. C-Scheme / Malviya Nagar / Vaishali Nagar, Jaipur"
                        className={cn(
                          "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 transition-all resize-none",
                          errors.address
                            ? "border-red-300 focus:ring-red-200 bg-red-50/30"
                            : "border-gray-200 focus:border-orange-500 focus:ring-orange-100 bg-[#FAF9F6]"
                        )}
                      />
                      {errors.address && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.address}</span>
                        </p>
                      )}
                    </div>

                    {/* Current Profession / Education */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Profession / Education (वर्तमान पेशा / शिक्षा)
                      </label>
                      <input
                        type="text"
                        value={formData.profession}
                        onChange={(e) => handleInputChange("profession", e.target.value)}
                        placeholder="e.g. Software Engineer / Student at MUJ"
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-[#FAF9F6] text-sm font-medium focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                      />
                    </div>

                    {/* Social Media Link */}
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Instagram / LinkedIn Profile (सोशल मीडिया लिंक)
                      </label>
                      <input
                        type="url"
                        value={formData.socialLink}
                        onChange={(e) => handleInputChange("socialLink", e.target.value)}
                        placeholder="https://instagram.com/yourhandle"
                        className={cn(
                          "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 transition-all",
                          errors.socialLink
                            ? "border-red-300 focus:ring-red-200 bg-red-50/30"
                            : "border-gray-200 focus:border-orange-500 focus:ring-orange-100 bg-[#FAF9F6]"
                        )}
                      />
                      {errors.socialLink && (
                        <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.socialLink}</span>
                        </p>
                      )}
                    </div>

                    {/* Identity Document Checklist (Declarations only) */}
                    <div className="sm:col-span-2 pt-2 border-t border-gray-100">
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Tick Available Documents for Physical Verification (संलग्न पहचान पत्र)
                      </label>
                      <p className="text-xs text-gray-500 mb-3">
                        Tick the government/institutional identity cards you possess. (No document upload is required for this prototype).
                      </p>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {["Aadhaar Card", "College / Student ID", "Voter ID", "Driving License"].map((doc) => {
                          const isChecked = formData.idDocuments.includes(doc);
                          return (
                            <button
                              key={doc}
                              type="button"
                              onClick={() => toggleArrayItem("idDocuments", doc)}
                              className={cn(
                                "p-3 rounded-2xl border text-left text-xs font-bold transition-all flex items-center gap-2",
                                isChecked
                                  ? "bg-orange-50/90 border-orange-500 text-orange-950 shadow-sm"
                                  : "bg-[#FAF9F6] border-gray-200 text-gray-700 hover:border-gray-300"
                              )}
                            >
                              <div
                                className={cn(
                                  "w-4 h-4 rounded-md border flex items-center justify-center flex-shrink-0",
                                  isChecked ? "bg-orange-500 border-orange-500 text-white" : "border-gray-400 bg-white"
                                )}
                              >
                                {isChecked && <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />}
                              </div>
                              <span className="truncate">{doc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* ========================================================
                  STEP 02: SKILLS & AVAILABILITY
                  ======================================================== */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-gray-100 pb-4">
                    <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-widest block">
                      STEP 02
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-950 mt-1">
                      Skills &amp; Availability
                    </h2>
                    <p lang="hi" className="text-xs text-gray-500 mt-0.5">
                      भाषा, रुचियाँ व उपलब्धता
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Specify the languages you speak, your free hours in Jaipur, and your primary activity interests.
                    </p>
                  </div>

                  {/* Languages */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Languages fluent in (संवाद की भाषाएं) <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-wrap gap-2.5">
                      {["Hindi", "English", "Marwari / Rajasthani"].map((lang) => {
                        const isSelected = formData.languages.includes(lang);
                        return (
                          <button
                            key={lang}
                            type="button"
                            onClick={() => toggleArrayItem("languages", lang)}
                            className={cn(
                              "px-4 py-2.5 rounded-2xl border text-xs font-bold transition-all flex items-center gap-2",
                              isSelected
                                ? "bg-orange-500 border-orange-500 text-white shadow-sm"
                                : "bg-[#FAF9F6] border-gray-200 text-gray-700 hover:border-gray-300"
                            )}
                          >
                            <span>{lang}</span>
                            {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </button>
                        );
                      })}
                    </div>
                    {errors.languages && (
                      <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.languages}</span>
                      </p>
                    )}
                  </div>

                  {/* Availability Windows */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Availability Windows (उपलब्ध समय) <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {[
                        "Weekends (Saturday / Sunday)",
                        "Evening (5 PM – 9 PM)",
                        "Flexible Slots",
                      ].map((slot) => {
                        const isSelected = formData.availability.includes(slot);
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => toggleArrayItem("availability", slot)}
                            className={cn(
                              "p-3 rounded-2xl border text-left text-xs font-bold transition-all flex items-center gap-2",
                              isSelected
                                ? "bg-orange-50/80 border-orange-500 text-orange-950 shadow-sm"
                                : "bg-[#FAF9F6] border-gray-200 text-gray-700 hover:border-gray-300"
                            )}
                          >
                            <Clock className={cn("w-4 h-4", isSelected ? "text-orange-500" : "text-gray-400")} />
                            <span>{slot}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.availability && (
                      <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.availability}</span>
                      </p>
                    )}
                  </div>

                  {/* Preferred Activities (Min 2, Max 3) */}
                  <div className="pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                        Select 2 to 3 Activities (प्राथमिक भूमिका / एक्टिविटीज) <span className="text-red-500">*</span>
                      </label>
                      <span className={cn(
                        "text-xs font-bold px-2.5 py-0.5 rounded-full",
                        formData.activities.length >= 2 && formData.activities.length <= 3
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      )}>
                        Selected: {formData.activities.length} / 3 (Min 2 required)
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                      {ACTIVITIES.map((act) => {
                        const isSelected = formData.activities.includes(act.id);
                        const Icon = act.icon;
                        return (
                          <div
                            key={act.id}
                            onClick={() => toggleActivity(act.id)}
                            className={cn(
                              "p-4 rounded-3xl border transition-all cursor-pointer flex items-start gap-3.5 select-none",
                              isSelected
                                ? "bg-orange-50/90 border-orange-500 shadow-sm"
                                : "bg-[#FAF9F6] border-gray-200 hover:border-gray-300"
                            )}
                          >
                            <div
                              className={cn(
                                "w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 mt-0.5",
                                isSelected ? "bg-orange-500 text-white" : "bg-white text-gray-500 border border-gray-200"
                              )}
                            >
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-sm font-bold text-gray-900 leading-tight">
                                {act.name}
                              </h4>
                              <p lang="hi" className="text-xs font-semibold text-orange-700 mt-0.5">
                                {act.nameHi}
                              </p>
                              <p className="text-[11px] text-gray-500 mt-1 leading-normal">
                                {act.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {errors.activities && (
                      <p className="text-xs text-red-600 mt-2 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.activities}</span>
                      </p>
                    )}
                  </div>

                  {/* 3 Favourite Public Venues in Jaipur */}
                  <div className="pt-2 border-t border-gray-100">
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                      Favourite Public Venues (जयपुर में आपके पसंदीदा 3 सार्वजनिक कैफे / वेन्यू) <span className="text-red-500">*</span>
                    </label>
                    <p className="text-xs text-gray-500 mb-3">
                      Suggest safe, open, and approved public spaces for social meetups (e.g. Tapri Central, Curious Life, JKK, Masala Chowk).
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <input
                          type="text"
                          value={formData.venue1}
                          onChange={(e) => handleInputChange("venue1", e.target.value)}
                          placeholder="1. e.g. Tapri Central, C-Scheme"
                          className={cn(
                            "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2",
                            errors.venue1
                              ? "border-red-300 focus:ring-red-200 bg-red-50/30"
                              : "border-gray-200 bg-[#FAF9F6] focus:border-orange-500 focus:ring-orange-100"
                          )}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          value={formData.venue2}
                          onChange={(e) => handleInputChange("venue2", e.target.value)}
                          placeholder="2. e.g. Jawahar Kala Kendra (JKK)"
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-[#FAF9F6] text-sm font-medium focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          value={formData.venue3}
                          onChange={(e) => handleInputChange("venue3", e.target.value)}
                          placeholder="3. e.g. Curious Life Coffee Roasters"
                          className="w-full px-4 py-3 rounded-2xl border border-gray-200 bg-[#FAF9F6] text-sm font-medium focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                        />
                      </div>
                    </div>
                    {errors.venue1 && (
                      <p className="text-xs text-red-600 mt-1.5 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.venue1}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* ========================================================
                  STEP 03: SITUATIONAL MATURITY
                  ======================================================== */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-gray-100 pb-4">
                    <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-widest block">
                      STEP 03
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-950 mt-1">
                      Situational Maturity &amp; Boundaries
                    </h2>
                    <p lang="hi" className="text-xs text-gray-500 mt-0.5">
                      स्थितिजन्य समझ व व्यक्तिगत सीमाएं
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Answer the 3 scenario-based questions to demonstrate your communication maturity, professional boundary handling, and safety instincts.
                    </p>
                  </div>

                  {/* Question 01 */}
                  <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-gray-200">
                    <label className="block text-sm font-bold text-gray-900 mb-1" lang="en">
                      (How would you respond if a client asks overly personal questions or requests your private phone number?) <span className="text-red-500">*</span>
                    </label>
                    <p className="text-xs text-gray-500 mb-2.5" lang="hi">
                      प्रश्न 1: यदि कोई क्लाइंट मीटिंग के दौरान अत्यधिक व्यक्तिगत प्रश्न पूछे या निजी फोन नंबर मांगे, तो आप क्या कहेंगे?
                    </p>
                    <textarea
                      rows={3}
                      value={formData.q1PersonalQuestions}
                      onChange={(e) => handleInputChange("q1PersonalQuestions", e.target.value)}
                      placeholder="विनम्रता से समझाऊंगा कि BindaasBuddy सुरक्षा नीति के अनुसार व्यक्तिगत फोन नंबर साझा करना वर्जित है, और बातचीत केवल सामाजिक विषयों तक सीमित रहेगी..."
                      className={cn(
                        "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 resize-none bg-white",
                        errors.q1PersonalQuestions
                          ? "border-red-300 focus:ring-red-200"
                          : "border-gray-200 focus:border-orange-500 focus:ring-orange-100"
                      )}
                    />
                    {errors.q1PersonalQuestions && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.q1PersonalQuestions}</span>
                      </p>
                    )}
                  </div>

                  {/* Question 02 */}
                  <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-gray-200">
                    <label className="block text-sm font-bold text-gray-900 mb-1" lang="en">
                      (What would you do if a client offered to drop you home in their private vehicle after the session?) <span className="text-red-500">*</span>
                    </label>
                    <p className="text-xs text-gray-500 mb-2.5" lang="hi">
                      प्रश्न 2: यदि क्लाइंट सेशन समाप्ति के बाद अपनी निजी कार में घर ड्रॉप करने की पेशकश करे, तो आपका क्या कदम होगा?
                    </p>
                    <textarea
                      rows={3}
                      value={formData.q2CarDropOffer}
                      onChange={(e) => handleInputChange("q2CarDropOffer", e.target.value)}
                      placeholder="विनम्रता से मना कर दूंगा कि हमारी नीति के तहत किसी भी निजी वाहन में यात्रा करना पूर्णतः प्रतिबंधित है और मैं अपने पूर्व-निर्धारित साधन से ही लौटूंगा..."
                      className={cn(
                        "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 resize-none bg-white",
                        errors.q2CarDropOffer
                          ? "border-red-300 focus:ring-red-200"
                          : "border-gray-200 focus:border-orange-500 focus:ring-orange-100"
                      )}
                    />
                    {errors.q2CarDropOffer && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.q2CarDropOffer}</span>
                      </p>
                    )}
                  </div>

                  {/* Question 03 */}
                  <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-gray-200">
                    <label className="block text-sm font-bold text-gray-900 mb-1" lang="en">
                      (Why do you want to join BindaasBuddy as a Companion Buddy?) <span className="text-red-500">*</span>
                    </label>
                    <p className="text-xs text-gray-500 mb-2.5" lang="hi">
                      प्रश्न 3: आप BindaasBuddy प्लेटफॉर्म से एक &lsquo;बडी&rsquo; के रूप में क्यों जुड़ना चाहते हैं?
                    </p>
                    <textarea
                      rows={3}
                      value={formData.q3WhyJoinBuddy}
                      onChange={(e) => handleInputChange("q3WhyJoinBuddy", e.target.value)}
                      placeholder="मुझे नए लोगों से मिलना, जयपुर की समृद्ध संस्कृति व कैफे एक्सप्लोर करना और सकारात्मक सामाजिक संवाद स्थापित करना पसंद है..."
                      className={cn(
                        "w-full px-4 py-3 rounded-2xl border text-sm font-medium focus:outline-none focus:ring-2 resize-none bg-white",
                        errors.q3WhyJoinBuddy
                          ? "border-red-300 focus:ring-red-200"
                          : "border-gray-200 focus:border-orange-500 focus:ring-orange-100"
                      )}
                    />
                    {errors.q3WhyJoinBuddy && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.q3WhyJoinBuddy}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* ========================================================
                  STEP 04: SAFETY DECLARATIONS
                  ======================================================== */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-gray-100 pb-4">
                    <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-widest block">
                      STEP 04
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-950 mt-1">
                      Safety Declarations &amp; Sign-off
                    </h2>
                    <p lang="hi" className="text-xs text-gray-500 mt-0.5">
                      सुरक्षा शपथ व स्व-घोषणा
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      All four safety declarations must be read, understood, and acknowledged before proceeding to application review.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {/* Declaration 1 */}
                    <div
                      onClick={() => handleInputChange("decPlatonic", !formData.decPlatonic)}
                      className={cn(
                        "p-4 rounded-3xl border transition-all cursor-pointer flex items-start gap-3 select-none",
                        formData.decPlatonic ? "bg-red-50/60 border-red-300" : "bg-[#FAF9F6] border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={formData.decPlatonic}
                        onChange={() => {}}
                        className="mt-1 w-4 h-4 rounded text-orange-500 focus:ring-orange-400 cursor-pointer"
                      />
                      <div className="flex-1 text-xs leading-relaxed text-gray-800" lang="hi">
                        <strong>Platonic Service (शपथ 1):</strong> &ldquo;मैं पूर्णतः सहमत हूँ कि BindaasBuddy केवल प्लेटोनिक (गैर-रोमांटिक / गैर-शारीरिक) सेवा है। किसी भी प्रकार की अनुचित मांग या व्यवहार पर शून्य सहनशीलता (Zero-Tolerance) नीति लागू होगी।&rdquo;
                      </div>
                    </div>
                    {errors.decPlatonic && (
                      <p className="text-xs text-red-600 flex items-center gap-1 font-medium -mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.decPlatonic}</span>
                      </p>
                    )}

                    {/* Declaration 2 */}
                    <div
                      onClick={() => handleInputChange("decPublicVenue", !formData.decPublicVenue)}
                      className={cn(
                        "p-4 rounded-3xl border transition-all cursor-pointer flex items-start gap-3 select-none",
                        formData.decPublicVenue ? "bg-orange-50/60 border-orange-300" : "bg-[#FAF9F6] border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={formData.decPublicVenue}
                        onChange={() => {}}
                        className="mt-1 w-4 h-4 rounded text-orange-500 focus:ring-orange-400 cursor-pointer"
                      />
                      <div className="flex-1 text-xs leading-relaxed text-gray-800" lang="hi">
                        <strong>Public Venue Commitment (शपथ 2):</strong> &ldquo;मैं स्वीकार करता/करती हूँ कि सभी मीटिंग्स केवल BindaasBuddy द्वारा मान्य सार्वजनिक स्थलों (कैफे / हब्स) पर ही होंगी। किसी निजी वाहन, निवास या होटल रूम में जाना सख्त वर्जित है।&rdquo;
                      </div>
                    </div>
                    {errors.decPublicVenue && (
                      <p className="text-xs text-red-600 flex items-center gap-1 font-medium -mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.decPublicVenue}</span>
                      </p>
                    )}

                    {/* Declaration 3 */}
                    <div
                      onClick={() => handleInputChange("decLocationSharing", !formData.decLocationSharing)}
                      className={cn(
                        "p-4 rounded-3xl border transition-all cursor-pointer flex items-start gap-3 select-none",
                        formData.decLocationSharing ? "bg-emerald-50/60 border-emerald-300" : "bg-[#FAF9F6] border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={formData.decLocationSharing}
                        onChange={() => {}}
                        className="mt-1 w-4 h-4 rounded text-orange-500 focus:ring-orange-400 cursor-pointer"
                      />
                      <div className="flex-1 text-xs leading-relaxed text-gray-800" lang="hi">
                        <strong>Location Sharing &amp; OTP Protocol (शपथ 3):</strong> &ldquo;सत्र के दौरान मैं लाइव लोकेशन शेयरिंग और इन-ऐप चेक-इन / चेक-आउट OTP सुरक्षा प्रोटोकॉल का अनिवार्य पालन करूँगा/करूँगी।&rdquo;
                      </div>
                    </div>
                    {errors.decLocationSharing && (
                      <p className="text-xs text-red-600 flex items-center gap-1 font-medium -mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.decLocationSharing}</span>
                      </p>
                    )}

                    {/* Declaration 4: Agreement Link */}
                    <div
                      onClick={() => handleInputChange("decAgreementReviewed", !formData.decAgreementReviewed)}
                      className={cn(
                        "p-4 rounded-3xl border transition-all cursor-pointer flex items-start gap-3 select-none",
                        formData.decAgreementReviewed ? "bg-blue-50/60 border-blue-300" : "bg-[#FAF9F6] border-gray-200 hover:border-gray-300"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={formData.decAgreementReviewed}
                        onChange={() => {}}
                        className="mt-1 w-4 h-4 rounded text-orange-500 focus:ring-orange-400 cursor-pointer"
                      />
                      <div className="flex-1 text-xs leading-relaxed text-gray-800">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <strong className="text-blue-950">Agreement Review (शपथ 4):</strong>
                          <Link
                            href="/buddy-code-of-conduct"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 text-orange-600 hover:text-orange-700 font-bold underline text-[11px]"
                          >
                            <span>Read Buddy Code of Conduct &amp; Payout Agreement</span>
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                        </div>
                        <p lang="hi">
                          &ldquo;मैं पुष्टि करता/करती हूँ कि मैंने BindaasBuddy की आचार संहिता एवं पे-आउट समझौते को पढ़ लिया है और मैं इसकी सभी शर्तों से सहमत हूँ।&rdquo;
                        </p>
                      </div>
                    </div>
                    {errors.decAgreementReviewed && (
                      <p className="text-xs text-red-600 flex items-center gap-1 font-medium -mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.decAgreementReviewed}</span>
                      </p>
                    )}
                  </div>

                  {/* Sign-off Fields */}
                  <div className="pt-4 border-t border-gray-100">
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
                      Applicant Sign-off (आवेदक हस्ताक्षर व विवरण)
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-1">
                          Place (स्थान)
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={formData.signPlace}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-100 text-xs font-bold text-gray-700 cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-1">
                          Date (दिनांक)
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={formData.signDate}
                          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-100 text-xs font-bold text-gray-700 cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-500 mb-1">
                          Signature (आवेदक के हस्ताक्षर / नाम) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.signName}
                          onChange={(e) => handleInputChange("signName", e.target.value)}
                          placeholder="Type your full name"
                          className={cn(
                            "w-full px-3 py-2.5 rounded-xl border text-xs font-bold focus:outline-none focus:ring-2",
                            errors.signName
                              ? "border-red-300 focus:ring-red-200 bg-red-50/30"
                              : "border-gray-200 bg-[#FAF9F6] focus:border-orange-500 focus:ring-orange-100"
                          )}
                        />
                      </div>
                    </div>
                    {errors.signName && (
                      <p className="text-xs text-red-600 mt-1 flex items-center gap-1 font-medium">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.signName}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* ========================================================
                  STEP 05: APPLICATION REVIEW (SUMMARY SCREEN)
                  ======================================================== */}
              {currentStep === 5 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="border-b border-gray-100 pb-4">
                    <span className="text-xs font-mono font-bold text-emerald-600 uppercase tracking-widest block">
                      FINAL STEP
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-gray-950 mt-1">
                      Application Summary &amp; Review
                    </h2>
                    <p lang="hi" className="text-xs text-gray-500 mt-0.5">
                      आवेदन समीक्षा एवं पूर्वावलोकन
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Review all entered details. You can click &ldquo;Edit&rdquo; on any section to modify your responses before viewing the final preview.
                    </p>
                  </div>

                  {/* Review Section 1 */}
                  <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-gray-200">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-orange-500" />
                        <span>1. Personal Background</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => jumpToStep(1)}
                        className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div>
                        <span className="text-gray-400 block font-medium">Full Name:</span>
                        <span className="font-bold text-gray-900">{formData.fullName || "—"}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-medium">Age:</span>
                        <span className="font-bold text-gray-900">{formData.age} years</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-medium">Gender:</span>
                        <span className="font-bold text-gray-900 capitalize">{formData.gender}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block font-medium">Phone:</span>
                        <span className="font-bold text-gray-900">+91 {formData.phone}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-400 block font-medium">Jaipur Locality:</span>
                        <span className="font-bold text-gray-900">{formData.address || "—"}</span>
                      </div>
                      <div className="col-span-2">
                        <span className="text-gray-400 block font-medium">Profession / College:</span>
                        <span className="font-bold text-gray-900">{formData.profession || "—"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Review Section 2 */}
                  <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-gray-200">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                        <span>2. Skills &amp; Availability</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => jumpToStep(2)}
                        className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="text-gray-400 font-medium">Languages: </span>
                        <span className="font-bold text-gray-900">{formData.languages.join(", ")}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 font-medium">Availability: </span>
                        <span className="font-bold text-gray-900">{formData.availability.join(", ")}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 font-medium">Selected Activities: </span>
                        <span className="font-bold text-orange-600">
                          {formData.activities.map((a) => ACTIVITIES.find((act) => act.id === a)?.name).join("; ")}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-400 font-medium">Preferred Public Venues: </span>
                        <span className="font-bold text-gray-900">
                          {[formData.venue1, formData.venue2, formData.venue3].filter(Boolean).join(" &bull; ")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Review Section 3 */}
                  <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-gray-200">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                        <span>3. Situational Maturity Responses</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => jumpToStep(3)}
                        className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <p className="font-bold text-gray-800">Q1. Response to personal queries / phone request:</p>
                        <p className="text-gray-600 mt-0.5 italic">&ldquo;{formData.q1PersonalQuestions}&rdquo;</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">Q2. Response to private vehicle drop offer:</p>
                        <p className="text-gray-600 mt-0.5 italic">&ldquo;{formData.q2CarDropOffer}&rdquo;</p>
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">Q3. Reason to join BindaasBuddy:</p>
                        <p className="text-gray-600 mt-0.5 italic">&ldquo;{formData.q3WhyJoinBuddy}&rdquo;</p>
                      </div>
                    </div>
                  </div>

                  {/* Review Section 4 */}
                  <div className="p-5 rounded-3xl bg-[#FAF9F6] border border-gray-200">
                    <div className="flex items-center justify-between pb-2 mb-3 border-b border-gray-200">
                      <span className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-orange-500" />
                        <span>4. Safety Declarations &amp; Sign-off</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => jumpToStep(4)}
                        className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Platonic Service</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Public Venues Only</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Location &amp; OTP</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Agreement Accepted</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-200 flex items-center justify-between text-xs text-gray-700">
                      <span>Signed by: <strong>{formData.signName}</strong></span>
                      <span>{formData.signDate} &bull; {formData.signPlace}</span>
                    </div>
                  </div>

                  {/* Final Honest Prototype Notice */}
                  <div className="p-5 rounded-3xl bg-amber-50 border border-amber-200/90 text-amber-950">
                    <div className="flex items-start gap-3">
                      <Info className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-amber-950">
                          Application Preview Complete (आवेदन पूर्वावलोकन पूर्ण)
                        </h4>
                        <p className="text-xs text-amber-900 mt-1 leading-relaxed">
                          &ldquo;Your application form is ready for review. Online submission will be available once the secure onboarding process is connected.&rdquo;
                        </p>
                        <p className="text-[11px] text-amber-800 mt-2 font-medium" lang="hi">
                          यह वर्तमान में एक प्रोटोटाइप आवेदन फॉर्म है। वास्तविक भर्ती प्रारंभ होने पर बीकानेर हाउस / जयपुर कार्यालय द्वारा औपचारिक सत्यापन आयोजित किया जाएगा।
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {/* Navigation Controls (Bottom Bar) */}
              <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-between gap-4 flex-wrap">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold transition-all shadow-sm active:scale-95"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous Step</span>
                  </button>
                ) : (
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-gray-800"
                  >
                    <span>Cancel &amp; Return Home</span>
                  </Link>
                )}

                <div className="flex items-center gap-3">
                  {currentStep < 5 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold tracking-wide transition-all shadow-md shadow-orange-500/25 active:scale-95"
                    >
                      <span>Continue to {STEPS[currentStep].name}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <Link
                      href="/"
                      className="inline-flex items-center gap-2 px-7 py-3 rounded-2xl bg-gray-900 hover:bg-black text-white text-xs font-bold tracking-wide transition-all shadow-md active:scale-95"
                    >
                      <span>Return to Homepage</span>
                    </Link>
                  )}
                </div>
              </div>

            </div>

          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
}

