import { featuresData } from "@/data/Products.data";

export default function FeatureCard() {
    return (
        <>
            {featuresData.map((f) => {
                const Icon = f.icon;
                return f.highlight ? (
                    <div
                        key={f.title}
                        className="rounded-2xl bg-zinc-800 text-white p-5 md:min-w-130"
                    >
                        <div className="flex items-center gap-3 mb-7">
                            {Icon && (
                                <span className="flex items-center justify-center size-12 bg-zinc-700 rounded-2xl shrink-0">
                                    <Icon className="size-6 text-zinc-300" />
                                </span>
                            )}
                            <span className="text-xl font-medium text-white leading-tight">{f.title}</span>
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed">
                            {f.description}
                        </p>
                    </div>
                ) : (
                    <div key={f.title}>
                        <div className="flex items-center gap-2.5 mb-5 mx-8">
                            <span className="text-md font-semibold text-gray-500 tabular-nums">
                                {f.number}
                            </span>
                            <h3 className="text-md font-medium text-foreground">
                                {f.title}
                            </h3>
                        </div>
                        <p className="text-xs text-zinc-500 leading-normal  mx-8">
                            {f.description}
                        </p>
                    </div>
                );
            })}
        </>
    )
}
