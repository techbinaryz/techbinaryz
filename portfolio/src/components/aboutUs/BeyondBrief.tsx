"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, CheckCircle } from "lucide-react";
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
} from "../ui/video-player";

export default function BeyondBrief() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-20 md:py-15 px-6 md:px-20 bg-white w-full border-b">
      <div className="xl:max-w-6xl mx-auto">

        {/* Top row */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">

          {/* Left */}
          <div className="flex-1 lg:max-w-xl">
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-base-brand max-w-lg">
              Your portfolio, verified on your own site
            </h1>

            <p className="mt-5 text-xl md:text-base text-base-foreground/70 max-w-sm leading-relaxed">
              Get approved on TechBinaryz and show the Verified badge on your website with one line of code.
            </p>

            <div className="mt-8 flex items-center gap-4 flex-wrap">
              <Button
                asChild
                className="rounded-full bg-base-brand text-white hover:bg-base-brand/90 px-6 font-semibold gap-2"
              >
                <Link href="/contact-us">
                  Create your account
                  <ArrowRight className="size-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="ghost"
                className="text-base-foreground/70 hover:border-base-foreground font-medium border border-base-foreground/20 rounded-full px-5"
              >
                <Link href="/products">See how it works</Link>
              </Button>
            </div>
          </div>

          {/* Right: video area */}
          <div className="flex-1 w-full">
            {showVideo ? (
              <VideoPlayer className="bg-muted aspect-video w-full rounded-xl lg:min-w-2xl">
                <VideoPlayerVideo src="https://cdn.shadcnstudio.com/ss-assets/landing-page-videos/figma-plugin/generate-components.webm" autoPlay />
                <div className='bg-white/60 absolute inset-x-2 bottom-2 flex flex-col gap-1 rounded-lg border border-gray-200 px-2 pt-2 pb-1 shadow-sm text-gray-800'>
                  <VideoPlayerSeekBar className="px-1" />
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <VideoPlayerSkipButton seconds={-10} size="icon-sm" />
                      <VideoPlayerPlayButton size="icon-sm" />
                      <VideoPlayerSkipButton seconds={10} size="icon-sm" />
                      <VideoPlayerVolume />
                      <VideoPlayerTime className="text-muted-foreground ml-1 text-xs" />
                    </div>
                    <div className="flex items-center">
                      <VideoPlayerPipButton size="icon-sm" />
                      <VideoPlayerFullscreenButton size="icon-sm" />
                    </div>
                  </div>
                </div>
              </VideoPlayer>
            ) : (
              /* Placeholder banner */
              <div className="relative aspect-video w-full rounded-xl bg-zinc-950 overflow-hidden flex lg:min-w-2xl">

                {/* Left panel: text */}
                <div className="flex flex-col justify-between p-6 w-[45%] shrink-0 pointer-events-none select-none">
                  <div className="space-y-3 mt-6">
                    <p className="text-zinc-500 text-xs">How to add your badge</p>
                    <p className="text-white text-xl font-bold leading-snug">
                      Your badge,<br />on your own site<span className="text-red-500">.</span>
                    </p>
                    <p className="text-zinc-400 text-xs">One line of code. After that, it follows you.</p>
                  </div>

                  {/* Play pill */}
                  <button
                    onClick={() => setShowVideo(true)}
                    className="pointer-events-auto inline-flex items-center gap-3 bg-white rounded-full px-3 py-2 shadow-lg hover:bg-zinc-100 transition w-fit"
                  >
                    <span className="size-8 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                      <Play className="size-3.5 fill-white text-white ml-0.5" />
                    </span>
                    <span className="text-xs font-semibold text-gray-900">Watch how it works</span>
                    <span className="text-xs text-gray-400 pr-1">1:24</span>
                  </button>
                </div>

                {/* Right panel: mock browser + badge card */}
                <div className="flex-1 relative pointer-events-none select-none">
                  {/* Browser chrome */}
                  <div className="absolute inset-2 rounded-xl bg-zinc-800/60 overflow-hidden">
                    {/* Top bar */}
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900/80 border-b border-white/5">
                      <span className="size-2 rounded-full bg-zinc-600" />
                      <span className="size-2 rounded-full bg-zinc-600" />
                      <span className="size-2 rounded-full bg-zinc-600" />
                      <span className="ml-2 text-zinc-500 text-[9px]">techbinaryz.com</span>
                    </div>

                    {/* Page content hint */}
                    <div className="px-4 pt-3 space-y-1">
                      <p className="text-zinc-400 text-[10px]">t. SaaS</p>
                      <p className="text-zinc-400 text-[10px]">n senior</p>
                    </div>

                    {/* Badge card */}
                    <div className="absolute right-3 top-12 bg-zinc-800 rounded-xl p-3 w-40 shadow-xl border border-white/5 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="size-7 rounded-md bg-zinc-700 flex items-center justify-center text-white text-[9px] font-bold shrink-0">Bp</span>
                        <div>
                          <p className="text-white text-[10px] font-semibold leading-none">Tech Arion</p>
                          <p className="text-emerald-400 text-[9px] mt-0.5">● Verified by techbinaryz.in</p>
                        </div>
                      </div>
                      <div className="border-t border-white/10 pt-2 flex items-center gap-2">
                        <span className="size-5 rounded bg-zinc-700 flex items-center justify-center shrink-0">
                          <CheckCircle className="size-3 text-zinc-300" />
                        </span>
                        <div className="flex justify-between w-full">
                          <span className="text-zinc-300 text-[9px]">Verified</span>
                          <span className="text-zinc-500 text-[9px]">techbinaryz.in</span>
                        </div>
                      </div>
                      <div className="border-t border-white/10 pt-2 flex items-center justify-between">
                        <span className="text-zinc-400 text-[9px]">View on TechBinaryz</span>
                        <ArrowRight className="size-2.5 text-zinc-400" />
                      </div>
                    </div>

                    {/* Bottom verified strip */}
                    <div className="absolute bottom-3 right-3 bg-zinc-800 rounded-lg px-2 py-1.5 flex items-center gap-1.5 border border-white/5">
                      <span className="text-zinc-400 text-[9px]">Verified by TechBinaryz</span>
                      <span className="size-5 rounded bg-zinc-700 flex items-center justify-center text-white text-[8px] font-bold">Bp</span>
                      <CheckCircle className="size-3 text-emerald-400" />
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>

        {/* Bottom stats row */}
        <div className="mt-16 pt-10 border-t flex flex-col md:flex-row items-start gap-8 md:gap-10 lg:justify-between">
          <div>
            <p className="text-5xl text-base-brand">343</p>
            <p className="text-xs text-base-foreground/60 mt-2">approved portfolios</p>
          </div>

          <div>
            <p className="lg:ml:auto text-5xl text-base-brand">833</p>
            <p className="text-xs text-base-foreground/60 mt-2">companies where our designers have worked</p>
          </div>

          <div className="max-w-2xl flex items-start gap-3">
            <div className="flex items-center gap-1 mt-0.5">
              <span className="size-6 rounded-md bg-base-brand flex items-center justify-center text-white text-[10px] font-bold">Tb</span>
              <CheckCircle className="size-4 text-emerald-500" />
            </div>
            <p className="text-md text-base-foreground/70 leading-relaxed">
              Every portfolio on TechBinaryz is reviewed by hand before it is listed. The badge carries that review to your own website.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
