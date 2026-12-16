import { Code2, Globe, Layers, Smartphone, Wrench } from "lucide-react";

// ─── Transform (Hero) ────────────────────────────────────────────────────────
export const transformData = {
  badge: "End-to-End Technology Solutions",
  heading: "We Build the Technology Your Business Runs On",
  subheading:
    "From custom software and web platforms to mobile apps and our own flagship product — TechBinaryz turns your vision into production-ready solutions.",
  primaryAction: { label: "Explore Our Products", href: "/products" },
  secondaryAction: { label: "Watch Overview" },
  trustedLabel: "Trusted by businesses across industries including...",
};

// ─── Key Benefits ─────────────────────────────────────────────────────────────
export const keyData = {
  heading: "Why Teams Choose TechBinaryz",
  subheading:
    "We don't just write code. We own the outcome — from the first requirement to the final deployment.",
  cards: [
    {
      title: "Production-Ready from Day One",
      description:
        "Every solution we deliver is built for real-world load, security, and maintainability — not just demos.",
      image: "/HomeImg/bn-1.svg",
      alt: "Production ready",
      cta: null,
    },
    {
      title: "Full-Cycle Delivery",
      description:
        "Design, development, QA, deployment, and support — one team, one responsibility, no handoff chaos.",
      image: "/HomeImg/bn-2.svg",
      alt: "Full cycle",
      cta: null,
    },
    {
      title: "Start Your Project Today",
      description:
        "Tell us what you need. We'll scope it, estimate it, and get moving — no lengthy procurement process.",
      image: "/HomeImg/bn-3.svg",
      alt: "Start project",
      cta: "Get in Touch",
      ctaHref: "/contact-us",
    },
  ],
};

// ─── Tools / Services Showcase ────────────────────────────────────────────────
export const servicesData = {
  heading: "The Full Stack of Our Services are Listed",
  subheading:
    "Whether you need an end-to-end platform, we have the capability to deliver it.",
  badges: [
    { icon: Globe, label: "Web Platforms" },
    { icon: Smartphone, label: "Mobile Apps" },
    { icon: Code2, label: "Custom Software" },
    { icon: Layers, label: "Our Product" },
    { icon: Wrench, label: "Maintenance" },
  ],
  bottomHeading: "The fastest way to ship your next product",
  // bottomSubheading:
  //   "We handle architecture, development, and delivery so your team can stay focused on the business.",
  stat: "343 portfolios are listed so far.",
  cta: "Submit the query",
  ctaHref: "/contact-us",
};

// ─── Footer ───────────────────────────────────────────────────────────────────
export const footerData = {
  description:
    "TechBinaryz builds custom software, web platforms, and mobile applications — and ships its own flagship product. We turn technical requirements into production-ready solutions.",
  copyright: "© 2026 TechBinaryz. All Rights Reserved.",
  socials: {
    linkedin: "https://linkedin.com/in/maintbf",
    twitter: "https://x.com",
    github: "https://github.com",
    facebook: "https://facebook.com",
  },
  columns: [
    {
      heading: "Services",
      links: [
        { label: "Web Development", href: "/products" },
        { label: "Mobile Apps", href: "/products" },
        { label: "Custom Software", href: "/products" },
        { label: "Our Product", href: "/products" },
        { label: "Consulting", href: "/contact-us" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About Us", href: "/about-us" },
        { label: "Contact Us", href: "/contact-us" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms-and-conditions" },
      ],
    },
    {
      heading: "Account",
      links: [
        { label: "Login", href: "/sign-in" },
        { label: "Sign Up", href: "/sign-in" },
        { label: "Support", href: "/contact-us" },
      ],
    },
  ],
};
