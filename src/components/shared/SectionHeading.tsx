import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  actionHref?: string;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  actionText,
  actionHref,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col sm:flex-row sm:items-end justify-between mb-6 md:mb-8 gap-3", className)}>
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-1 text-sm sm:text-base text-gray-500 font-normal">
            {subtitle}
          </p>
        )}
      </div>

      {actionText && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center text-sm font-semibold text-gray-800 hover:text-orange-600 transition-colors group self-start sm:self-auto py-1"
        >
          <span>{actionText}</span>
          <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1 text-gray-700 group-hover:text-orange-600" />
        </Link>
      )}
    </div>
  );
}

