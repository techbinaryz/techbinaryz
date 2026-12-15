import { BarChart2, BookOpen, Briefcase, Calendar, Users } from "lucide-react";

export const productsData = {
    heading: "What We've Built",
    subheading:
        "From our own flagship platforms to solutions delivered for real clients — here's a look at what TechBinaryz ships.",
    products: [
        {
            id: "writto",
            name: "Writto",
            tagline: "Blog Writing Platform with Discussion Rooms",
            description:
                "A full-featured blogging platform where writers publish long-form content and engage readers through live discussion rooms. Built for communities that want more than just comments.",
            type: "Own Product",
            icon: BookOpen,
            tags: ["Platform", "Blogging", "Community", "Real-time"],
            highlighted: true,
        },
        {
            id: "cctp-wb-job",
            name: "CCTP-WB-Job",
            tagline: "Official Website & Admin Panel",
            description:
                "End-to-end web solution for CCTP-WB — a public-facing job portal paired with a full admin panel for managing listings, applications, and user data.",
            type: "Client",
            icon: Briefcase,
            tags: ["Web App", "Admin Panel", "Job Portal", "Government"],
            highlighted: false,
        },
        {
            id: "hrms",
            name: "HRMS",
            tagline: "Human Resource Management System",
            description:
                "Internal HR management system covering employee records, attendance, leave management, and organisational workflows — built for operational efficiency.",
            type: "Internal Tool",
            icon: Users,
            tags: ["HR", "Internal", "Management", "Workflows"],
            highlighted: false,
        },
        {
            id: "sptm",
            name: "SPTM",
            tagline: "Scheduler Personal Time Manager",
            description:
                "A scheduling and time management tool built to organise, track, and optimise package delivery timelines and resource allocation.",
            type: "Own Product",
            icon: Calendar,
            tags: ["Package", "Scheduling", "Time Management", "Logistics"],
            highlighted: false,
        },
    ],
};

export const featuresData = [
    {
        number: "01",
        title: "Market Analytics",
        description:
            "Analyze neighborhood trends, price histories, and economic indicators to identify areas with rising property values. Track economic shifts to pinpoint high-growth zones before the competition.",
        highlight: false,
        icon: null,
    },
    {
        number: "02",
        title: "Predictive Insights",
        description:
            "Use AI-driven forecasting to spot properties that match your growth goals and investment criteria. Leverage AI-driven modeling to identify off-market gems and assets aligned with your long-term capital goals.",
        highlight: true,
        icon: BarChart2,
    },
    {
        number: "03",
        title: "Actionable Recommendations",
        description:
            "Receive clear, data-backed suggestions on properties likely to deliver strong capital gains. Access data-backed investment roadmaps designed to maximize your portfolio's appreciation and yield.",
        highlight: false,
        icon: null,
    },
];

export const feedbackData = {
    title: "What Our Customers Say",
    reviews: [
        {
            name: "Alex Johnson",
            role: "CTO at StartupX",
            content: "This starter kit saved us literally months of development time. The abstractions are perfect.",
            rating: 5,
        },
        {
            name: "Maria Garcia",
            role: "Freelance Developer",
            content: "I use this as the base for all my client projects now. It's incredibly robust and well documented.",
            rating: 5,
        },
        {
            name: "Sam Lee",
            role: "Product Manager",
            content: "Even as a non-engineer, the visual builder allowed me to prototype our core AI feature in an afternoon.",
            rating: 4,
        }
    ]
};