import * as z from "zod";
import type { PricingType, ServiceCategory } from "@/api/services/services.query";

export const SERVICE_CATEGORIES = [
    "web_development",
    "mobile_development",
    "cloud_services",
    "consulting",
    "design",
    "custom_software",
    "maintainance",
    "other",
] as const satisfies readonly ServiceCategory[];

export const PRICING_TYPES = [
    "fixed",
    "hourly",
    "monthly",
    "custom",
    "contact",
] as const satisfies readonly PricingType[];

export const serviceSchema = z.object({
    name: z.string().min(2, "Service name must be at least 2 characters"),
    category: z.enum(SERVICE_CATEGORIES, { message: "Category is required" }),
    pricing_type: z.enum(PRICING_TYPES, { message: "Pricing type is required" }),
    starting_price: z.number().min(0, "Starting price cannot be negative").optional(),
    currency: z.string().max(8, "Currency must be at most 8 characters").optional(),
    duration_estimate: z.string().max(100).optional(),
    description: z.string().min(10, "Description must be at least 10 characters"),
});

export type ServiceFormData = z.infer<typeof serviceSchema>;

export const formatEnumValue = (value?: string) =>
    value ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : value;

export const formatTimestamp = (value?: string): string =>
    value
        ? new Date(value).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
        : "";
