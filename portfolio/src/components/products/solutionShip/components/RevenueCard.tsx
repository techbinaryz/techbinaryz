import { TrendingUp } from "lucide-react";

const chartBars = [
    { day: "Mon", height: 45, active: false },
    { day: "Tue", height: 60, active: false },
    { day: "Wed", height: 50, active: false },
    { day: "Thu", height: 70, active: false },
    { day: "Fri", height: 90, active: true },
    { day: "Sat", height: 55, active: false },
    { day: "Sun", height: 48, active: false },
];

export default function RevenueCard() {
    return (
        <div className="rounded-2xl bg-white shadow-sm border border-black/6 p-5 w-full max-w-md">
            {/* Header */}
            <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted-foreground font-medium">Revenue</span>
                <span className="text-muted-foreground text-lg leading-none">···</span>
            </div>

            {/* Amount */}
            <p className="text-3xl font-bold text-foreground tracking-tight mt-2">$96,437</p>

            {/* Growth badge */}
            <div className="flex items-center gap-2 mt-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <TrendingUp className="size-3" />
                    18.4%
                </span>
                <span className="text-xs text-muted-foreground">vs last week</span>
            </div>

            {/* Bar chart */}
            <div className="mt-5 flex items-end justify-between gap-1.5 h-20 relative">
                {/* Dashed trend line SVG overlay */}
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    preserveAspectRatio="none"
                    viewBox="0 0 280 80"
                >
                    <path
                        d="M 10 55 C 50 45, 80 60, 110 50 S 170 35, 210 45 S 260 55, 275 50"
                        fill="none"
                        stroke="#f87171"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                        opacity="0.7"
                    />
                </svg>

                {chartBars.map((bar) => (
                    <div key={bar.day} className="flex flex-col items-center gap-1 flex-1 z-10">
                        <div
                            className="w-full rounded-t-md rounded-b-sm transition-all"
                            style={{
                                height: `${bar.height}%`,
                                background: bar.active
                                    ? "#4f46e5"
                                    : "rgba(99,102,241,0.18)",
                            }}
                        />
                        <span
                            className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${bar.active
                                ? "bg-indigo-600 text-white"
                                : "text-muted-foreground"
                                }`}
                        >
                            {bar.day}
                        </span>
                    </div>
                ))}
            </div>

            {/* Active bar label */}
            <div className="mt-2 flex justify-center">
                <span className="text-[10px] text-indigo-500 font-semibold bg-indigo-50 px-2 py-0.5 rounded-full">
                    +20% this week
                </span>
            </div>
        </div>
    );
}