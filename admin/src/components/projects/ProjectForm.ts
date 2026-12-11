import * as z from "zod";
import type { ProjectCategory, ProjectStatus } from "@/api/projects/projects.query";

export const PROJECT_STATUSES = [
    "planning",
    "in_progress",
    "completed",
    "on_hold",
    "cancelled",
] as const satisfies readonly ProjectStatus[];

export const PROJECT_CATEGORIES = [
    "web_development",
    "mobile_development",
    "cloud_services",
    "consulting",
    "design",
    "custom_software",
    "maintainance",
    "other",
] as const satisfies readonly ProjectCategory[];

export const projectSchema = z.object({
    title: z.string().min(2, "Project name must be at least 2 characters"),
    client_name: z.string().min(2, "Client name must be at least 2 characters"),
    status: z.enum(PROJECT_STATUSES, { message: "Status is required" }),
    category: z.enum(PROJECT_CATEGORIES, { message: "Category is required" }),
    start_date: z.string().min(1, "Start date is required"),
    short_description: z.string().max(150, "Sub topic must be at most 150 characters").optional(),
    features: z.string().optional(),
    description: z.string().min(10, "Description must be at least 10 characters"),
});

export type ProjectFormData = z.infer<typeof projectSchema>;

/** Split free-text features (one per line, comma or newline separated) into an array */
export const parseFeatures = (text?: string): string[] =>
    text ? text.split(/[\n,]/).map((f) => f.trim()).filter(Boolean) : [];

/** Join stored features back into textarea text (one per line) */
export const featuresToText = (features?: string[]): string =>
    features?.length ? features.join("\n") : "";

export const formatEnumValue = (value?: string) =>
    value ? value.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) : value;
