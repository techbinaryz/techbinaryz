"use client";

import { Badge } from "../../ui/badge";
import FeatureCard from "./components/FeatureCard";
import { RevenueCard } from "./components/RevenueCard";


export default function SolutionShip() {
  return (
    <section className="bg-primary-foreground px-6 py-20 md:py-28">
      <div className="xl:max-w-6xl mx-auto">

        {/* Top badges */}
        <div className="flex items-center gap-3 mb-8">
          <Badge className="rounded-full bg-emerald-200 text-gray-800 border-0 font-semibold tracking-wide text-xs px-3.5 py-3">
            INVESTMENTS
          </Badge>
          <Badge className="rounded-full bg-purple-100 text-gray-800 border-0 font-semibold tracking-wide text-xs px-3.5 py-3">
            EXCLUSIVE
          </Badge>
        </div>

        {/* Title row */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-14">
          <h2 className="text-4xl md:text-5xl   max-w-xs">
            Data-driven property
            <em className="font-normal not-italic ml-3" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
              insights
            </em>
          </h2>
          <p className="text-[14px] text-gray-500  max-w-md">
            Our platform leverages smart analytics and market trends to help
            you find high-potential investments. We combine real-time data with
            intuitive visual dashboards so you can pinpoint properties poised
            for growth.
          </p>
        </div>

        {/* Main card */}
        <div className="rounded-3xl bg-white border border-black/6 shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 p-3 gap-8 ">

            {/* Left — feature list */}
            <div className="flex flex-col gap-6 py-10">
              <FeatureCard />
            </div>

            {/* Right — chart widget */}
            <div className="flex items-center justify-center p-8 md:p-10 bg-linear-to-br from-purple-100 via-pink-50 to-blue-100 min-h-72 rounded-2xl m-2 md:-ml-6">
              <RevenueCard />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
