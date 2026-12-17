import { useVideoPlayer, VideoPlayer, VideoPlayerTime, VideoPlayerVideo, VideoPlayerVolume } from "@/components/ui/video-player";
import { cn } from "cn";
import { useRef } from "react";

const ProgressLine = () => {
    const { currentTime, duration, started } = useVideoPlayer();
    const progress = duration ? (currentTime / duration) * 100 : 0;

    return (
        <>
            {started && (
                <VideoPlayerTime
                    format="remaining"
                    className="bg-white/80 text-gray-800 pointer-events-none absolute top-3 right-3 rounded-md px-1.5 py-0.5 text-xs backdrop-blur"
                />
            )}
            <div className="bg-black/20 pointer-events-none absolute inset-x-0 bottom-0 h-1.5 overflow-hidden rounded-b-[inherit]">
                <div className="bg-white h-full" style={{ width: `${progress}%` }} />
            </div>
        </>
    );
};

const VolumeCorner = () => {
    const { playing } = useVideoPlayer();

    return (
        <VideoPlayerVolume
            buttonProps={{ className: "rounded-full text-gray-800" }}
            className={cn(
                "bg-white/80 absolute top-3 left-3 rounded-full backdrop-blur transition-opacity duration-300",
                playing &&
                "opacity-0 group-hover/video-player:opacity-100 group-data-idle/video-player:opacity-0 focus-within:opacity-100"
            )}
        />
    );
};

export default function ServiceVideo({ src }: { src: string }) {
    const wrapperRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = wrapperRef.current;
        if (!el) return;
        const { left, top, width, height } = el.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;  // -0.5 to 0.5
        const y = (e.clientY - top) / height - 0.5;
        el.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) scale(1.02)`;
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const el = wrapperRef.current;
        if (el) {
            el.style.transform = "perspective(600px) rotateY(0deg) rotateX(0deg) scale(1)";
        }
        const video = (e.currentTarget as HTMLElement).querySelector("video");
        video?.pause();
    };

    return (
        <div
            ref={wrapperRef}
            className="w-full rounded-xl"
            style={{ transition: "transform 0.4s ease", transformStyle: "preserve-3d" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <VideoPlayer
                className="bg-muted aspect-video w-full max-w-full rounded-xl"
                onPointerEnter={(e) => {
                    const video = (e.currentTarget as HTMLElement).querySelector("video");
                    video?.play().catch(() => undefined);
                }}
            >
                <VideoPlayerVideo src={src} lazy={false} />
                <ProgressLine />
                <VolumeCorner />
            </VideoPlayer>
        </div>
    );
}