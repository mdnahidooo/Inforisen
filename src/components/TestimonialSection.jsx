"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TESTIMONIALS = [
    {
        name: "Emily",
        role: "Social Media Influencer",
        avatar: "/assets/Image (1).png",
        quote:
            "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    },
    {
        name: "Zin Min Khant",
        role: "Business Owner",
        avatar: "/assets/Image (1).png",
        quote:
            "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    },
    {
        name: "Emily",
        role: "Social Media Influencer",
        avatar: "/assets/Image (1).png",
        quote:
            "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    },
    {
        name: "Zin Min Khant",
        role: "Business Owner",
        avatar: "/assets/Image (1).png",
        quote:
            "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
    },
    {
        name: "Rahim Ahmed",
        role: "Agency Founder",
        avatar: "/assets/Image (1).png",
        quote:
            "Mass ordering and API integration saved our team hours every week. Orders start within a minute and our client retention has never been higher.",
    },
    {
        name: "Sarah Jenkins",
        role: "E-commerce Brand",
        avatar: "/assets/Image (1).png",
        quote:
            "Reliable delivery, instant deposits, and 24/7 Telegram support that actually replies in under 5 minutes. Hands down the best panel we've used.",
    },
    {
        name: "Tariq Hasan",
        role: "Content Creator",
        avatar: "/assets/Image (1).png",
        quote:
            "Affordable pricing starting at $0.01/1K makes it easy to test new campaigns without overspending. Drip feed keeps everything looking natural.",
    },
];

export default function TestimonialSection() {
    // Continuous 0–100 progress (starts at 33.3% = 2nd segment, matching screenshot)
    const [progress, setProgress] = useState(33.3);

    const maxStep = TESTIMONIALS.length - 3;
    const activeFloat = 1 + (progress / 100) * (maxStep - 1);
    const activePairStart = Math.round(activeFloat);

    return (
        <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
            {/* Header */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3 mb-14">
                <div className="flex justify-center">
                    <Image
                        src="/assets/sparkling.png"
                        alt=""
                        width={80}
                        height={20}
                        className="h-4 w-auto object-contain mix-blend-screen"
                    />
                </div>

                <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                    Testimonial
                </div>

                <h2 className="font-mono text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-snug">
                    Client feedback on our
                    <span className="block text-[#ff7a2f] mt-1">
                        Cheap SMM Panel Services
                    </span>
                </h2>

                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto">
                    Nothing speaks louder than the voices of satisfied customers. At
                    Inforisen, we pride ourselves on the positive impacts we&apos;ve made
                    on our clients.
                </p>
            </div>

            {/* Full-Width 4-Card Track */}
            <div className="relative w-full overflow-hidden">
                <div className="pointer-events-none hidden lg:block absolute left-0 top-0 bottom-0 w-36 z-20 bg-gradient-to-r from-[#050505] via-[#050505]/70 to-transparent" />
                <div className="pointer-events-none hidden lg:block absolute right-0 top-0 bottom-0 w-36 z-20 bg-gradient-to-l from-[#050505] via-[#050505]/70 to-transparent" />

                <motion.div
                    animate={{ x: `calc(-${activeFloat * 34}% + 16%)` }}
                    transition={{ type: "spring", stiffness: 160, damping: 26, mass: 0.8 }}
                    className="flex items-stretch"
                >
                    {TESTIMONIALS.map((item, idx) => {
                        const isCenter =
                            idx === activePairStart || idx === activePairStart + 1;

                        return (
                            <div
                                key={`${item.name}-${idx}`}
                                className={`w-[86%] sm:w-[48%] lg:w-[34%] shrink-0 px-3 transition-opacity duration-300 ${isCenter ? "opacity-100" : "opacity-25"
                                    }`}
                            >
                                {/* Speech Bubble Card */}
                                <div
                                    className={`relative rounded-2xl p-6 sm:p-8 transition-colors duration-300 ${isCenter
                                            ? "bg-gradient-to-b from-[#1a140f] via-[#0b0908] to-[#070605] border border-[#d97724]/55 shadow-[0_0_24px_rgba(217,119,36,0.08)]"
                                            : "bg-[#0a0908] border border-[#d97724]/20"
                                        }`}
                                >
                                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 mb-5">
                                        {Array.from({ length: 5 }).map((_, s) => (
                                            <Star
                                                key={s}
                                                className="w-3.5 h-3.5 fill-white text-white"
                                            />
                                        ))}
                                    </div>

                                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                                        {item.quote}
                                    </p>

                                    <div
                                        className={`absolute -bottom-2 left-8 w-4 h-4 rotate-45 bg-[#070605] border-r border-b ${isCenter ? "border-[#d97724]/55" : "border-[#d97724]/20"
                                            }`}
                                    />
                                </div>

                                {/* Author Row */}
                                <div className="mt-5 pl-3 flex items-center gap-3.5">
                                    <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#d97724] shrink-0">
                                        <Image
                                            src={item.avatar}
                                            alt={item.name}
                                            width={44}
                                            height={44}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[#ff7a2f]">
                                            {item.name}
                                        </p>
                                        <p className="text-xs text-neutral-400">{item.role}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </motion.div>
            </div>

            {/* Smooth Multi-Segment Gradient Progress Slider */}
            <div className="mt-12 max-w-2xl mx-auto px-4">
                <div className="relative h-6 flex items-center">
                    {/* Base Track */}
                    <div className="w-full h-1.5 rounded-full bg-neutral-800/90 relative overflow-hidden">
                        <div
                            style={{ width: `${progress}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-[#ff7a2f] to-amber-200 transition-[width] duration-75"
                        />
                    </div>

                    {/* 6 Divided Segments (5 Inner Vertical Dividers) */}
                    <div className="pointer-events-none absolute inset-x-0 flex justify-between px-[16.66%]">
                        {Array.from({ length: 5 }).map((_, idx) => (
                            <span key={idx} className="w-px h-2.5 bg-white/35" />
                        ))}
                    </div>

                    {/* Smooth Continuous Range Input */}
                    <input
                        type="range"
                        min={0}
                        max={100}
                        step={0.2}
                        value={progress}
                        aria-label="Testimonial slider"
                        onChange={(e) => setProgress(Number(e.target.value))}
                        className="absolute inset-0 w-full opacity-0 cursor-pointer z-20"
                    />

                    {/* Glowing Ring Thumb */}
                    <div
                        style={{ left: `${progress}%` }}
                        className="pointer-events-none absolute -translate-x-1/2 w-4 h-4 rounded-full bg-[#050505] border-2 border-purple-400 shadow-[0_0_12px_rgba(192,132,252,0.9)] z-10 transition-[left] duration-75"
                    />
                </div>
            </div>
        </section>
    );
}