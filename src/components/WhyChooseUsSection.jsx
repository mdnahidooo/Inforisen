"use client";

import Image from "next/image";
import { Card } from "@heroui/react";
import { motion } from "framer-motion";

function FiveStars() {
    return (
        <div className="flex items-center justify-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
                <Image
                    key={i}
                    src="/assets/Star (1).png"
                    alt="Star"
                    width={20}
                    height={20}
                    className="w-4 h-4 sm:w-5 sm:h-5 object-contain"
                />
            ))}
        </div>
    );
}

const REVIEW_CARDS = [
    {
        name: "Google",
        logo: (
            <span className="text-2xl sm:text-3xl font-semibold tracking-tight select-none font-serif">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
            </span>
        ),
    },
    {
        name: "Trustpilot",
        logo: (
            <Image
                src="/assets/Frame 1984077939.png"
                alt="Trustpilot"
                width={150}
                height={36}
                className="h-7 sm:h-8 w-auto object-contain"
            />
        ),
    },
    {
        name: "facebook",
        logo: (
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1877F2] select-none">
                facebook
            </span>
        ),
    },
];

export default function WhyChooseUsSection() {
    return (
        <section className="relative py-20 lg:py-24 bg-[#050505] overflow-hidden">
            {/* Radial Sunburst Background (Clip path group.jpg) */}
            <div className="pointer-events-none absolute inset-0 select-none">
                <Image
                    src="/assets/Clip path group.png"
                    alt=""
                    fill
                    className="object-cover object-center opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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
                        Why Choose Us
                    </div>

                    <h2 className="font-mono text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                        Why Users Choose Us?
                    </h2>
                </div>

                {/* 3 Glassmorphic Rating Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {REVIEW_CARDS.map((card, idx) => (
                        <motion.div
                            key={card.name}
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            whileHover={{ y: -4 }}
                        >
                            <Card className="rounded-2xl bg-[#110d0a]/60 backdrop-blur-md border border-[#ff7a2f]/30 hover:border-[#ff7a2f]/65 transition-all shadow-[0_0_30px_rgba(255,107,26,0.06)]">
                                <Card.Content className="py-10 px-6 flex flex-col items-center justify-center gap-4">
                                    <div className="h-9 flex items-center justify-center">
                                        {card.logo}
                                    </div>
                                    <FiveStars />
                                </Card.Content>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}