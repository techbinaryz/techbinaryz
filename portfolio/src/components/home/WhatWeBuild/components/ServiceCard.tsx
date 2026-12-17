"use client";

import Image from "next/image";
import { type Service, type ServiceCategory } from "@/api/service/services.query";
import ServiceVideo from "./ServiceVideo";
import { Code2, Globe, Layers, LucideIcon, Palette, Settings2, ShieldCheck, Smartphone, Wrench } from "lucide-react";
import { videos } from "@/data/Video.data";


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

export default function ServiceCard({
    service,
    index,
}: {
    service: Service;
    index: number;
}) {
    const category = (service.category ?? "other") as ServiceCategory;
    const FallbackIcon = CATEGORY_ICONS[category] ?? Wrench;
    const categoryLabel = CATEGORY_LABELS[category] ?? "Services";
    const videoSrc = videos[index % videos.length].src;

    return (
        <div className="flex flex-col gap-4">
            <ServiceVideo src={videoSrc} />

            {/* Icon + name + category */}
            <div className="flex items-center gap-3">
                <div className="shrink-0 size-10 rounded-lg bg-tertiary-brand-renew flex items-center justify-center">
                    {isImageUrl(service.icon) ? (
                        <Image
                            src={service.icon!}
                            alt=""
                            width={20}
                            height={20}
                            className="size-5 object-contain"
                        />
                    ) : (
                        <FallbackIcon className="size-5 text-white" />
                    )}
                </div>
                <div className="min-w-0">
                    <p className="font-semibold text-base-brand text-sm leading-tight truncate">
                        {service.name}
                    </p>
                    <p className="text-xs text-base-foreground/50 truncate">{categoryLabel}</p>
                </div>
            </div>

            {/* Description */}
            <p className="text-sm text-base-foreground/70 leading-relaxed line-clamp-3">
                {service.short_description ?? service.description}
            </p>
        </div>
    );
}