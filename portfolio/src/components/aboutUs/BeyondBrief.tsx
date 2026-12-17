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
import Image from "next/image";

export default function BeyondBrief() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="py-10 px-6 md:px-16 lg:px-20 bg-white w-full border-b">
      <div className="xl:max-w-6xl mx-auto">

        {/* Top row */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">

          {/* Left */}
          <div className="w-full md:flex-1 lg:max-w-2xl items-center">
            <h1 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-base-brand max-w-lg">
              Learn more about TechBinaryz
            </h1>

            <p className="mt-5 text-base text-base-foreground/70 max-w-sm leading-relaxed">
              Get approved on TechBinaryz and show the Verified badge on your website with one line of code.
            </p>

            <div className="mt-8 flex items-center gap-4 flex-wrap">
              <Button
                asChild
                className="rounded-full bg-base-brand text-white hover:bg-base-brand/90 px-6 py-2 font-semibold gap-2"
              >
                <Link href="/contact-us">
                  Create your account
                  <ArrowRight className="size-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="ghost"
                className="text-base-foreground/70 hover:border-base-foreground font-medium border border-base-foreground/20 rounded-full px-5 py-2"
              >
                <Link href="/products">See how it works</Link>
              </Button>
            </div>
          </div>

          {/* Right: video area */}
          <div className="w-full lg:max-w-2xl flex flex-col gap-3">
            {showVideo ? (
              <VideoPlayer className="bg-muted aspect-video w-full rounded-xl">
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
              <div className="relative aspect-video w-full rounded-xl bg-zinc-950 overflow-hidden">
                <Image src="/AboutUsWindow.jpg" alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                <div className="absolute bottom-6 left-4">
                  <Button
                    onClick={() => setShowVideo(true)}
                    variant="outline"
                    className="rounded-full px-4 py-2 shadow-lg bg-white hover:bg-zinc-100 h-auto gap-2 w-fit"
                  >
                    <span className="size-7 rounded-full bg-zinc-900 flex items-center justify-center shrink-0">
                      <Play className="size-3.5 fill-white text-white" />
                    </span>
                    <span className="text-xs lg:text-sm font-semibold text-gray-900">Watch how it works</span>
                    <span className="text-xs lg:text-sm text-gray-400">1:24</span>
                  </Button>
                </div>
              </div>
            )}

            {/* Caption below video */}
            <p className="text-sm text-zinc-500">
              1:24, worked only.{" "}
              <Link href="/products" className="underline underline-offset-2 text-zinc-700 hover:text-zinc-900 transition-colors">
                The three steps in words
              </Link>
            </p>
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
