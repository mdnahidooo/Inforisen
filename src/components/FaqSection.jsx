"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import GlowButton from "./ui/GlowButton";

const FAQ_ITEMS = [
    {
        question: "What is an SMM panel?",
        answer:
            "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing.",
    },
    {
        question: "Is my account safe? Do you need my password?",
        answer:
            "Yes, your account is completely safe. We never ask for your password or login credentials—you only need to provide your public profile or post link.",
    },
    {
        question: "How fast does delivery start?",
        answer:
            "Most orders begin processing within 1 minute of placement. Each service lists its exact start time and delivery speed upfront before you order.",
    },
    {
        question: "Do you offer refills?",
        answer:
            "Yes, eligible services include automatic or one-click refill protection directly from your dashboard if any drop occurs within the guarantee period.",
    },
    {
        question: "Can I get a refund?",
        answer:
            "Yes. If an order fails, delivers partially, or encounters a payment issue, the remaining amount is credited back to your panel balance within 12 hours.",
    },
    {
        question: "What is drip feed delivery?",
        answer:
            "Drip feed spreads your order delivery gradually over scheduled intervals so your follower and engagement growth looks natural and avoids sudden spikes.",
    },
    {
        question: "What is the minimum order?",
        answer:
            "Services start at just $0.01/1K with a minimum order of 100 units, making it easy to test any service before scaling up.",
    },
];

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0);

    const handleToggle = (idx) => {
        setOpenIndex((prev) => (prev === idx ? null : idx));
    };

    return (
        <section className="relative py-20 lg:py-28 bg-[#050505] overflow-hidden">
            {/* Background Image */}
            <div className="pointer-events-none absolute inset-0 select-none">
                <Image
                    src="/assets/FAQ-bg.png"
                    alt=""
                    fill
                    className="object-cover object-center opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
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

                    <div className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#1a110b]/90 border border-[#ff7a2f]/30 text-[11px] font-medium text-[#ff8c3b]">
                        Frequently Asked Question
                    </div>

                    <h2 className="font-mono text-2xl sm:text-3xl font-bold leading-snug text-white">
                        <span className="block text-[#ff7a2f]">Most Asked Questions</span>
                        On Our SMM Panel
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm">
                        See our replies to some of the most asked questions about SMM
                        panels.
                    </p>

                    <div className="pt-2">
                        <GlowButton>
                            <span className="flex items-center gap-2">
                                Contact Us
                                <ArrowUpRight className="w-4 h-4" />
                            </span>
                        </GlowButton>
                    </div>
                </motion.div>

                {/* Right Interactive FAQ Accordion */}
                <div className="lg:col-span-7 w-full">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;

                        return (
                            <div
                                key={item.question}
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
                                        {item.question}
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
                                                {item.answer}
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