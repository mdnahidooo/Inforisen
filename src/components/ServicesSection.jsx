"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@heroui/react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import GlowButton from "./ui/GlowButton";
import { PLATFORMS_DATA } from "@/data/servicesData";

export default function ServicesSection() {
    const [activeId, setActiveId] = useState("facebook");
    const [hoveredId, setHoveredId] = useState(null);

    const highlightedId = hoveredId ?? activeId;
    const activePlatform =
        PLATFORMS_DATA.find((p) => p.id === activeId) || PLATFORMS_DATA[0];

    const topRow = PLATFORMS_DATA.slice(0, 6);
    const bottomRow = PLATFORMS_DATA.slice(6, 13);

    const renderPill = (platform) => {
        const isHighlighted = platform.id === highlightedId;
        return (
            <motion.button
                key={platform.id}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onMouseEnter={() => setHoveredId(platform.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setActiveId(platform.id)}
                className={`w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-medium cursor-pointer transition-all ${isHighlighted ? "btn-glow-orange" : "platform-pill"
                    }`}
            >
                <Image
                    src={platform.iconSrc}
                    alt={platform.name}
                    width={20}
                    height={20}
                    className="w-5 h-5 rounded-full object-cover mix-blend-lighten shrink-0"
                />
                <span className="truncate">{platform.name}</span>
            </motion.button>
        );
    };

    return (
        <section
            id="services"
            className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden"
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mx-auto space-y-4 mb-12">
                    <div className="flex justify-center">
                        <Image
                            src="/assets/sparkling.png"
                            alt=""
                            width={90}
                            height={24}
                            className="h-5 w-auto object-contain mix-blend-screen"
                        />
                    </div>

                    <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                        SMM Panel Services
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight lg:whitespace-nowrap">
                        Our Affordable{" "}
                        <span className="text-[#ff7a2f]">SMM Panel Services</span> for Your
                        Brand Success
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-2xl mx-auto">
                        Our social media marketing panel services cover every major platform
                        at prices starting at $0.01. Resellers, creators, and businesses use
                        our panel to grow their follower base, increase engagement, and drive
                        conversions without overspending.
                    </p>
                </div>

                {/* 6 + 7 Aligned Platform Grid */}
                <div className="space-y-3 mb-10">
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                        {topRow.map(renderPill)}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                        {bottomRow.map(renderPill)}
                    </div>
                </div>

                {/* Feature Showcase Card */}
                <Card className="rounded-3xl bg-[#0e0e0e] border border-[#ff7a2f]/30 shadow-[0_0_50px_rgba(255,107,26,0.06)]">
                    <Card.Content className="p-6 sm:p-10 lg:p-12">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activePlatform.id}
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -12 }}
                                transition={{ duration: 0.25 }}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                            >
                                {/* Left Visual Slot */}
                                <div className="lg:col-span-5 flex justify-center">
                                    <div className="relative w-full max-w-[380px]">
                                        <Image
                                            src="/assets/best-smm-panel-for-facebook.png"
                                            alt={activePlatform.heading}
                                            width={420}
                                            height={380}
                                            className="w-full h-auto object-contain drop-shadow-[0_0_30px_rgba(255,107,26,0.2)]"
                                        />
                                    </div>
                                </div>

                                {/* Right Copy */}
                                <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
                                    <h3 className="text-xl sm:text-2xl font-bold text-[#ff7a2f]">
                                        {activePlatform.heading}
                                    </h3>
                                    <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                                        {activePlatform.description}
                                    </p>
                                    <div className="pt-2">
                                        <GlowButton>
                                            <span className="flex items-center gap-2">
                                                {activePlatform.cta}
                                                <ArrowUpRight className="w-4 h-4" />
                                            </span>
                                        </GlowButton>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </Card.Content>
                </Card>

                {/* Bottom CTA & Glowing Divider */}
                <div className="mt-10 flex justify-center">
                    <GlowButton>
                        <span className="flex items-center gap-2">
                            View More Services &amp; Prices
                            <ArrowUpRight className="w-4 h-4" />
                        </span>
                    </GlowButton>
                </div>

                <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-[#ff7a2f]/50 to-transparent" />
            </div>
        </section>
    );
}