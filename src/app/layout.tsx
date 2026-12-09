import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BindaasBuddy | Discover People, Activities & Experiences Around Your City",
  description:
    "Discover exciting local experiences, meet new buddies, and explore your city with BindaasBuddy.",
  keywords: [
    "companion marketplace",
    "activity partner",
    "Jaipur activities",
    "explore city",
    "meet new people",
    "local experiences",
    "Bindaas Buddy",
  ],
  authors: [{ name: "BindaasBuddy" }],
  openGraph: {
    title: "BindaasBuddy | Discover People, Activities & Experiences Around Your City",
    description:
      "Discover exciting local experiences, meet new buddies, and explore your city with BindaasBuddy.",
    type: "website",
    locale: "en_IN",
    siteName: "BindaasBuddy",
  },
  twitter: {
    card: "summary_large_image",
    title: "BindaasBuddy | Discover People, Activities & Experiences Around Your City",
    description:
      "Discover exciting local experiences, meet new buddies, and explore your city with BindaasBuddy.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col font-sans bg-[#FAF8F5] text-gray-900 selection:bg-orange-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
