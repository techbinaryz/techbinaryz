// Static copy only; section content comes from the rules API

// ─── Prompt (Hero section at top of About Us) ────────────────────────────────
// Sourced from: TermsAndConditions section 1 — "Our Services"
export const promptData = {
  heading: "Beyond the Brief.",
  subheading:
    "We provide software development, web and application development, technology solutions, software platforms, IT services, maintenance, support, and consulting — and we ship our own product alongside every client we work with.",
  primaryAction: { label: "Explore Our Services", href: "/products" },
  secondaryAction: { label: "Watch Overview" },
  trustedLabel: "Trusted by businesses across industries including...",
};

// ─── Creator (Company identity section) ──────────────────────────────────────
// Sourced from: TermsAndConditions section 5.2 — Custom Software & Deliverables
export const creatorData = {
  heading: "The Team",
  subheading:
    "We build software, platforms, and systems — not just prototypes. Every solution we deliver is scoped, engineered, and shipped with the same rigour we apply to our own product.",
  quote:
    '"Unless the agreement says otherwise, we own the craft. Our frameworks, our methods, our know-how — earned across every project we\'ve shipped."',
  techStack: [
    { src: "https://cdn.simpleicons.org/react", alt: "React" },
    { src: "https://cdn.simpleicons.org/typescript", alt: "TypeScript" },
        { src: "https://cdn.simpleicons.org/nextdotjs", alt: "Next.js" },

    { src: "https://cdn.simpleicons.org/nodedotjs", alt: "Node.js" },
    { src: "https://cdn.simpleicons.org/docker", alt: "Docker" },
  ],
};

// ─── Impact (Metrics / trust section) ────────────────────────────────────────
// Sourced from: TermsAndConditions section 9 — Service Availability + section 10 — Updates & Support
export const impactData = {
  heading: "The Commitment",
  subheading:
    "We make reasonable efforts to maintain availability and functionality across every solution.",
  stats: [
    { label: "Projects Delivered", value: "50+" },
    { label: "Services Offered", value: "6+" },
    { label: "Support & Maintenance", value: "Ongoing" },
    { label: "The Governing Law", value: "India" },
  ],
};

// ─── Problem (What we solve + Mission) ────────────────────────────────────────
// Sourced from: TermsAndConditions section 1 — Our Services + section 3 — Customer Responsibilities
export const problemData = {
  problemHeading: "The Problem",
  problemParagraphs: [
    "Businesses spend too much time managing vendors, patching together off-the-shelf tools, and dealing with software that was never designed for their actual workflows.",
    "Timelines slip because requirements were misunderstood. Budgets inflate because infrastructure wasn't planned. Teams inherit systems they can't maintain.",
  ],
  missionHeading: "The Mission",
  missionParagraph:
    "TechBinaryz provides end-to-end technology solutions — from initial scoping through to deployment and ongoing support — so businesses can focus on what they actually do, not on managing broken software.",
};
