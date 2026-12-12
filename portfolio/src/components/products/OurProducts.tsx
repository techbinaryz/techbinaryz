"use client";

import { Check, Code2, Globe, Layers, Palette, Settings2, ShieldCheck, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  useProjects,
  type Project,
  type ProjectCategory,
} from "@/api/service/projects.query";

// Fallback icon when a project has no image
const CATEGORY_ICONS: Record<ProjectCategory, LucideIcon> = {
  web_development: Globe,
  mobile_development: Smartphone,
  cloud_services: Layers,
  consulting: Settings2,
  design: Palette,
  custom_software: Code2,
  maintainance: ShieldCheck,
  other: Wrench,
};

function ProjectCard({ project }: { project: Project }) {
  const category = (project.category ?? "other") as ProjectCategory;
  const Icon = CATEGORY_ICONS[category] ?? Wrench;
  const typeLabel = project.client_name ? "Client Project" : "Own Product";
  const tagline = project.short_description ?? project.client_name ?? "";
  const tags = project.features?.length
    ? project.features
    : project.technologies ?? [];
  const ctaHref = project.live_url || project.github_url || "/contact-us";
  const isExternal = ctaHref.startsWith("http");

  return (
    <Card
      key={project._id}
      className="relative border-indigo-200 hover:border-indigo-400 transition-all duration-300 shadow-none bg-transparent"
    >
      {/* Type Badge */}
      <Badge className="absolute top-4 right-4 bg-tertiary text-white border-0 hover:bg-tertiary">
        {typeLabel}
      </Badge>

      <CardHeader className="gap-4">
        {/* Icon + Name */}
        <div className="flex items-center gap-2">
          {project.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image}
              alt=""
              className="w-5 h-5 object-contain shrink-0"
            />
          ) : (
            <Icon className="w-5 h-5 text-slate-700 shrink-0" />
          )}
          <CardTitle className="text-base font-semibold text-slate-700">
            {project.title}
          </CardTitle>
        </div>

        {/* Tagline */}
        {tagline && (
          <div className="min-h-5.5rem">
            <span className="text-xl font-bold text-slate-800 leading-snug">
              {tagline}
            </span>
          </div>
        )}
      </CardHeader>

      <CardContent className="flex-1">
        <CardDescription className="text-slate-500 text-sm leading-relaxed line-clamp-5">
          {project.description}
        </CardDescription>
      </CardContent>

      <CardFooter className="flex-col items-stretch gap-6 pt-0">
        {/* CTA Button */}
        <Button
          asChild
          className="w-full rounded-xl font-medium text-sm bg-tertiary text-white hover:bg-[#c0fdfb] hover:text-primary-brand transition-all duration-300"
        >
          {isExternal ? (
            <a href={ctaHref} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          ) : (
            <Link href={ctaHref}>Learn More</Link>
          )}
        </Button>

        {/* Feature Tags */}
        {tags.length > 0 && (
          <ul className="space-y-3">
            {tags.slice(0, 4).map((tag) => (
              <li
                key={tag}
                className="flex items-center gap-2 text-slate-600 text-sm"
              >
                <Check size={15} className="text-indigo-500 shrink-0" />
                <span>{tag}</span>
              </li>
            ))}
          </ul>
        )}
      </CardFooter>
    </Card>
  );
}

function ProjectSkeletonGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
      {[0, 1, 2, 3].map((n) => (
        <div key={n} className="animate-pulse space-y-4">
          <div className="h-6 w-1/2 rounded bg-indigo-200/60" />
          <div className="h-6 w-5/6 rounded bg-indigo-200/40" />
          <div className="h-16 w-full rounded bg-indigo-200/30" />
          <div className="h-10 w-full rounded-xl bg-indigo-200/40" />
        </div>
      ))}
    </div>
  );
}

export default function OurProducts() {
  const { data, isLoading, isError, error, refetch } = useProjects();
  const projects = data?.data ?? [];

  return (
    <section className="bg-pop-brand flex items-center justify-center px-6 py-20">
      <div className="w-full 2xl:max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl text-base-brand font-bold leading-tight">
            What We&apos;ve Built
          </h1>
          <p className="text-base-foreground mt-4 max-w-xl mx-auto">
            From our own flagship platforms to solutions delivered for real
            clients — here&apos;s a look at what TechBinaryz ships.
          </p>
        </div>

        {/* Loading State */}
        {isLoading && <ProjectSkeletonGrid />}

        {/* Error State */}
        {isError && (
          <div className="text-center py-8">
            <p className="text-base-foreground">
              {error instanceof Error ? error.message : "Failed to load projects"}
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
        {!isLoading && !isError && projects.length === 0 && (
          <p className="text-center text-base-foreground py-8">
            New work is on the way. Check back soon to see what we&apos;ve
            shipped.
          </p>
        )}

        {/* Project Cards */}
        {!isLoading && !isError && projects.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
