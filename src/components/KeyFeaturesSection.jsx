"use client";

import { useState } from "react";
import Image from "next/image";
import { Card } from "@heroui/react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FEATURE_PAGES = [
    [
        {
            title: "API Integration",
            iconSrc: "/assets/api.png",
            description:
                "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration.",
        },
        {
            title: "Mass Order",
            iconSrc: "/assets/mass.png",
            description:
                "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign, the more you save.",
        },
        {
            title: "Drip Feed System",
            iconSrc: "/assets/drip.png",
            description:
                "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel.",
        },
    ],
    [
        {
            title: "Auto Refill Protection",
            iconSrc: "/assets/api.png",
            description:
                "Maintain steady metrics without manual follow-ups. Eligible services include automated drop-check and refill protection directly from your dashboard or API.",
        },
        {
            title: "Reseller Child Panels",
            iconSrc: "/assets/mass.png",
            description:
                "Launch your own branded SMM storefront connected straight to our wholesale backend with custom pricing rules, currencies, and automated order routing.",
        },
        {
            title: "Real-Time Order Logs",
            iconSrc: "/assets/drip.png",
            description:
                "Monitor start counts, remaining quantities, and completion timestamps in real time so your team and clients always have transparent campaign reporting.",
        },
    ],
];

export default function KeyFeaturesSection() {
    const [page, setPage] = useState(0);
    const currentFeatures = FEATURE_PAGES[page];

    const handlePrev = () =>
        setPage((prev) => (prev === 0 ? FEATURE_PAGES.length - 1 : prev - 1));
    const handleNext = () =>
        setPage((prev) => (prev === FEATURE_PAGES.length - 1 ? 0 : prev + 1));

    return (
        <section id="features" className="relative py-20 lg:py-24 bg-[#050505] overflow-hidden">
            {/* Left Ambient Glow (Ellipse 1832.png) */}
            <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-[320px] sm:w-115 select-none opacity-85">
                <Image
                    src="/assets/EllipseLeft.png"
                    alt=""
                    width={460}
                    height={640}
                    className="w-full h-auto object-contain mix-blend-screen"
                />
            </div>

            {/* Right Ambient Glow (Ellipse 1833.png) */}
            <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[320px] sm:w-115 select-none opacity-85">
                <Image
                    src="/assets/EllipseRight.png"
                    alt=""
                    width={460}
                    height={640}
                    className="w-full h-auto object-contain mix-blend-screen"
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mx-auto space-y-3 mb-12">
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
                        Key Features
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
                        Key Features of{" "}
                        <span className="text-[#ff7a2f]">Our SMM Panel</span>
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-xl mx-auto">
                        From API integration to drip-feed control, every feature in our SMM
                        panel is built to give resellers, creators, and agencies full
                        control over how their orders run.
                    </p>
                </div>

                {/* 3-Card Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={page}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.25 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        {currentFeatures.map((feature, idx) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: idx * 0.08 }}
                                whileHover={{ y: -4 }}
                            >
                                <Card className="h-full rounded-2xl bg-[#121110]/95 border border-[#ff7a2f]/35 hover:border-[#ff7a2f]/70 transition-colors shadow-[0_0_30px_rgba(255,107,26,0.05)]">
                                    <Card.Content className="p-6 sm:p-7 flex flex-col gap-5">
                                        {/* Framed Icon Box */}
                                        <div className="w-14 h-14 rounded-xl bg-[#1c1815] border border-[#ff7a2f]/35 flex items-center justify-center p-2.5">
                                            <Image
                                                src={feature.iconSrc}
                                                alt={feature.title}
                                                width={36}
                                                height={36}
                                                className="w-9 h-9 object-contain"
                                            />
                                        </div>

                                        <div className="space-y-2.5">
                                            <h3 className="text-base sm:text-lg font-bold text-[#ff7a2f]">
                                                {feature.title}
                                            </h3>
                                            <p className="text-xs text-neutral-300 leading-relaxed">
                                                {feature.description}
                                            </p>
                                        </div>
                                    </Card.Content>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* Carousel Controls (< — >) */}
                <div className="mt-8 flex items-center justify-center gap-4">
                    <button
                        type="button"
                        aria-label="Previous features"
                        onClick={handlePrev}
                        className="p-1.5 text-neutral-400 hover:text-[#ff7a2f] transition-colors cursor-pointer"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                        {FEATURE_PAGES.map((_, idx) => (
                            <button
                                key={idx}
                                type="button"
                                aria-label={`Feature page ${idx + 1}`}
                                onClick={() => setPage(idx)}
                                className={`h-1 rounded-full transition-all cursor-pointer ${page === idx
                                        ? "w-7 bg-[#ff7a2f] shadow-[0_0_10px_rgba(255,122,47,0.8)]"
                                        : "w-2 bg-neutral-700 hover:bg-neutral-500"
                                    }`}
                            />
                        ))}
                    </div>

                    <button
                        type="button"
                        aria-label="Next features"
                        onClick={handleNext}
                        className="p-1.5 text-neutral-400 hover:text-[#ff7a2f] transition-colors cursor-pointer"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}