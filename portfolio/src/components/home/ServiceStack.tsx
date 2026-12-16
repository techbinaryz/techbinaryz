"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { servicesData } from "@/data/Home.data";
import { ChevronRight } from "lucide-react";

export default function ServiceStack() {
  const [email, setEmail] = useState("");

  return (
    <section className="relative w-full bg-primary-foreground py-30 px-6 overflow-hidde">
      <div className="xl:max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">

        {/* Left: heading + stat + CTAs */}
        <div className="max-w-lg">
          <h2 className="text-4xl md:text-5xl font-semibold">
            {servicesData.heading}
          </h2>

          <p className="text-base-foreground/70 mt-6 text-md">
            {servicesData.subheading}{" "}
            <span className="font-semibold text-base-foreground">
              343 portfolios are listed so far.
            </span>
          </p>

          <div className="mt-8 flex items-center gap-4 flex-wrap">
            <Button
              asChild
              size="lg"
              className="bg-base-brand text-white hover:bg-base-brand/90 rounded-full p-6 font-semibold gap-2 md:min-w-60"
            >
              <Link href={servicesData.ctaHref}>
                {servicesData.cta}
                <ChevronRight className="size-4" />
              </Link>
            </Button>

            <Button asChild className="text-base-foreground/70 hover:text-base-foreground font-medium hover:underline underline-offset-6">
              <Link href="/services">See how it works</Link>
            </Button>
          </div>
        </div>

        {/* Right: newsletter card */}
        <div className="w-full md:w-auto md:min-w-110 bg-base-foreground/5 border border-base-foreground/10 rounded-2xl p-6 self-end">
          <p className="font-semibold text-base-foreground text-lg">New portfolios in your inbox</p>
          <p className="text-base-foreground/60 text- mt-1">A short email when new work goes live. No spam.</p>
          <div className="mt-4 flex items-center gap-2">
            <Input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 rounded-full bg-white border-base-foreground/15 text-sm"
            />
            <Button className="rounded-full bg-base-brand text-white hover:bg-base-brand/90 px-5 text-sm font-semibold shrink-0">
              Subscribe
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
