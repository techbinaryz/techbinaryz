"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BadgeAlert,
  ChevronRight,
  Code2,
  Globe,
  Layers,
  Palette,
  Settings2,
  ShieldCheck,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useServices, type Service, type ServiceCategory } from "@/api/service/services.query";

// Fallback presentation when a service has no image/icon URL
const CATEGORY_ICONS: Record<ServiceCategory, LucideIcon> = {
  web_development: Globe,
  mobile_development: Smartphone,
  cloud_services: Layers,
  consulting: Settings2,
  design: Palette,
  custom_software: Code2,
  maintainance: ShieldCheck,
  other: Wrench,
};

const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  web_development: "Web Solutions",
  mobile_development: "Mobile Apps",
  cloud_services: "Cloud Services",
  consulting: "Consulting",
  design: "Design",
  custom_software: "Custom Software",
  maintainance: "Maintenance & Support",
  other: "Services",
};

function isImageUrl(value?: string): boolean {
  if (!value) return false;
  return /^(https?:\/\/|\/)/.test(value);
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const category = (service.category ?? "other") as ServiceCategory;
  const FallbackIcon = CATEGORY_ICONS[category] ?? Wrench;
  const overlayLabel = CATEGORY_LABELS[category] ?? "Services";
  const coverImage = isImageUrl(service.icon)
    ? service.icon
    : `https://picsum.photos/1000/800?grayscale&random=${50 + index}`;

  return (
    <Card key={service._id} className="w-full p-0 bg-white/5 border-0 rounded-2xl">
      <CardContent className="flex flex-col gap-5 p-0">
        <div className="relative h-48 w-full overflow-hidden rounded-t-2xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={coverImage}
            alt={service.name}
            width={1000}
            height={800}
            className="h-full w-full object-cover"
          />
          {/* Badge overlay */}
          <Badge className="absolute top-4 left-5 backdrop-blur-sm bg-black/40 text-white px-4 py-2 w-fit border-0">
            <BadgeAlert />
            {overlayLabel}
          </Badge>
        </div>

        <div className="flex flex-col gap-4 p-6 pt-0">
          <div className="bg-secondary-brand rounded-lg w-fit">
            {isImageUrl(service.icon) ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={service.icon}
                alt=""
                className="m-2 h-4 w-4 object-contain"
              />
            ) : (
              <FallbackIcon className="w-4 h-4 m-2 text-white" />
            )}
          </div>
          <h3 className="text-base-brand font-semibold">{service.name}</h3>

          <p className="text-base-foreground text-sm leading-relaxed line-clamp-2">
            {service.short_description ?? service.description}
          </p>
          <a href="/products">
            <Button className="w-full bg-secondary-brand hover:bg-tertiary/90 text-white cursor-pointer">
              Learn More
              <ChevronRight />
            </Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}

function ServiceSkeletonGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {[0, 1, 2].map((n) => (
        <div
          key={n}
          className="rounded-2xl overflow-hidden bg-white/5 animate-pulse"
        >
          <div className="h-48 w-full bg-white/10" />
          <div className="p-6 flex flex-col gap-4">
            <div className="h-8 w-8 rounded-lg bg-white/10" />
            <div className="h-5 w-2/3 rounded bg-white/10" />
            <div className="h-4 w-full rounded bg-white/10" />
            <div className="h-10 w-full rounded-xl bg-white/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function WhatWeBuild() {
  const { data, isLoading, isError, error, refetch } = useServices();
  const services = data?.data ?? [];

  return (
    <section className="w-full bg-primary pt-30 pb-5 px-6">
      <div className="2xl:max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-base-brand">
            What We Build
          </h2>
          <p className="text-base-foreground mt-4 max-w-2xl mx-auto">
            We design, develop, and deliver technology that solves real business
            problems — built to scale, built to last.
          </p>
        </div>

        {/* Loading State */}
        {isLoading && <ServiceSkeletonGrid />}

        {/* Error State */}
        {isError && (
          <div className="text-center py-10">
            <p className="text-base-foreground">
              {error instanceof Error ? error.message : "Failed to load services"}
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
        {!isLoading && !isError && services.length === 0 && (
          <p className="text-center text-base-foreground py-10">
            New services are on the way. Check back soon.
          </p>
        )}

        {/* Grid */}
        {!isLoading && !isError && services.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard key={service._id} service={service} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
