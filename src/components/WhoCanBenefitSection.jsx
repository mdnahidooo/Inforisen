"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import GlowButton from "./ui/GlowButton";

const BENEFIT_ITEMS = [
    {
        title: "Digital Marketing Agencies",
        description:
            "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.",
    },
    {
        title: "E-commerce & Local Businesses",
        description:
            "Build instant social proof on product launches, store pages, and local promotions. Higher engagement and follower credibility help turn first-time visitors into paying customers without draining your ad budget.",
    },
    {
        title: "Influencers & Content Creators",
        description:
            "Break through algorithm plateaus on Instagram, TikTok, and YouTube with steady views, likes, and follower growth that help your content reach wider audiences and attract brand sponsorships.",
    },
    {
        title: "Musicians & Artists",
        description:
            "Give new releases the momentum they need across Spotify, SoundCloud, YouTube, and TikTok with targeted plays, saves, and listener growth that put your tracks in front of real fans.",
    },
    {
        title: "Startups & New Brands",
        description:
            "Launch with authority from day one. Establish a strong, trustworthy social presence across key platforms at wholesale rates starting at $0.01/1K while focusing your resources on product and growth.",
    },
    {
        title: "Non-Profits & Event Organisers",
        description:
            "Amplify awareness campaigns, fundraisers, and live event announcements quickly so your message reaches more supporters, donors, and attendees on time.",
    },
];

export default function WhoCanBenefitSection() {
    const [openIndex, setOpenIndex] = useState(0);

    const handleToggle = (idx) => {
        setOpenIndex((prev) => (prev === idx ? null : idx));
    };

    return (
        <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
            {/* Flowing Orange Wave Background (Capa 1.png) */}
            <div className="pointer-events-none absolute inset-0 select-none">
                <Image
                    src="/assets/Capa 1.png"
                    alt=""
                    fill
                    className="object-cover object-center opacity-25"
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                {/* Left Column */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="lg:col-span-5 space-y-5 pt-4"
                >
                    <Image
                        src="/assets/sparkling.png"
                        alt=""
                        width={80}
                        height={20}
                        className="h-4 w-auto object-contain mix-blend-screen"
                    />

                    <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                        Who can benefit
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-white">
                        <span className="font-mono text-[#ff7a2f]">Who Can Benefit</span>{" "}
                        From Our SMM Services?
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm">
                        From solo creators to large agencies, our panel serves anyone who
                        needs faster, more reliable social media growth at a price that
                        makes sense for their budget.
                    </p>

                    <div className="pt-2">
                        <GlowButton>
                            <span className="flex items-center gap-2">
                                Don&apos;t Wait
                                <ArrowUpRight className="w-4 h-4" />
                            </span>
                        </GlowButton>
                    </div>
                </motion.div>

                {/* Right Interactive Accordion */}
                <div className="lg:col-span-7 w-full">
                    {BENEFIT_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;

                        return (
                            <div
                                key={item.title}
                                className={`transition-all duration-300 ${isOpen
                                        ? "rounded-2xl bg-gradient-to-b from-[#f06418] to-[#cf4908] shadow-[0_12px_36px_rgba(255,107,26,0.25)] mb-2"
                                        : "border-b border-[#ff7a2f]/25"
                                    }`}
                            >
                                <button
                                    type="button"
                                    aria-expanded={isOpen}
                                    onClick={() => handleToggle(idx)}
                                    className={`w-full flex items-center justify-between gap-4 text-left cursor-pointer ${isOpen
                                            ? "px-6 pt-6 pb-3"
                                            : "px-4 py-4 sm:py-5 hover:bg-white/[0.02]"
                                        }`}
                                >
                                    <span
                                        className={`text-sm sm:text-base font-semibold transition-colors ${isOpen ? "text-white" : "text-neutral-200"
                                            }`}
                                    >
                                        {item.title}
                                    </span>

                                    <span
                                        className={`w-7 h-7 rounded-md flex items-center justify-center shrink-0 transition-colors ${isOpen
                                                ? "bg-white text-[#e25812]"
                                                : "btn-glow-orange text-white"
                                            }`}
                                    >
                                        {isOpen ? (
                                            <Minus className="w-4 h-4 stroke-[2.5]" />
                                        ) : (
                                            <Plus className="w-4 h-4 stroke-[2.5]" />
                                        )}
                                    </span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: "easeInOut" }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-6 pb-6 text-xs sm:text-sm text-white/95 leading-relaxed">
                                                {item.description}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}