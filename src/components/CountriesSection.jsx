"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const COUNTRIES = [
    {
        side: "left",
        title: "Best SMM Panel in the USA",
        description:
            "YouTube dominates social media growth in the US market. Covers subscribers, watch time, views, and live stream services — everything American creators and brands need to grow and monetise faster.",
    },
    {
        side: "right",
        title: "Best SMM Panel in India",
        description:
            "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
    },
    {
        side: "left",
        title: "Best SMM Panel in Bangladesh",
        description:
            "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.",
    },
    {
        side: "right",
        title: "Best SMM Panel in the UK",
        description:
            "Facebook remains the dominant platform for UK businesses and brands. Provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.",
    },
];

function UsaFlagSvg() {
    return (
        <svg
            viewBox="0 0 60 36"
            className="w-12 h-8 rounded-sm object-cover shadow-sm"
            aria-label="USA Flag"
        >
            <rect width="60" height="36" fill="#B22234" />
            <path
                d="M0 4.15h60M0 9.69h60M0 15.23h60M0 20.77h60M0 26.31h60M0 31.85h60"
                stroke="#fff"
                strokeWidth="2.77"
            />
            <rect width="26" height="19.4" fill="#3C3B6E" />
            <g fill="#fff">
                <circle cx="4.5" cy="4" r="1" />
                <circle cx="9.5" cy="4" r="1" />
                <circle cx="14.5" cy="4" r="1" />
                <circle cx="19.5" cy="4" r="1" />
                <circle cx="7" cy="7.5" r="1" />
                <circle cx="12" cy="7.5" r="1" />
                <circle cx="17" cy="7.5" r="1" />
                <circle cx="22" cy="7.5" r="1" />
                <circle cx="4.5" cy="11" r="1" />
                <circle cx="9.5" cy="11" r="1" />
                <circle cx="14.5" cy="11" r="1" />
                <circle cx="19.5" cy="11" r="1" />
                <circle cx="7" cy="14.5" r="1" />
                <circle cx="12" cy="14.5" r="1" />
                <circle cx="17" cy="14.5" r="1" />
                <circle cx="22" cy="14.5" r="1" />
            </g>
        </svg>
    );
}

export default function CountriesSection() {
    return (
        <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
            {/* Top-Left & Bottom-Right Ambient Glows */}
            <div className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#ff6b1a]/20 blur-[140px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#ff6b1a]/20 blur-[140px]" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mx-auto space-y-3 mb-16">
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
                        SMM Panel Provider
                    </div>

                    <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white">
                        Best SMM Panel Provider{" "}
                        <span className="font-mono text-[#ff7a2f]">By Countries</span>
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-lg mx-auto">
                        The best SMM panel provider by country varies based on specific
                        needs and preferences, but several stand out in key regions
                    </p>
                </div>

                {/* Staggered Overlapping Vertical Timeline */}
                <div className="relative">
                    {/* Center Vertical Gradient Spine (Desktop) */}
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-14 bottom-14 w-[2px] bg-gradient-to-b from-[#ff7a2f] via-amber-200/45 to-[#ff7a2f]" />

                    <div className="space-y-6 md:space-y-0">
                        {COUNTRIES.map((item, idx) => {
                            const isLeft = item.side === "left";

                            return (
                                <motion.div
                                    key={item.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                                    className={`relative grid grid-cols-1 md:grid-cols-2 items-center ${idx > 0 ? "md:-mt-16" : ""
                                        }`}
                                >
                                    {/* Center Node Dot (Desktop) */}
                                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 items-center justify-center z-20">
                                        <span className="w-3.5 h-3.5 rounded-full bg-[#ff7a2f] shadow-[0_0_12px_rgba(255,122,47,0.9)]" />
                                    </div>

                                    {/* Card Slot */}
                                    <div
                                        className={`relative ${isLeft ? "md:pr-12" : "md:col-start-2 md:pl-12"
                                            }`}
                                    >
                                        {/* Dotted Horizontal Connector */}
                                        <div
                                            className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-10 border-t border-dotted border-neutral-500 ${isLeft ? "right-2" : "left-2"
                                                }`}
                                        />

                                        {/* Fading Gradient Outer C-Bracket */}
                                        <div
                                            className={`relative p-[1.5px] rounded-2xl ${isLeft
                                                    ? "bg-gradient-to-r from-transparent via-[#d97724]/45 to-[#ff944d]"
                                                    : "bg-gradient-to-l from-transparent via-[#d97724]/45 to-[#ff944d]"
                                                }`}
                                        >
                                            <div className="rounded-[15px] bg-[#080706] p-2">
                                                <div className="rounded-xl bg-[#110f0d] border border-[#ff7a2f]/25 p-5 sm:p-6 hover:border-[#ff7a2f]/50 transition-colors">
                                                    <h3 className="text-sm sm:text-base font-bold text-[#ff7a2f] mb-2">
                                                        {item.title}
                                                    </h3>
                                                    <p className="text-xs text-neutral-300 leading-relaxed">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Summary & Flags Box */}
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="mt-14 max-w-2xl mx-auto rounded-2xl bg-[#161311]/90 border border-white/10 px-6 py-6 text-center space-y-4"
                >
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                        These providers excel in their respective countries by offering
                        tailored solutions, understanding local dynamics, and delivering
                        results that meet the unique needs of businesses and individuals in
                        the{" "}
                        <span className="text-[#ff7a2f] font-medium">
                            UK, USA, India, and Bangladesh.
                        </span>
                    </p>

                    <div className="flex items-center justify-center gap-3 flex-wrap">
                        <UsaFlagSvg />
                        <Image
                            src="/assets/India 1.png"
                            alt="India Flag"
                            width={48}
                            height={32}
                            className="w-12 h-8 rounded-sm object-cover"
                        />
                        <Image
                            src="/assets/BD-flag 2.png"
                            alt="Bangladesh Flag"
                            width={48}
                            height={32}
                            className="w-12 h-8 rounded-sm object-cover"
                        />
                        <Image
                            src="/assets/England 1.png"
                            alt="England Flag"
                            width={48}
                            height={32}
                            className="w-12 h-8 rounded-sm object-cover"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}