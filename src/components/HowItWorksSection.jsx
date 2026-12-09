"use client";

import { useState } from "react";
import Image from "next/image";
import { Button, Card } from "@heroui/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Lock } from "lucide-react";
import GlowButton from "./ui/GlowButton";

const STEPS = [
    {
        numeral: "I",
        title: "Sign Up",
        description:
            "Sign up with your email in under 2 minutes. No verification delays, no setup fees.",
        cta: "Sign Up Now",
        hasLock: true,
    },
    {
        numeral: "II",
        title: "Add Funds",
        description:
            "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.",
        cta: "Check Payment Methods",
        hasLock: false,
    },
    {
        numeral: "III",
        title: "Browse Our Services",
        description:
            "4,562+ services across 12 platforms — find the right service for your campaign.",
        cta: "Check Our Service",
        hasLock: false,
    },
    {
        numeral: "IV",
        title: "Place Your Order",
        description:
            "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.",
        cta: "Sign Up Now",
        hasLock: false,
    },
    {
        numeral: "V",
        title: "Get Result",
        description:
            "Small orders start within 1 minute. Track live delivery status directly from your dashboard.",
        cta: "Sign Up Now",
        hasLock: false,
    },
];

export default function HowItWorksSection() {
    const [activeStep, setActiveStep] = useState(0);

    return (
        <section
            id="how-it-works"
            className="relative py-10 lg:py-8 lg:min-h-screen lg:flex lg:items-center bg-[#050505] overflow-hidden"
        >
            {/* Subtle Ambient Center Glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full bg-[#ff6b1a]/10 blur-[140px]" />

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                {/* Compact Header */}
                <div className="text-center mx-auto space-y-1.5 mb-6">
                    <div className="flex justify-center">
                        <Image
                            src="/assets/sparkling.png"
                            alt=""
                            width={80}
                            height={20}
                            className="h-4 w-auto object-contain mix-blend-screen"
                        />
                    </div>

                    <div className="inline-flex items-center px-3 py-0.5 rounded-full bg-[#1a110b] border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                        How does SMM Panel Work?
                    </div>

                    <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white leading-snug">
                        Want To Start Placing Orders On Our Panel?
                        <span className="block font-mono text-[#ff7a2f] mt-0.5">
                            Follow These Easy Steps.
                        </span>
                    </h2>
                </div>

                {/* 2-Column Step Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {STEPS.map((step, index) => {
                        const isHighlighted = index === activeStep;

                        return (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.35, delay: index * 0.06 }}
                                onMouseEnter={() => setActiveStep(index)}
                                className="relative pl-3"
                            >
                                {/* Roman Numeral Badge */}
                                <div className="absolute left-0 top-4 z-20 w-6 h-6 rounded-md btn-glow-orange flex items-center justify-center text-[11px] font-bold text-white shadow-lg">
                                    {step.numeral}
                                </div>

                                <Card
                                    className={`step-card-pattern h-full rounded-2xl border transition-all duration-300 ${isHighlighted
                                            ? "border-[#ff7a2f]/50 shadow-[0_0_24px_rgba(255,107,26,0.12)]"
                                            : "border-[#ff7a2f]/20"
                                        }`}
                                >
                                    <Card.Content className="p-4 sm:p-5 pl-7 flex flex-col justify-between gap-3">
                                        <div className="space-y-1">
                                            <h3 className="text-base sm:text-lg font-bold text-white">
                                                {step.title}
                                            </h3>
                                            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
                                                {step.description}
                                            </p>
                                        </div>

                                        <div>
                                            {isHighlighted ? (
                                                <GlowButton className="px-4 py-2 text-xs">
                                                    <span className="flex items-center gap-1.5">
                                                        {step.hasLock && <Lock className="w-3.5 h-3.5" />}
                                                        {step.cta}
                                                    </span>
                                                </GlowButton>
                                            ) : (
                                                <Button
                                                    variant="bordered"
                                                    className="rounded-xl px-4 py-2 h-auto text-xs font-medium text-[#ff8c3b] border border-[#ff7a2f]/40 bg-[#120e0b]/80 hover:border-[#ff7a2f] transition-colors cursor-pointer"
                                                >
                                                    <span className="flex items-center gap-1.5">
                                                        {step.hasLock && <Lock className="w-3.5 h-3.5" />}
                                                        {step.cta}
                                                    </span>
                                                </Button>
                                            )}
                                        </div>
                                    </Card.Content>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA */}
                <div className="mt-6 flex justify-center">
                    <GlowButton className="px-6 py-2.5 text-xs sm:text-sm">
                        <span className="flex items-center gap-2">
                            Get Started
                            <ArrowUpRight className="w-4 h-4" />
                        </span>
                    </GlowButton>
                </div>
            </div>
        </section>
    );
}