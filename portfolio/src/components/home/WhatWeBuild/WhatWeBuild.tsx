"use client";

import { Button } from "@/components/ui/button";
import CardSkeleton from "@/components/skeleton/CardSkeleton";
import { useServices } from "@/api/service/services.query";
import ServiceCard from "./components/ServiceCard";


export default function WhatWeBuild() {
  const { data, isLoading, isError, error, refetch } = useServices();
  const services = data?.data ?? [];

  return (
    <section className="w-full bg-white py-15 px-6 border-t border-slate-200">
      <div className="xl:max-w-6xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-base-brand">
            What We Build : Nov&apos; 2026
          </h2>
          <p className="text-base-foreground/60 mt-2 text-sm">
            We design, develop, and deliver technology that solves real business problems.
          </p>
        </div>

        {isLoading && <CardSkeleton />}

        {isError && (
          <div className="py-10">
            <p className="text-base-foreground">
              {error instanceof Error ? error.message : "Failed to load services"}
            </p>
            <Button variant="outline" className="mt-4 cursor-pointer" onClick={() => refetch()}>
              Retry
            </Button>
          </div>
        )}

        {!isLoading && !isError && services.length === 0 && (
          <p className="text-base-foreground/60 py-10">
            New services are on the way. Check back soon.
          </p>
        )}

        {!isLoading && !isError && services.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <ServiceCard key={service._id} service={service} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
