"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/shared/Container";
import {
  ShieldAlert,
  MapPin,
  KeyRound,
  EyeOff,
  Ban,
  CheckCircle2,
  Printer,
  ChevronRight,
  AlertTriangle,
  Wallet,
  Calendar,
  Utensils,
  FileText,
  UserCheck,
  Building,
  Info,
  Clock,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "conduct-safety", title: "Code of Conduct & Safety", titleHi: "आचार संहिता एवं सुरक्षा" },
  { id: "payout-terms", title: "Payout & Financial Terms", titleHi: "वित्तीय शर्तें एवं पे-आउट" },
  { id: "contract-termination", title: "Contract & Termination", titleHi: "अनुबंध एवं समाप्ति" },
  { id: "acceptance-signoff", title: "Acceptance & Sign-off", titleHi: "सहमति एवं हस्ताक्षर" },
];

export default function BuddyCodeOfConductPage() {
  const [activeSection, setActiveSection] = useState("conduct-safety");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5] text-gray-900 selection:bg-orange-100 selection:text-orange-900">
      {/* Sticky Top Navbar (Hidden on print) */}
      <Navbar />

      <main className="flex-1 pb-20 print:pb-0">
        {/* Document Header Hero */}
        <section className="bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#FAF8F5] border-b border-orange-100/70 pt-8 pb-10 sm:pt-12 sm:pb-14 print:bg-white print:border-b-2 print:border-gray-900 print:py-6">
          <Container size="wide">
            
            {/* Breadcrumb Navigation (Hidden on print) */}
            <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-gray-500 print:hidden">
              <Link href="/" className="hover:text-orange-600 transition-colors font-medium">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
              <span className="text-gray-900 font-semibold">Buddy Code of Conduct</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl">
                
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-900 border border-orange-200/80 text-xs font-bold uppercase tracking-wider print:border-gray-800 print:text-black print:bg-transparent">
                    <span className="w-2 h-2 rounded-full bg-orange-500 print:bg-black" />
                    Official Operational Agreement
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/70 text-xs font-semibold print:hidden">
                    <Building className="w-3.5 h-3.5 text-amber-700" />
                    Jaipur Operations &bull; 2026
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-xs font-semibold print:hidden">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                    Companion Buddy Network
                  </span>
                </div>

                {/* Document Main Heading */}
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight leading-tight">
                  BindaasBuddy &mdash; Buddy Code of Conduct &amp; Payout Agreement
                </h1>

                {/* Subtitle in English and Hindi */}
                <p className="mt-2 text-sm sm:text-base font-semibold text-orange-600 print:text-black">
                  Your City &amp; Activity Partner &bull; Jaipur Operations &bull;{" "}
                  <span lang="hi" className="font-bold text-gray-800 print:text-black">
                    बडी आचार संहिता एवं पे-आउट अनुबंध
                  </span>
                </p>

                {/* Introductory Description */}
                <div className="mt-4 p-4 rounded-2xl bg-white/80 border border-orange-100/90 shadow-sm text-sm text-gray-700 leading-relaxed print:bg-transparent print:border-none print:p-0 print:text-xs">
                  <p>
                    &ldquo;This agreement establishes the professional conduct, safety standards, financial terms and payout arrangements applicable between BindaasBuddy (the Platform) and its associated Companion Buddies (independent service providers). Its purpose is to establish clear expectations and promote safety, respect and professional integrity.&rdquo;
                  </p>
                </div>

              </div>

              {/* Action Buttons (Hidden on print) */}
              <div className="flex-shrink-0 flex items-center gap-3 print:hidden">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-gray-800 font-bold text-sm shadow-sm transition-all active:scale-95"
                >
                  <Printer className="w-4 h-4 text-gray-600" />
                  <span>Print Agreement</span>
                </button>
              </div>

            </div>

          </Container>
        </section>

        {/* Mobile Navigation Pills (Sticky on mobile, hidden on print) */}
        <div className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 px-4 py-2.5 overflow-x-auto print:hidden shadow-sm">
          <div className="flex items-center gap-2 whitespace-nowrap min-w-max">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollTo(sec.id)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-bold transition-all",
                  activeSection === sec.id
                    ? "bg-orange-500 text-white shadow-sm"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                )}
              >
                {sec.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content Layout with Sticky TOC on Desktop */}
        <Container size="wide" className="pt-8 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Desktop Left-Side Sticky Table of Contents (Hidden on print) */}
            <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-24 print:hidden">
              <div className="bg-white rounded-3xl p-5 border border-orange-100 shadow-sm">
                <div className="flex items-center gap-2 pb-3 mb-3 border-b border-gray-100">
                  <FileText className="w-4 h-4 text-orange-500" />
                  <span className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Table of Contents
                  </span>
                </div>

                <nav className="space-y-1">
                  {SECTIONS.map((sec, idx) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => scrollTo(sec.id)}
                        className={cn(
                          "w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all flex flex-col gap-0.5",
                          isActive
                            ? "bg-orange-50 text-orange-900 border-l-4 border-orange-500 font-bold"
                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        )}
                      >
                        <span className="text-[10px] text-gray-400 font-mono">
                          SECTION 0{idx + 1}
                        </span>
                        <span>{sec.title}</span>
                        <span lang="hi" className="text-[11px] text-gray-500 font-normal">
                          {sec.titleHi}
                        </span>
                      </button>
                    );
                  })}
                </nav>

                <div className="mt-5 pt-4 border-t border-gray-100 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold border border-gray-200 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5 text-gray-500" />
                    <span>Printable Copy</span>
                  </button>
                  <p className="text-[11px] text-gray-400 leading-tight text-center">
                    Authorized document &bull; Jaipur, Rajasthan
                  </p>
                </div>
              </div>
            </aside>

            {/* Main Agreement Content Column */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-12 sm:space-y-16 print:col-span-12 print:space-y-8">
              
              {/* ========================================================
                  SECTION 01: CODE OF CONDUCT & SAFETY RULES
                  ======================================================== */}
              <section id="conduct-safety" className="scroll-mt-24 print:break-inside-avoid">
                <div className="border-b border-gray-200 pb-3 mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-orange-600 uppercase tracking-widest print:text-black">
                    <span>SECTION 01</span>
                    <span>&bull;</span>
                    <span>सुरक्षा एवं आचरण</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight mt-1" lang="hi">
                    आचार संहिता एवं सुरक्षा नियम
                  </h2>
                  <p className="text-sm font-medium text-gray-500">
                    Code of Conduct &amp; Safety Rules
                  </p>
                </div>

                <div className="space-y-4">
                  
                  {/* Policy 01: Strictly Platonic & No-Touch Policy */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-red-100 shadow-sm hover:shadow-md transition-shadow print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <ShieldAlert className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-xs font-bold font-mono text-red-600 uppercase print:text-black">
                            POLICY 01
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-gray-950" lang="hi">
                            विशुद्ध प्लेटोनिक एवं नो-टच नीति (Strictly Platonic &amp; No-Touch Policy)
                          </h3>
                        </div>

                        <div className="mt-3 space-y-2 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <p className="font-semibold text-gray-900">
                            सभी सत्र विशुद्ध रूप से सामाजिक गतिविधियों जैसे दोस्ती, बौद्धिक चर्चा और लोकल टूर तक सीमित होंगे।
                          </p>
                          <p className="p-3 rounded-xl bg-red-50/70 border border-red-200/60 text-red-950 font-medium print:bg-transparent print:border print:border-black print:text-black">
                            किसी भी प्रकार का शारीरिक स्पर्श, इंटिमेसी या रोमांटिक प्रस्ताव पूर्णतः प्रतिबंधित है।
                          </p>
                          <p className="text-xs text-gray-600 font-medium">
                            उल्लंघन की स्थिति में सेवा तत्काल समाप्त की जा सकती है और आवश्यकतानुसार कानूनी रिपोर्ट की जा सकती है।
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Policy 02: Mandatory Public Locations */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-orange-100 shadow-sm hover:shadow-md transition-shadow print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-xs font-bold font-mono text-orange-600 uppercase print:text-black">
                            POLICY 02
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-gray-950" lang="hi">
                            अनिवार्य सार्वजनिक स्थल (Mandatory Public Locations)
                          </h3>
                        </div>

                        <div className="mt-3 space-y-3 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <p className="font-medium text-gray-900">
                            सत्र केवल पूर्व-स्वीकृत सार्वजनिक स्थलों पर ही आयोजित किए जाएंगे।
                          </p>

                          <div>
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                              स्वीकृत सार्वजनिक स्थल (Approved Venue Examples):
                            </span>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                              {["तपरी सेंट्रल (Tapri)", "जेकेके (JKK)", "क्यूरियस लाइफ", "मसाला चौक"].map((venue) => (
                                <div
                                  key={venue}
                                  className="px-3 py-2 rounded-xl bg-orange-50/70 border border-orange-200/60 text-xs font-bold text-orange-950 text-center print:border print:border-gray-800 print:bg-transparent print:text-black"
                                >
                                  {venue}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 text-amber-950 text-xs font-bold flex items-center gap-2 print:bg-transparent print:border print:border-black print:text-black">
                            <Ban className="w-4 h-4 text-amber-700 flex-shrink-0 print:text-black" />
                            <span>किसी भी निजी आवास, होटल रूम, फार्महाउस या निजी वाहन में प्रवेश सख्त वर्जित है।</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Policy 03: Safety & Location Sharing */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-100 shadow-sm hover:shadow-md transition-shadow print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <KeyRound className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-xs font-bold font-mono text-emerald-600 uppercase print:text-black">
                            POLICY 03
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-gray-950" lang="hi">
                            सुरक्षा एवं लोकेशन शेयरिंग (Safety &amp; Location Sharing)
                          </h3>
                        </div>

                        <div className="mt-3 space-y-2.5 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0 print:text-black" />
                            <span>
                              सत्र प्रारंभ होने से पहले चेक-इन <strong>OTP</strong> तथा सत्र समाप्त होने पर चेक-आउट <strong>OTP</strong> दर्ज करना अनिवार्य है।
                            </span>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0 print:text-black" />
                            <span>
                              सत्र के दौरान बैकएंड पर लाइव <strong>GPS ट्रैकिंग</strong> सक्रिय रहेगी।
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-400 italic pt-1 print:hidden">
                            *Note: Safety OTP verification and telemetry protocols operate during scheduled active sessions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Policy 04: Personal Data & Social Media Privacy */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <EyeOff className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-xs font-bold font-mono text-blue-600 uppercase print:text-black">
                            POLICY 04
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-gray-950" lang="hi">
                            व्यक्तिगत डेटा एवं गोपनीयता सुरक्षा (Personal Data &amp; Social Media Privacy)
                          </h3>
                        </div>

                        <div className="mt-3 space-y-2 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <p className="font-medium text-gray-900">
                            बडी किसी भी क्लाइंट का व्यक्तिगत फोन नंबर, पता या सोशल मीडिया हैंडल न तो मांगेगा और न ही अपना साझा करेगा।
                          </p>
                          <p className="p-3 rounded-xl bg-blue-50/70 border border-blue-200/60 text-blue-950 text-xs font-semibold print:bg-transparent print:border print:border-black print:text-black">
                            सत्र से जुड़े फोटो बिना दोनों पक्षों की पूर्व लिखित अनुमति के ऑनलाइन पोस्ट नहीं किए जाएंगे।
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Policy 05: Professional Conduct & Substance Prohibition */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-purple-100 shadow-sm hover:shadow-md transition-shadow print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <Ban className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2 flex-wrap">
                          <span className="text-xs font-bold font-mono text-purple-600 uppercase print:text-black">
                            POLICY 05
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-gray-950" lang="hi">
                            पेशेवर आचरण एवं नशा निषेध (Professional Conduct &amp; Substance Prohibition)
                          </h3>
                        </div>

                        <div className="mt-3 space-y-2 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <p className="p-3 rounded-xl bg-purple-50/70 border border-purple-200/60 text-purple-950 font-bold print:bg-transparent print:border print:border-black print:text-black">
                            सत्र के दौरान शराब, धूम्रपान या किसी भी नशीले पदार्थ का सेवन पूर्णतः निषिद्ध है।
                          </p>
                          <p className="text-xs font-medium text-gray-700">
                            वेशभूषा शालीन और गतिविधि के अनुकूल होनी चाहिए।
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* ========================================================
                  SECTION 02: PAYOUT & FINANCIAL TERMS
                  ======================================================== */}
              <section id="payout-terms" className="scroll-mt-24 print:break-inside-avoid">
                <div className="border-b border-gray-200 pb-3 mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-orange-600 uppercase tracking-widest print:text-black">
                    <span>SECTION 02</span>
                    <span>&bull;</span>
                    <span>वित्तीय नीति</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight mt-1" lang="hi">
                    वित्तीय शर्तें एवं पे-आउट नीति
                  </h2>
                  <p className="text-sm font-medium text-gray-500">
                    Payout &amp; Financial Terms
                  </p>
                </div>

                <div className="space-y-6">
                  
                  {/* Financial Table Card */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-orange-100 shadow-sm print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-center gap-2.5 mb-4">
                      <Wallet className="w-5 h-5 text-orange-600" />
                      <h3 className="text-base font-bold text-gray-900">
                        Session Fee Structure &bull; प्रति घंटा शुल्क विभाजन
                      </h3>
                    </div>

                    {/* Responsive Financial Table */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm border-collapse">
                        <thead>
                          <tr className="border-b-2 border-gray-200 bg-gray-50/80 text-xs font-bold text-gray-700 uppercase tracking-wider print:bg-transparent print:border-black">
                            <th className="py-3.5 px-4">Component / घटक</th>
                            <th className="py-3.5 px-4">Client Fee / क्लाइंट शुल्क</th>
                            <th className="py-3.5 px-4 text-emerald-700 font-black print:text-black">Buddy Share / बडी का हिस्सा</th>
                            <th className="py-3.5 px-4 text-orange-700 font-black print:text-black">Platform Commission / प्लेटफॉर्म शुल्क</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 print:divide-gray-800">
                          <tr className="hover:bg-orange-50/30 transition-colors">
                            <td className="py-4 px-4 font-bold text-gray-900">
                              Per-hour session
                              <span className="block text-xs font-normal text-gray-500">प्रति घंटा सामाजिक गतिविधि</span>
                            </td>
                            <td className="py-4 px-4 font-extrabold text-gray-900 text-base">
                              ₹500 &ndash; ₹700
                            </td>
                            <td className="py-4 px-4 font-black text-emerald-600 text-base print:text-black">
                              80%
                              <span className="block text-xs font-semibold text-emerald-800 print:text-black">of session fee</span>
                            </td>
                            <td className="py-4 px-4 font-black text-orange-600 text-base print:text-black">
                              20%
                              <span className="block text-xs font-semibold text-orange-800 print:text-black">convenience fee</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    <p className="mt-4 text-xs text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                      * <strong>Rate Determination:</strong> The final rate within the ₹500&ndash;₹700 range is predetermined based on the chosen activity (e.g. cafe conversations, city exploration or heritage walks).
                    </p>
                  </div>

                  {/* Payout Cycle Card */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-sm print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-center gap-2.5 mb-4">
                      <Calendar className="w-5 h-5 text-orange-600" />
                      <h3 className="text-base font-bold text-gray-900">
                        Payout Cycle &bull; साप्ताहिक भुगतान चक्र (Weekly Payout)
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 print:border-gray-800 print:bg-transparent">
                        <span className="text-[10px] font-mono font-bold text-gray-400 block mb-1">STEP 01</span>
                        <p className="text-xs font-bold text-gray-900">Session Completion</p>
                        <p className="text-[11px] text-gray-600 mt-1">सत्र की सफल समाप्ति एवं Checkout OTP दर्ज होना।</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-100 print:border-gray-800 print:bg-transparent">
                        <span className="text-[10px] font-mono font-bold text-gray-400 block mb-1">STEP 02</span>
                        <p className="text-xs font-bold text-gray-900">Wallet Credit</p>
                        <p className="text-[11px] text-gray-600 mt-1">राशि बडी के इंटरनल खाते/वॉलेट में तुरंत क्रेडिट।</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-orange-50/80 border border-orange-200/60 print:border-gray-800 print:bg-transparent">
                        <span className="text-[10px] font-mono font-bold text-orange-600 block mb-1 print:text-black">STEP 03</span>
                        <p className="text-xs font-bold text-orange-950 print:text-black">Monday Transfer</p>
                        <p className="text-[11px] text-orange-900 mt-1 print:text-black">प्रत्येक सोमवार को बैंक खाते अथवा UPI द्वारा ट्रांसफर।</p>
                      </div>

                      <div className="p-3.5 rounded-2xl bg-emerald-50/80 border border-emerald-200/60 print:border-gray-800 print:bg-transparent">
                        <span className="text-[10px] font-mono font-bold text-emerald-600 block mb-1 print:text-black">THRESHOLD</span>
                        <p className="text-xs font-bold text-emerald-950 print:text-black">Min. Balance: ₹500</p>
                        <p className="text-[11px] text-emerald-900 mt-1 print:text-black">न्यूनतम निकासी योग्य शेष ₹500 होना अनिवार्य है।</p>
                      </div>
                    </div>
                  </div>

                  {/* Cafe Bills & Food Expenses Card */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-orange-100 shadow-sm print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <Utensils className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-gray-950" lang="hi">
                          कैफे बिल एवं खान-पान व्यय (Cafe Bills &amp; Food Expenses)
                        </h3>

                        <div className="mt-3 space-y-2 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <p className="font-semibold text-gray-900">
                            सत्र के दौरान कैफे या खान-पान का खर्च बडी द्वारा वहन नहीं किया जाएगा।
                          </p>
                          <p className="text-xs text-gray-600">
                            क्लाइंट निम्नलिखित में से किसी एक व्यवस्था को चुन सकता है:
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                            <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200/70 text-xs font-medium print:border-gray-800 print:bg-transparent">
                              <span className="font-bold text-gray-900 block mb-1">विकल्प 1 (Option A)</span>
                              <span>क्लाइंट स्वयं संपूर्ण बिल का भुगतान करेगा।</span>
                            </div>
                            <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200/70 text-xs font-medium print:border-gray-800 print:bg-transparent">
                              <span className="font-bold text-gray-900 block mb-1">विकल्प 2 (Option B)</span>
                              <span>दोनों पक्ष अपना-अपना बिल 50:50 अनुपात में अलग-अलग भरेंगे।</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* ========================================================
                  SECTION 03: CONTRACTUAL RELATIONSHIP & TERMINATION
                  ======================================================== */}
              <section id="contract-termination" className="scroll-mt-24 print:break-inside-avoid">
                <div className="border-b border-gray-200 pb-3 mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-orange-600 uppercase tracking-widest print:text-black">
                    <span>SECTION 03</span>
                    <span>&bull;</span>
                    <span>अनुबंध एवं समाप्ति</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight mt-1" lang="hi">
                    अनुबंध की शर्तें एवं समाप्ति
                  </h2>
                  <p className="text-sm font-medium text-gray-500">
                    Contractual Relationship &amp; Termination
                  </p>
                </div>

                <div className="space-y-4">
                  
                  {/* Independent Contractor Status */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-sm print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-gray-100 text-gray-700 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-gray-950" lang="hi">
                          स्वतंत्र सेवा प्रदाता स्थिति (Independent Contractor Status)
                        </h3>

                        <div className="mt-3 space-y-2 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <p className="font-semibold text-gray-900">
                            बडी BindaasBuddy का कर्मचारी नहीं है, बल्कि एक स्वतंत्र सेवा प्रदाता है।
                          </p>
                          <p className="text-xs text-gray-600">
                            बडी अपनी उपलब्धता के अनुसार स्लॉट चुनने के लिए स्वतंत्र है।
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Immediate Termination Policy */}
                  <div className="bg-white rounded-3xl p-5 sm:p-6 border border-red-200 shadow-sm print:border print:border-gray-800 print:shadow-none print:rounded-none">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-red-100 text-red-700 flex items-center justify-center flex-shrink-0 print:border print:border-black print:bg-transparent">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-red-950 print:text-black" lang="hi">
                          तत्काल ब्लैकलिस्टिंग एवं अनुबंध समाप्ति (Immediate Termination)
                        </h3>

                        <div className="mt-3 space-y-2.5 text-sm text-gray-700 leading-relaxed" lang="hi">
                          <p className="p-3.5 rounded-2xl bg-red-50/80 border border-red-200 text-red-950 text-xs font-semibold leading-relaxed print:bg-transparent print:border print:border-black print:text-black">
                            किसी क्लाइंट से अनधिकृत नकद लेन-देन करने, प्लेटफॉर्म को बायपास करने, अभद्र भाषा का प्रयोग करने या सुरक्षा प्रोटोकॉल तोड़ने की स्थिति में बडी को तत्काल ब्लैकलिस्ट किया जा सकता है।
                          </p>
                          <p className="text-xs text-gray-600 font-medium">
                            स्रोत में बकाया राशि रोके जाने का भी प्रावधान दिया गया है।
                          </p>

                          {/* Advisory Legal Flag */}
                          <div className="mt-2 p-3 rounded-xl bg-amber-50 border border-amber-200/70 text-[11px] text-amber-900 flex items-start gap-2 print:border-gray-800 print:bg-transparent print:text-black">
                            <Info className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5 print:text-black" />
                            <span>
                              <strong>Advisory Note:</strong> The conditions governing the withholding of outstanding amounts are subject to final platform/legal counsel review.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* ========================================================
                  SECTION 04: ACCEPTANCE & SIGN-OFF
                  ======================================================== */}
              <section id="acceptance-signoff" className="scroll-mt-24 print:break-inside-avoid">
                <div className="border-b border-gray-200 pb-3 mb-6">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-orange-600 uppercase tracking-widest print:text-black">
                    <span>SECTION 04</span>
                    <span>&bull;</span>
                    <span>सहमति पत्र</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-950 tracking-tight mt-1" lang="hi">
                    सहमति एवं हस्ताक्षर
                  </h2>
                  <p className="text-sm font-medium text-gray-500">
                    Acceptance &amp; Sign-off
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-300 shadow-md print:border-2 print:border-gray-900 print:shadow-none print:rounded-none">
                  
                  {/* Formal Declaration Box */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-orange-50/80 border-2 border-orange-300 text-orange-950 mb-6 print:border-2 print:border-black print:bg-transparent print:text-black">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5 print:text-black" />
                      <div>
                        <span className="text-xs font-bold font-mono text-orange-800 uppercase tracking-wider block mb-1 print:text-black">
                          FORMAL ACCEPTANCE DECLARATION / घोषणा
                        </span>
                        <p className="text-sm sm:text-base font-bold leading-relaxed" lang="hi">
                          &ldquo;मैं पुष्टि करता/करती हूँ कि मैंने BindaasBuddy की आचार संहिता, सुरक्षा नियमों एवं भुगतान संबंधी शर्तों को पढ़ और समझ लिया है तथा इनका पालन करने के लिए सहमत हूँ।&rdquo;
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Privacy Notice Banner */}
                  <div className="p-3.5 rounded-2xl bg-blue-50 border border-blue-200 text-xs text-blue-900 mb-8 flex items-start gap-2.5 print:border print:border-black print:bg-transparent print:text-black">
                    <Info className="w-4 h-4 text-blue-700 flex-shrink-0 mt-0.5 print:text-black" />
                    <p lang="hi">
                      <strong>सुरक्षा सूचना:</strong> कृपया संवेदनशील व्यक्तिगत एवं बैंकिंग जानकारी केवल अधिकृत और सुरक्षित BindaasBuddy onboarding प्रक्रिया के माध्यम से साझा करें।
                    </p>
                  </div>

                  {/* Printable Formal Offline Fields */}
                  <div className="space-y-6 pt-2">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest border-b border-gray-200 pb-2 print:border-black print:text-black">
                      OFFLINE VERIFICATION &amp; SIGNATURE FIELDS / भौतिक हस्ताक्षर प्रपत्र
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 text-sm">
                      
                      {/* Field 1: Full Name */}
                      <div className="border-b border-gray-300 pb-2 print:border-black">
                        <label className="block text-xs font-semibold text-gray-500 mb-1" lang="hi">
                          1. Buddy का पूरा नाम (Full Name):
                        </label>
                        <div className="h-6 text-gray-300 font-mono italic text-xs flex items-end">
                          ____________________________________________________
                        </div>
                      </div>

                      {/* Field 2: Aadhaar / PAN */}
                      <div className="border-b border-gray-300 pb-2 print:border-black">
                        <label className="block text-xs font-semibold text-gray-500 mb-1" lang="hi">
                          2. आधार के अंतिम 4 अंक / PAN नंबर:
                        </label>
                        <div className="h-6 text-gray-300 font-mono italic text-xs flex items-end">
                          ____________________________________________________
                        </div>
                      </div>

                      {/* Field 3: Bank Account / UPI */}
                      <div className="border-b border-gray-300 pb-2 print:border-black">
                        <label className="block text-xs font-semibold text-gray-500 mb-1" lang="hi">
                          3. बैंक खाता संख्या / UPI ID (पे-आउट हेतु):
                        </label>
                        <div className="h-6 text-gray-300 font-mono italic text-xs flex items-end">
                          ____________________________________________________
                        </div>
                      </div>

                      {/* Field 4: IFSC / Bank Name */}
                      <div className="border-b border-gray-300 pb-2 print:border-black">
                        <label className="block text-xs font-semibold text-gray-500 mb-1" lang="hi">
                          4. IFSC कोड / बैंक शाखा का नाम:
                        </label>
                        <div className="h-6 text-gray-300 font-mono italic text-xs flex items-end">
                          ____________________________________________________
                        </div>
                      </div>

                      {/* Field 5: Signature */}
                      <div className="border-b border-gray-300 pb-2 print:border-black">
                        <label className="block text-xs font-semibold text-gray-500 mb-1" lang="hi">
                          5. बडी के हस्ताक्षर (Buddy Signature):
                        </label>
                        <div className="h-10 text-gray-300 font-mono italic text-xs flex items-end">
                          ____________________________________________________
                        </div>
                      </div>

                      {/* Field 6: Date & Place */}
                      <div className="border-b border-gray-300 pb-2 print:border-black">
                        <label className="block text-xs font-semibold text-gray-500 mb-1" lang="hi">
                          6. दिनांक एवं स्थान (Date &amp; Place):
                        </label>
                        <div className="h-10 text-gray-700 font-medium text-xs flex items-end justify-between">
                          <span>दिनांक: ____________________</span>
                          <span className="font-bold">स्थान: जयपुर (Jaipur)</span>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Print Footer Notice */}
                  <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-500 print:text-black">
                    <p>
                      BindaasBuddy Platform &bull; Companion &amp; Activity Partner Marketplace &bull; Jaipur, Rajasthan, India
                    </p>
                  </div>

                </div>
              </section>

            </div>

          </div>
        </Container>
      </main>

      {/* Sticky Bottom Footer (Hidden on print) */}
      <Footer />
    </div>
  );
}
