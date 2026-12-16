import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  VideoPlayer,
  VideoPlayerFullscreenButton,
  VideoPlayerPipButton,
  VideoPlayerPlayButton,
  VideoPlayerSeekBar,
  VideoPlayerSkipButton,
  VideoPlayerTime,
  VideoPlayerVideo,
  VideoPlayerVolume,
} from "@/components/ui/video-player";
import { Separator } from "@/components/ui/separator";

export default function ProblemMission() {
  return (
    <section className="py-20 md:py-32 px-6 md:px-20 border-t w-full ">
      <div className="xl:max-w-7xl mx-auto space-y-16">

        {/* Top row: text left, mockup right */}
        <div className="flex flex-col md:flex-row items-center gap-12 justify-between">

          {/* Left */}
          <div className="flex-1 max-w-xl">
            <h2 className="text-2xl md:text-4xl font-semibold ">
              Add solution to your website
            </h2>

            <p className="mt-4 text-base md:text-md leading-tight text-gray-600">
              Paste the line once and every page carries the badge. Pick your website builder or framework for the exact steps and ready code.
            </p>
            <div className="mt-3">
              <Badge variant="outline" className="rounded-2xl px-4 py-1.5 text-xs font-medium text-base-foreground/60 border-base-foreground/15 bg-base-foreground/5">
                Framer, Webflow, code or your AI.
              </Badge>
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col items-center gap-4 max-w-lg w-full">
            <VideoPlayer className='bg-muted aspect-video w-full max-w-xl rounded-xl'>
              <VideoPlayerVideo src='https://cdn.shadcnstudio.com/ss-assets/landing-page-videos/figma-plugin/generate-components.webm' />
              <div className='bg-white/55 absolute inset-x-2 bottom-2 flex flex-col gap-1 rounded-lg border-gray-300 px-2 pt-2 pb-1 shadow-sm backdrop-blur transition-all duration-300 group-data-idle/video-player:translate-y-2 group-data-idle/video-player:opacity-0'>
                <VideoPlayerSeekBar className='px-1' />
                <div className='flex items-center justify-between'>
                  <div className='flex items-center'>
                    <VideoPlayerSkipButton seconds={-10} size='icon-sm' />
                    <VideoPlayerPlayButton size='icon-sm' />
                    <VideoPlayerSkipButton seconds={10} size='icon-sm' />
                    <VideoPlayerVolume />
                    <VideoPlayerTime className='text-muted-foreground ml-1 text-xs' />
                  </div>
                  <div className='flex items-center'>
                    <VideoPlayerPipButton size='icon-sm' />
                    <VideoPlayerFullscreenButton size='icon-sm' />
                  </div>
                </div>
              </div>
            </VideoPlayer>
          </div>
        </div>

        {/* Bottom row: code snippet left, explanation right */}
        <div className="flex flex-col md:flex-row items-stretch gap-6">

          {/* Code block */}
          <div className="flex-1 bg-gray-950 rounded-2xl px-4 py-2 font-mono text-sm border border-white/8">

            {/* Header row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm uppercase tracking-widest">HTML</span>
                <span className="text-sm text-gray-600">, example
                </span>
              </div>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full text-xs text-white border-white/15 bg-white/5 hover:bg-white/10 hover:text-white gap-1.5"
              >
                Sign in to get your line
                <ArrowRight className="size-3" />
              </Button>
            </div>

            <Separator className="bg-white/10 mt-2" />

            <pre className="text-white whitespace-pre-wrap break-all leading-relaxed text-[13px] my-4">
              <code>{`<script async src="https://techbinaryz.com/badge.js" data-portfolio="your-portfolio"></script>`}</code>
            </pre>

          </div>

          {/* Explanation */}
          <div className="flex-1 md:max-w-xs flex flex-col justify-center gap-3">
            <p className="text-base-foreground/70 text-sm max-w-sm">
              This example uses{" "}
              <code className="text-base-brand text-xs bg-base-foreground/10 px-1.5 py-0.5 rounded">
                your-portfolio
              </code>{" "}
              in place of your name. Sign in and this page shows your own line,
              ready to copy. Website builders take the line as it is. Next.js
              and Nuxt use their own tag, shown in their guide.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
