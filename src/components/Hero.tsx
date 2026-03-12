"use client";

import { useEffect } from "react";
import { renderCanvas, ShineBorder, TypeWriter } from "@/src/components/ui/hero-designali";
import { Plus } from "lucide-react"; 
import { Button } from "@/src/components/ui/button"; 

interface HeroProps {
  onJoinClick?: () => void;
}

export const Hero = ({ onJoinClick }: HeroProps) => {
  const talkAbout = [
    "Modern Minimalist",
    "Scandinavian",
    "Industrial",
    "Bohemian",
    "Futuristic",
    "Contemporary",
    "Mid-Century",
  ];

  useEffect(() => {
    renderCanvas();
  }, []);

  return (
    <main className="overflow-hidden relative">
      <section id="home" className="relative z-10">
        <div className="absolute inset-0 max-md:hidden top-[400px] -z-10 h-[400px] w-full bg-transparent bg-[linear-gradient(to_right,#57534e_1px,transparent_1px),linear-gradient(to_bottom,#57534e_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] dark:bg-[linear-gradient(to_right,#a8a29e_1px,transparent_1px),linear-gradient(to_bottom,#a8a29e_1px,transparent_1px)]"></div>
        <div className="flex flex-col items-center justify-center px-6 text-center">
          <div className="mb-6 mt-10 sm:justify-center md:mb-4 md:mt-40">
            <div className="relative flex items-center rounded-full border bg-white/50 backdrop-blur-sm px-3 py-1 text-xs text-primary/60">
              Introducing Lumina AI.
              <a
                href="#generate"
                className="ml-1 flex items-center font-semibold text-[#8b5cf6]"
              >
                Explore <span aria-hidden="true"></span>
              </a>
            </div>
          </div>

          <div className="mx-auto max-w-5xl">
            <div className="relative mx-auto h-full bg-transparent py-12 p-6 [mask-image:radial-gradient(800rem_96rem_at_center,white,transparent)]">
              <h1 className="flex flex-col text-center text-5xl font-semibold leading-none tracking-tight md:flex-col md:text-8xl lg:flex-row lg:text-8xl">
                <Plus
                  strokeWidth={4}
                  className="text-[#8b5cf6] absolute -left-5 -top-5 h-10 w-10"
                />
                <Plus
                  strokeWidth={4}
                  className="text-[#8b5cf6] absolute -bottom-5 -left-5 h-10 w-10"
                />
                <Plus
                  strokeWidth={4}
                  className="text-[#8b5cf6] absolute -right-5 -top-5 h-10 w-10"
                />
                <Plus
                  strokeWidth={4}
                  className="text-[#8b5cf6] absolute -bottom-5 -right-5 h-10 w-10"
                />
                <span>
                  Your complete platform for{" "}
                  <span className="text-[#8b5cf6]">Interior Design.</span>
                </span>
              </h1>
              <div className="flex items-center mt-4 justify-center gap-1">
                <span className="relative flex h-3 w-3 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <p className="text-xs text-green-500">AI Engine Online</p>
              </div>
            </div>

            <h1 className="mt-8 text-2xl md:text-2xl">
              Welcome to the future of home styling! Reimagining{" "}
              <span className="text-[#8b5cf6] font-bold">Your Space </span>
            </h1>

            <p className="text-primary/60 py-4">
              I craft enchanting visuals for your rooms, and conjure design resources
              to empower your vision. I am an expert in styles like{" "}
              <span className="text-[#8b5cf6] font-semibold">
                <TypeWriter strings={talkAbout} />
              </span>.
            </p>
            <div className="flex items-center justify-center gap-2">
              <a href="#generate">
                <ShineBorder
                  borderWidth={3}
                  className="border cursor-pointer h-auto w-auto p-2 bg-white/5 backdrop-blur-md dark:bg-black/5"
                  color={["#8b5cf6", "#d946ef", "#6366f1"]}
                >
                  <Button className="w-full rounded-xl" >
                    Start Designing
                  </Button>
                </ShineBorder>
              </a> 
              <a href="#how-it-works">
                <Button className="rounded-xl" variant="outline">Learn more</Button>
              </a>
              <Button 
                onClick={onJoinClick}
                className="rounded-xl border-[#8b5cf6] text-[#8b5cf6] hover:bg-[#8b5cf6]/5" 
                variant="outline"
              >
                Join the Society
              </Button>
            </div>
          </div>
        </div>
        <canvas
          className="pointer-events-none absolute inset-0 mx-auto"
          id="canvas"
        ></canvas>
      </section>
      <img
        width={1512}
        height={550}
        className="absolute left-1/2 top-0 -z-10 -translate-x-1/2 opacity-50"
        src="https://raw.githubusercontent.com/designali-in/designali/refs/heads/main/apps/www/public/images/gradient-background-top.png"
        alt=""
        role="presentation"
      />
    </main>
  );
};
