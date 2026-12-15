import { Home, LayoutGrid, Users, Mail, BriefcaseBusiness, Briefcase, GraduationCap, UserSearch, Share2, LifeBuoy, Layers, UserRoundCheck, Handshake, UserRound, TrendingUp, Sparkles, PenLine, UserCog, type LucideIcon } from "lucide-react";

type subOpTypes = {
  subImgUrl?: string;
  subIcon?: LucideIcon;
  subHeading: string;
  subText?: string;
  link?: string;
};

type navDataTypes = {
  navOp: string;
  icon?: LucideIcon;
  subOp?: subOpTypes[];
  link?: string;
};

export const navData: navDataTypes[] = [
  {
    navOp: "Home",
    icon: Home,
    link: "/",
    subOp: [
      {
        subIcon: UserRound,
        subHeading: "Following",
        subText: "Updates from people you follow",
        link: "/#following",
      },
      {
        subIcon: TrendingUp,
        subHeading: "Popular",
        subText: "What the community is loving right now",
        link: "/#popular",
      },
      {
        subIcon: Sparkles,
        subHeading: "New and Noteworthy",
        subText: "Fresh picks worth your attention",
        link: "/#new-and-noteworthy",
      },
      {
        subHeading: "Product Design",
        subText: "UX, interfaces and digital products",
        link: "/#product-design",
      },
      {
        subHeading: "Web Design",
        subText: "Websites, landing pages and web apps",
        link: "/#web-design",
      },
      {
        subHeading: "Mobile",
        subText: "iOS, Android and cross-platform design",
        link: "/#mobile",
      },
    ],
  },
  {
    navOp: "Products",
    icon: LayoutGrid,
    link: "/products",
    subOp: [
      {
        subImgUrl: "/CCTP-WB-JOB.png",
        subIcon: BriefcaseBusiness,
        subHeading: "CCTP-WB Job",
        subText: "Career and job portal platform",
      },
      {
        subImgUrl: "/TechBinary.png",
        subIcon: PenLine,
        subHeading: "Writtoo",
        subText: "AI-powered writing assistant",
      },
      {
        subImgUrl: "/TechBinary.png",
        subIcon: UserCog,
        subHeading: "HRMS",
        subText: "Human resource management system",
      },
    ],
  },
  {
    navOp: "About Us",
    icon: Users,
    link: "/about-us",
    subOp: [
      {
        subIcon: Layers,
        subHeading: "Services",
        subText: "What we build and how we can help you",
        link: "/about-us/services",
      },
      {
        subIcon: LayoutGrid,
        subHeading: "Products",
        subText: "Explore our suite of AI-powered tools",
        link: "/products",
      },
      {
        subIcon: UserRoundCheck,
        subHeading: "Our Team",
        subText: "The people behind TechBinaryz",
        link: "/about-us/our-team",
      },
      {
        subIcon: Handshake,
        subHeading: "Collaborations",
        subText: "Partners and brands we work with",
        link: "/about-us/collaborations",
      },
    ],
  },
  {
    navOp: "Get Hired",
    icon: BriefcaseBusiness,
    link: "/get-hired",
    subOp: [
      {
        subIcon: Briefcase,
        subHeading: "Jobs",
        subText: "Full-time openings across all departments",
        link: "/get-hired/jobs",
      },
      {
        subIcon: GraduationCap,
        subHeading: "Internships",
        subText: "Gain real-world experience with our team",
        link: "/get-hired/internships",
      },
      {
        subIcon: UserSearch,
        subHeading: "Job Roles",
        subText: "Browse roles by function and skill set",
        link: "/get-hired/job-roles",
      },
    ],
  },
  {
    navOp: "Community",
    icon: Mail,
    link: "/community",
    subOp: [
      {
        subIcon: Mail,
        subHeading: "Contact Us",
        subText: "Reach out — we're happy to hear from you",
        link: "/contact-us",
      },
      {
        subIcon: Share2,
        subHeading: "Socials",
        subText: "Follow us and join the conversation",
        link: "/community/socials",
      },
      {
        subIcon: LifeBuoy,
        subHeading: "Help Centre",
        subText: "Guides, FAQs and support resources",
        link: "/community/help-centre",
      },
    ],
  },
];

// Navigation structure compatible with header component
export interface NavLink {
  href: string;
  label: string;
  /** Shown in the bottom tab bar on phones and tablets. */
  icon: LucideIcon;
  /** Path prefixes that mark this link as the current section. Defaults to `href`. */
  activeFor?: readonly string[];
  /** Path prefixes that never mark this link as current, even if they match `activeFor`. */
  notActiveFor?: readonly string[];
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: "/", label: "Home", icon: Home },
  { href: "/products", label: "Products", icon: LayoutGrid },
  { href: "/about-us", label: "About Us", icon: Users },
  { href: "/contact-us", label: "Contact Us", icon: Mail },
];

/** Side drawer on phones and tablets (opened from the top bar's menu button). */
export const DRAWER = {
  title: "Menu",
  description: "Navigation menu",
  more: [
    { href: "/", label: "Home", icon: Home },
    { href: "/products", label: "Products", icon: LayoutGrid },
    { href: "/about-us", label: "About Us", icon: Users },
    { href: "/contact-us", label: "Contact Us", icon: Mail },
  ],
} as const;
