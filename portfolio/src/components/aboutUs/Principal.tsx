"use client";

import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { pillarsData } from "@/data/About-Us.data";
import { useRules } from "@/api/service/rules.query";
import {
  ShieldCheck,
  Layers,
  FileCheck2,
  Lock,
  Rocket,
  Box,
} from "lucide-react";

// Icon mapping based on category
const iconMap: Record<string, React.ComponentType> = {
  security: ShieldCheck,
  general: Layers,
  user_conduct: FileCheck2,
  privacy: Lock,
  content: Rocket,
  other: Box,
};

// Grid position mapping (you can customize this based on display_order)
const gridClassMap: Record<number, string> = {
  0: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
  1: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
  2: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
  3: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
  4: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
};

export default function Principal() {
  const { data: rulesResponse, isLoading, isError } = useRules();

  const rules = rulesResponse?.data || [];
  // Only use static data when loading or error, not when rules are empty
  // This allows newly created rules to appear
  const shouldUseStaticData = isLoading || isError;

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-16 w-full bg-fine-check">
      <div className="2xl:max-w-7xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl text-base-brand font-bold leading-tight mb-3">
          {pillarsData.heading}
        </h1>

        <p className="text-base-foreground text-sm sm:text-base max-w-2xl mx-auto mb-10">
          {pillarsData.subheading}
        </p>

        <BentoGrid className="text-left w-full mx-auto max-w-5xl lg:grid-rows-3">
          {shouldUseStaticData ? (
            // Show static data while loading or on error
            pillarsData.features.map((feature, id) => (
              <BentoCard
                key={id}
                name={feature.title}
                description={feature.description}
                Icon={feature.icon}
                className={feature.className}
                cta={feature.cta}
                href="#"
              />
            ))
          ) : rules.length === 0 ? (
            // Show static data as fallback when no rules exist
            pillarsData.features.map((feature, id) => (
              <BentoCard
                key={id}
                name={feature.title}
                description={feature.description}
                Icon={feature.icon}
                className={feature.className}
                cta={feature.cta}
                href="#"
              />
            ))
          ) : (
            // Render dynamic data from API when rules exist
            rules
              .filter((rule) => rule.is_active)
              .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
              .map((rule, index) => {
                const Icon = iconMap[rule.category || "other"] || Box;
                const className = gridClassMap[index] || "";

                return (
                  <BentoCard
                    key={rule._id}
                    name={rule.title}
                    description={rule.description}
                    Icon={Icon}
                    className={className}
                    cta="Learn more"
                    href={`#rule-${rule._id}`}
                  />
                );
              })
          )}
        </BentoGrid>
      </div>
    </section>
  );
}
