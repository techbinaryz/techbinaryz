"use client";

import { BentoGrid, BentoCard } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";
import { useRules, type RuleCategory } from "@/api/service/rules.query";
import {
  Box,
  FileCheck2,
  Layers,
  Lock,
  Rocket,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

// Icon mapping based on category
const iconMap: Record<RuleCategory, LucideIcon> = {
  security: ShieldCheck,
  general: Layers,
  user_conduct: FileCheck2,
  privacy: Lock,
  content: Rocket,
  other: Box,
};

// Grid positions for the bento layout; extra rules cycle back through them
const GRID_POSITIONS = [
  "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
  "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
  "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
  "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
  "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
];

function BentoSkeletonGrid() {
  return (
    <BentoGrid className="text-left w-full mx-auto max-w-5xl lg:grid-rows-3">
      {[0, 1, 2, 3, 4].map((n) => (
        <div
          key={n}
          className={`animate-pulse rounded-xl bg-primary-foreground/60 ${GRID_POSITIONS[n % GRID_POSITIONS.length]}`}
        />
      ))}
    </BentoGrid>
  );
}

export default function Principal() {
  const { data, isLoading, isError, error, refetch } = useRules();
  const rules = data?.data ?? [];

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-16 w-full bg-fine-check">
      <div className="2xl:max-w-7xl mx-auto text-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl text-base-brand font-bold leading-tight mb-3">
          Core Principles
        </h1>

        <p className="text-base-foreground text-sm sm:text-base max-w-2xl mx-auto mb-10">
          We build systems. Not demos. Every principle here is reflected in how
          we operate, what we sign, and what we ship.
        </p>

        {/* Loading State */}
        {isLoading && <BentoSkeletonGrid />}

        {/* Error State */}
        {isError && (
          <div className="py-10">
            <p className="text-base-foreground">
              {error instanceof Error ? error.message : "Failed to load principles"}
            </p>
            <Button
              variant="outline"
              className="mt-4 cursor-pointer"
              onClick={() => refetch()}
            >
              Retry
            </Button>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !isError && rules.length === 0 && (
          <p className="text-base-foreground py-10">
            Our principles are being written. Check back soon.
          </p>
        )}

        {/* Rules Bento Grid */}
        {!isLoading && !isError && rules.length > 0 && (
          <BentoGrid className="text-left w-full mx-auto max-w-5xl lg:grid-rows-3">
            {rules.map((rule, index) => {
              const category = (rule.category ?? "other") as RuleCategory;
              const Icon = iconMap[category] ?? Box;
              const className =
                GRID_POSITIONS[index % GRID_POSITIONS.length];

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
            })}
          </BentoGrid>
        )}
      </div>
    </section>
  );
}
